// Tests for create-gallery-photo.mjs. Run with: node --test scripts/create-gallery-photo.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, copyFile, readdir, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    HEADINGS,
    parseIssue,
    isGitHubUpload,
    toTsString,
    addPhoto,
    updateDescription,
    run,
} from './create-gallery-photo.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const fixtureBody = path.join(here, 'fixtures', 'gallery-issue.md');
const realGalleryFile = path.join(repoRoot, 'src', 'hooks', 'useGalleryImages.ts');

const UPLOAD = 'https://github.com/user-attachments/assets/0f2c6b1e-2222-4a2b-9c3d-123456789abc';
const CHECKED =
    '- [X] Everyone who can be recognized in this photo is OK with it being shown on the kiosk.';
const UNCHECKED =
    '- [ ] Everyone who can be recognized in this photo is OK with it being shown on the kiosk.';

/** Builds an issue body the way GitHub renders the form. */
function issueBody(answers) {
    const all = {
        image: '_No response_',
        existing: '_No response_',
        description: '_No response_',
        consent: CHECKED,
        ...answers,
    };
    return Object.entries(all)
        .map(([key, value]) => `### ${HEADINGS[key]}\n\n${value}`)
        .join('\n\n');
}

const newPhoto = { image: `![photo](${UPLOAD})`, description: 'Ada rowing on Choate Pond' };
const existingPhoto = {
    existing: 'PXL_20241004_184946664.RAW-01.COVER.jpg',
    description: 'Students testing water samples',
};

/** A copy of the real gallery list and an empty image folder, so tests never touch the repo. */
async function tempGallery() {
    const dir = await mkdtemp(path.join(tmpdir(), 'gallery-test-'));
    const file = path.join(dir, 'useGalleryImages.ts');
    const imageDir = path.join(dir, 'images');
    await copyFile(realGalleryFile, file);
    await mkdir(imageDir);
    return { file, imageDir };
}

function fakeFetch({ status = 200, type = 'image/jpeg' } = {}) {
    const calls = [];
    const impl = async (url) => {
        calls.push(url);
        return {
            ok: status >= 200 && status < 300,
            status,
            headers: { get: () => type },
            arrayBuffer: async () => Buffer.from('fake image'),
        };
    };
    return { impl, calls };
}

test('reads a new-photo request from the sample issue', async () => {
    const fields = parseIssue(await readFile(fixtureBody, 'utf8'));
    assert.deepEqual(fields, {
        mode: 'new',
        imageUrl: UPLOAD,
        description: 'Students carrying buckets of water across campus for The Water Walk',
    });
});

test('reads an existing-photo request, keeping only the file name', () => {
    const fields = parseIssue(
        issueBody({
            ...existingPhoto,
            existing: '`assets/images/gallery/PXL_20241004_184946664.RAW-01.COVER.jpg`',
        })
    );
    assert.equal(fields.mode, 'existing');
    assert.equal(fields.fileName, 'PXL_20241004_184946664.RAW-01.COVER.jpg');
});

test('lists every problem in one error', () => {
    assert.throws(
        () => parseIssue(issueBody({ consent: UNCHECKED })),
        (error) =>
            error.message.includes('Upload a photo') &&
            error.message.includes('is empty') &&
            error.message.includes("isn't checked")
    );
});

test('refuses both a new upload and an existing file name at once', () => {
    assert.throws(
        () => parseIssue(issueBody({ ...newPhoto, existing: existingPhoto.existing })),
        /only one of/
    );
});

test('refuses descriptions that look like file names, or are too long', () => {
    for (const description of [
        'Pxl 20241004 184946664.Raw 01.Cover',
        'IMG.jpg',
        'Bc 8b68903a90d82664',
    ]) {
        assert.throws(
            () => parseIssue(issueBody({ ...newPhoto, description })),
            /looks like a file name/
        );
    }
    assert.throws(
        () => parseIssue(issueBody({ ...newPhoto, description: 'a'.repeat(201) })),
        /keep it under 200/
    );
});

test('only downloads files uploaded to GitHub', () => {
    assert.ok(isGitHubUpload(UPLOAD));
    assert.ok(isGitHubUpload('https://private-user-images.githubusercontent.com/1/abc.jpg'));
    assert.ok(!isGitHubUpload('https://example.com/photo.jpg'));
    assert.ok(!isGitHubUpload('https://github.com.example.com/photo.jpg'));
    assert.throws(
        () => parseIssue(issueBody({ ...newPhoto, image: '![x](https://example.com/a.jpg)' })),
        /uploaded to this issue/
    );
});

test('quotes and backslashes in descriptions cannot break the TypeScript file', () => {
    assert.equal(toTsString('Ada rowing'), "'Ada rowing'");
    assert.equal(toTsString("Ada's boat \\ dock"), '"Ada\'s boat \\\\ dock"');
    assert.equal(toTsString('The "Water Walk"'), '\'The "Water Walk"\'');
    const sneaky = "It's'); process.exit(1); (\"";
    const { source } = addPhoto(
        'export const images: GalleryImage[] = [\n];\n',
        'gallery-issue-1.jpg',
        sneaky
    );
    // The alt line holds exactly the text, as one string: evaluating it gives it back.
    const altValue = source.match(/alt: (.*),\n/)[1];
    assert.equal(new Function(`return ${altValue}`)(), sneaky);
    // A description written with double quotes can be updated again later.
    const again = updateDescription(source, 'gallery-issue-1.jpg', 'Plain text');
    assert.ok(again.source.includes("alt: 'Plain text',"));
});

