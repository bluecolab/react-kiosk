#!/usr/bin/env node
/**
 * Turns a "Gallery Photo" issue into a change to src/hooks/useGalleryImages.ts.
 *
 * The issue form (.github/ISSUE_TEMPLATE/gallery_photo.yml) does one of two things:
 *   - New photo: downloads the upload into assets/images/gallery/ as
 *     gallery-issue-<number>.<ext> and adds an entry to the top of the gallery.
 *   - Existing photo: replaces the `alt` description of a photo already in the gallery.
 *
 * Inputs (environment variables, as a GitHub Actions workflow would pass them):
 *   ISSUE_BODY    the issue's Markdown body (required unless --body-file is given)
 *   ISSUE_NUMBER  the issue number, used to name a new photo (required for new photos)
 *
 * Options:
 *   --body-file <path>      read the issue body from a file instead of ISSUE_BODY
 *   --gallery-file <path>   the list to update (default: src/hooks/useGalleryImages.ts)
 *   --image-dir <path>      where new photos go (default: assets/images/gallery)
 *   --dry-run               print the change without changing any files
 *   --summary-file <path>   also write a JSON summary (mode, fileName, description,
 *                           imageUrl, entry) for the workflow's pull request
 *
 * Output: the first line says what happened; the rest is the new or changed entry,
 * which the workflow copies into the pull request description.
 *
 * Local test run:
 *   ISSUE_NUMBER=1 node scripts/create-gallery-photo.mjs --body-file scripts/fixtures/gallery-issue.md --dry-run
 */
import { readFile, writeFile, rename, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseSections, findImageUrl, downloadImage } from './create-news-item.mjs';

export const DEFAULT_GALLERY_FILE = 'src/hooks/useGalleryImages.ts';
export const DEFAULT_IMAGE_DIR = 'assets/images/gallery';

/** Labels from gallery_photo.yml. Keep these in sync with the form. */
export const HEADINGS = {
    image: 'Upload photo',
    existing: 'Photo already in the gallery',
    description: 'Photo description',
    consent: 'Permission',
};

export const MAX_DESCRIPTION_LENGTH = 200;

/** Descriptions that look like camera file names or random codes, not words. */
const LOOKS_LIKE_FILE_NAME = /PXL_|\.RAW|\.(jpe?g|png|webp)\b|\d{8}|[0-9a-f]{12,}/i;

/** The line the gallery list starts with. New photos go right after it, so they show first. */
const LIST_START = 'export const images: GalleryImage[] = [';

/** Only download files uploaded to GitHub itself, never from other websites. */
export function isGitHubUpload(url) {
    try {
        const { protocol, hostname } = new URL(url);
        return (
            protocol === 'https:' &&
            (hostname === 'github.com' || hostname.endsWith('.githubusercontent.com'))
        );
    } catch {
        return false;
    }
}

/**
 * Reads and checks the form answers. Throws one error listing every problem,
 * so whoever filed the issue can fix them all at once.
 */
