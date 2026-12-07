"""Makes the "Take it with you" QR codes shown on the kiosk screens.

Every link a visitor can scan is listed once in src/hooks/constants/qrLinks.json.
The screens read their links from that file too, so a QR code always matches the
page the screen shows.

Run from the repo root after adding or changing a link in qrLinks.json:
    python scripts/make-qr-codes.py
It writes:
    assets/images/qr/<name>.png   one QR code per link
    src/hooks/qrCodes.ts          the list the app uses to find each picture
Needs the qrcode package: pip install "qrcode[pil]"
"""
import json
from pathlib import Path

import qrcode
from qrcode.constants import ERROR_CORRECT_M

ROOT = Path(__file__).resolve().parent.parent
LINKS_FILE = ROOT / 'src' / 'hooks' / 'constants' / 'qrLinks.json'
QR_FOLDER = ROOT / 'assets' / 'images' / 'qr'
TS_FILE = ROOT / 'src' / 'hooks' / 'qrCodes.ts'

NAVY = '#1E3A8A'  # dark enough for any phone camera to read on white


def make_qr(url: str, out_path: Path) -> None:
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_M, box_size=12, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    qr.make_image(fill_color=NAVY, back_color='white').save(out_path)


def main() -> None:
    links = json.loads(LINKS_FILE.read_text(encoding='utf-8'))
    QR_FOLDER.mkdir(parents=True, exist_ok=True)

    # Remove pictures for links that were taken out of qrLinks.json
    for old in QR_FOLDER.glob('*.png'):
        if old.stem not in links:
            old.unlink()
            print(f'removed {old.name}')

    lines = [
        '// Made by scripts/make-qr-codes.py from src/hooks/constants/qrLinks.json.',
        '// Do not edit by hand: change qrLinks.json and run the script again.',
        '',
        'export const qrCodes = {',
    ]
    for name, url in links.items():
        make_qr(url, QR_FOLDER / f'{name}.png')
        lines.append(f"    {name}: require('@/assets/images/qr/{name}.png'),")
        print(f'{name}.png  ->  {url}')
    lines += ['};', '', 'export type QrName = keyof typeof qrCodes;', '']

    TS_FILE.write_text('\n'.join(lines), encoding='utf-8', newline='\n')
    print(f'wrote {TS_FILE.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