test('adds a new photo at the top of the real gallery list, keeping line endings', async () => {
    const real = await readFile(realGalleryFile, 'utf8');
    for (const eol of ['\n', '\r\n']) {
        const source = real.replace(/\r?\n/g, eol);
        const result = addPhoto(source, 'gallery-issue-7.jpg', 'Ada rowing');
        const firstEntry = result.source.split('export const images: GalleryImage[] = [')[1];
        assert.ok(
            firstEntry.startsWith(
                `${eol}    {${eol}        source: require('@/assets/images/gallery/gallery-issue-7.jpg'),${eol}        alt: 'Ada rowing',${eol}    },`
            )
        );
        assert.equal(
            result.source.length - source.length,
            result.entry.replace(/\n/g, eol).length + eol.length
        );
        assert.throws(
            () => addPhoto(result.source, 'gallery-issue-7.jpg', 'Again'),
            /already in the gallery/
        );
    }
});

test('updates the description of one existing photo and nothing else', async () => {
    const source = await readFile(realGalleryFile, 'utf8');
    const result = updateDescription(
        source,
        existingPhoto.existing,
        'Students testing water samples'
    );
    const changed = result.source
        .split(/\r?\n/)
        .filter((line, i) => line !== source.split(/\r?\n/)[i]);
    assert.deepEqual(changed, ["        alt: 'Students testing water samples',"]);
    assert.throws(() => updateDescription(source, 'not-a-photo.jpg', 'x'), /isn't in the gallery/);
});

test('full run, new photo: saves the image and adds it to a copy of the gallery', async () => {
    const { file, imageDir } = await tempGallery();
    const fetch = fakeFetch();
    const result = await run({
        argv: ['--body-file', fixtureBody, '--gallery-file', file, '--image-dir', imageDir],
        env: { ISSUE_NUMBER: '42' },
        fetchImpl: fetch.impl,
        log: () => {},
    });
    assert.deepEqual(fetch.calls, [UPLOAD]);
    assert.deepEqual(await readdir(imageDir), ['gallery-issue-42.jpg']);
    assert.equal(result.fileName, 'gallery-issue-42.jpg');
    assert.ok((await readFile(file, 'utf8')).includes("gallery/gallery-issue-42.jpg'),"));

    // Running the same issue again is refused before downloading anything.
    const again = fakeFetch();
    await assert.rejects(
        run({
            argv: ['--body-file', fixtureBody, '--gallery-file', file, '--image-dir', imageDir],
            env: { ISSUE_NUMBER: '42' },
            fetchImpl: again.impl,
            log: () => {},
        }),
        /already been added/
    );
    assert.deepEqual(again.calls, []);
});

test('full run, existing photo: updates the description in a copy of the gallery', async () => {
    const { file, imageDir } = await tempGallery();
    await run({
        argv: ['--gallery-file', file, '--image-dir', imageDir],
        env: { ISSUE_BODY: issueBody(existingPhoto) },
        log: () => {},
    });
    const text = await readFile(file, 'utf8');
    assert.match(
        text,
        /PXL_20241004_184946664\.RAW-01\.COVER\.jpg'\),\s*alt: 'Students testing water samples'/
    );
    assert.deepEqual(await readdir(imageDir), []);
});

test('--dry-run changes nothing', async () => {
    const { file, imageDir } = await tempGallery();
    const before = await readFile(file, 'utf8');
    const fetch = fakeFetch();
    await run({
        argv: [
            '--body-file',
            fixtureBody,
            '--gallery-file',
            file,
            '--image-dir',
            imageDir,
            '--dry-run',
        ],
        env: { ISSUE_NUMBER: '42' },
        fetchImpl: fetch.impl,
        log: () => {},
    });
    assert.equal(await readFile(file, 'utf8'), before);
    assert.deepEqual(fetch.calls, []);
    assert.deepEqual(await readdir(imageDir), []);
});

test('a failed or non-image download changes nothing', async () => {
    const { file, imageDir } = await tempGallery();
    const before = await readFile(file, 'utf8');
    for (const fetch of [fakeFetch({ status: 404 }), fakeFetch({ type: 'text/html' })]) {
        await assert.rejects(
            run({
                argv: ['--body-file', fixtureBody, '--gallery-file', file, '--image-dir', imageDir],
                env: { ISSUE_NUMBER: '42' },
                fetchImpl: fetch.impl,
                log: () => {},
            })
        );
    }
    assert.equal(await readFile(file, 'utf8'), before);
    assert.deepEqual(await readdir(imageDir), []);
});

test('--summary-file writes what the pull request needs', async () => {
    const { file, imageDir } = await tempGallery();
    const summaryFile = path.join(imageDir, '..', 'summary.json');
    await run({
        argv: [
            '--body-file',
            fixtureBody,
            '--gallery-file',
            file,
            '--image-dir',
            imageDir,
            '--summary-file',
            summaryFile,
        ],
        env: { ISSUE_NUMBER: '42' },
        fetchImpl: fakeFetch().impl,
        log: () => {},
    });
    const summary = JSON.parse(await readFile(summaryFile, 'utf8'));
    assert.equal(summary.mode, 'new');
    assert.equal(summary.fileName, 'gallery-issue-42.jpg');
    assert.equal(summary.imageUrl, UPLOAD);
    assert.match(summary.entry, /alt: 'Students carrying buckets/);
});