export function parseIssue(body) {
    const sections = parseSections(body);
    const get = (key) => sections[HEADINGS[key]] ?? '';
    const problems = [];

    const imageAnswer = get('image');
    const imageUrl = findImageUrl(imageAnswer);
    if (imageAnswer && !imageUrl) {
        problems.push(`"${HEADINGS.image}" has something in it, but no uploaded file was found.`);
    } else if (imageUrl && !isGitHubUpload(imageUrl)) {
        problems.push(
            `"${HEADINGS.image}" must be a photo uploaded to this issue, not a link to another website.`
        );
    }

    // Accept a bare file name or a pasted path/link; keep only the file name.
    const existingAnswer = get('existing').replace(/[`'"]/g, '').trim();
    const existing = existingAnswer ? path.posix.basename(existingAnswer.replace(/\\/g, '/')) : '';

    if (imageUrl && existing) {
        problems.push(
            `Fill in only one of "${HEADINGS.image}" (new photo) or "${HEADINGS.existing}" (existing photo), not both.`
        );
    } else if (!imageUrl && !existing && !imageAnswer) {
        problems.push(
            `Upload a photo under "${HEADINGS.image}", or give a file name under "${HEADINGS.existing}".`
        );
    }

    const description = get('description').replace(/\s+/g, ' ').trim();
    if (!description) {
        problems.push(`"${HEADINGS.description}" is empty.`);
    } else {
        if (description.length > MAX_DESCRIPTION_LENGTH) {
            problems.push(
                `"${HEADINGS.description}" is ${description.length} characters. Please keep it under ${MAX_DESCRIPTION_LENGTH}.`
            );
        }
        if (description.includes('`')) {
            problems.push(`"${HEADINGS.description}" can't contain backticks (\`).`);
        }
        if (LOOKS_LIKE_FILE_NAME.test(description)) {
            problems.push(
                `"${HEADINGS.description}" looks like a file name. Describe who is in the photo and what is happening.`
            );
        }
    }

    if (!/^- \[x\]/im.test(get('consent'))) {
        problems.push(`The "${HEADINGS.consent}" box isn't checked.`);
    }

    if (problems.length > 0) {
        throw new Error(`This gallery request can't be added yet:\n- ${problems.join('\n- ')}`);
    }

    return imageUrl
        ? { mode: 'new', imageUrl, description }
        : { mode: 'existing', fileName: existing, description };
}

/**
 * Writes text as a safe TypeScript string. Like Prettier, uses single quotes unless
 * the text has more single quotes than double quotes ("Ada's boat").
 */
export function toTsString(text) {
    const singles = (text.match(/'/g) ?? []).length;
    const doubles = (text.match(/"/g) ?? []).length;
    const quote = singles > doubles ? '"' : "'";
    const escaped = text.replace(/\\/g, '\\\\').replaceAll(quote, `\\${quote}`);
    return `${quote}${escaped}${quote}`;
}

function requireLine(fileName) {
    return `require('@/assets/images/gallery/${fileName}')`;
}

/** Adds a new photo to the top of the gallery list. Returns the new source and entry. */
export function addPhoto(source, fileName, description) {
    const eol = source.includes('\r\n') ? '\r\n' : '\n';
    if (source.includes(requireLine(fileName))) {
        throw new Error(`${fileName} is already in the gallery.`);
    }
    const start = source.indexOf(LIST_START);
    if (start === -1 || source.indexOf(LIST_START, start + 1) !== -1) {
        throw new Error(`Couldn't find "${LIST_START}" exactly once in the gallery file.`);
    }
    const entry = [
        '    {',
        `        source: ${requireLine(fileName)},`,
        `        alt: ${toTsString(description)},`,
        '    },',
    ].join(eol);
    const insertAt = start + LIST_START.length;
    return {
        source: source.slice(0, insertAt) + eol + entry + source.slice(insertAt),
        entry: entry.replace(/\r\n/g, '\n'),
    };
}

/** Replaces the description of a photo already in the gallery. */
export function updateDescription(source, fileName, description) {
    // The require(...) line, then any spaces/newlines, then alt: '...'
    const escaped = requireLine(fileName).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(
        `(${escaped},\\s*alt: )(?:'(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*")`,
        'g'
    );
    const matches = source.match(pattern) ?? [];
    if (matches.length === 0) {
        throw new Error(
            `${fileName} isn't in the gallery. Check the file name in assets/images/gallery/ (capital letters matter).`
        );
    }
    if (matches.length > 1) {
        throw new Error(
            `${fileName} is in the gallery more than once, so it can't be updated automatically.`
        );
    }
    const updated = source.replace(pattern, `$1${toTsString(description)}`);
    return {
        source: updated,
        entry: `{ source: ${requireLine(fileName)}, alt: ${toTsString(description)} }`,
    };
}

/** Writes through a temporary file, so a failed write can't leave the file half-written. */
async function writeTextSafely(filePath, text) {
    const temporaryPath = `${filePath}.tmp`;
    await writeFile(temporaryPath, text, 'utf8');
    await rename(temporaryPath, filePath);
}

function parseArgs(argv) {
    const options = {
        galleryFile: DEFAULT_GALLERY_FILE,
        imageDir: DEFAULT_IMAGE_DIR,
        dryRun: false,
    };
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--body-file') options.bodyFile = argv[++i];
        else if (arg === '--gallery-file') options.galleryFile = argv[++i];
        else if (arg === '--image-dir') options.imageDir = argv[++i];
        else if (arg === '--dry-run') options.dryRun = true;
        else if (arg === '--summary-file') options.summaryFile = argv[++i];
        else throw new Error(`Unknown option: ${arg}`);
    }
    return options;
}

/** Writes the summary file if asked for, and returns the result. */
async function finish(options, result) {
    if (options.summaryFile) {
        const summary = {
            mode: result.mode,
            fileName: result.fileName,
            description: result.description,
            // new URL() percent-encodes anything that could break out of a link or <img src="">.
            imageUrl: result.imageUrl ? new URL(result.imageUrl).href : undefined,
            entry: result.entry,
        };
        await writeFile(options.summaryFile, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
    }
    return result;
}

export async function run({
    argv = [],
    env = process.env,
    fetchImpl = fetch,
    log = console.log,
} = {}) {
    const options = parseArgs(argv);
    const body = options.bodyFile ? await readFile(options.bodyFile, 'utf8') : env.ISSUE_BODY;
    if (!body) throw new Error('No issue body: set ISSUE_BODY or pass --body-file <path>.');

    const fields = parseIssue(body);
    const source = await readFile(options.galleryFile, 'utf8');

    if (fields.mode === 'existing') {
        const result = updateDescription(source, fields.fileName, fields.description);
        if (options.dryRun) {
            log(
                `Dry run: nothing was changed. The description of ${fields.fileName} would become:`
            );
        } else {
            await writeTextSafely(options.galleryFile, result.source);
            log(`Updated the description of ${fields.fileName}:`);
        }
        log(result.entry);
        return finish(options, { ...fields, ...result });
    }

    // New photo
    const issueNumber = Number(env.ISSUE_NUMBER);
    if (!Number.isInteger(issueNumber) || issueNumber <= 0) {
        throw new Error('ISSUE_NUMBER must be set to name a new photo.');
    }
    const baseName = `gallery-issue-${issueNumber}`;
    if (source.includes(`gallery/${baseName}.`)) {
        throw new Error(`Issue #${issueNumber} has already been added to the gallery.`);
    }

    if (options.dryRun) {
        const result = addPhoto(source, `${baseName}.jpg`, fields.description);
        log(
            'Dry run: nothing was changed. The new entry would be (file extension depends on the upload):'
        );
        log(result.entry);
        return { ...fields, ...result };
    }

    const fileName = await downloadImage(fields.imageUrl, {
        dir: options.imageDir,
        baseName,
        fetchImpl,
    });
    let result;
    try {
        result = addPhoto(source, fileName, fields.description);
        await writeTextSafely(options.galleryFile, result.source);
    } catch (error) {
        // Don't leave a downloaded photo behind that nothing uses.
        const saved = path.join(options.imageDir, fileName);
        if (existsSync(saved)) await unlink(saved);
        throw error;
    }
    log(`Added ${fileName} to the gallery:`);
    log(result.entry);
    return finish(options, { ...fields, fileName, ...result });
}

// Run only when called directly (node scripts/create-gallery-photo.mjs), not when imported by tests.
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
    run({ argv: process.argv.slice(2) }).catch((error) => {
        console.error(error.message);
        process.exit(1);
    });
}
