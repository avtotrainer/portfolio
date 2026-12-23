"""din.ge-ის ფავიკონი: დათუჩას (დათვის ბელის) თავის სილუეტი, ფერთა გამა „ფიქალი“.

გაშვება პორტფოლიოს საქაღალდიდან:
    python -I -X utf8 _illustrations/favicon.py preview   # ვარიანტების ფურცელი (scratch-ში)
    python -I -X utf8 _illustrations/favicon.py A         # არჩეული ვარიანტის ფაილები საიტის ფესვში
SVG-ს Chrome ხატავს PNG-ად, ico-ს Pillow აწყობს.
"""
import os, sys, shutil, subprocess, tempfile
from pathlib import Path
from PIL import Image

SLATE, SLATE_D, PAPER, WARM = '#4E5D6C', '#3A4652', '#FFFCF0', '#B07A3E'
ROOT = Path(__file__).resolve().parent.parent

def bear(body, ear_in, muzzle=None, face=None):
    """64×64 კოორდინატებში: თავი, ყურები, (სურვ.) დრუნჩი და სახე."""
    s = (f'<circle cx="16" cy="19" r="9.5" fill="{body}"/><circle cx="48" cy="19" r="9.5" fill="{body}"/>'
         f'<circle cx="16" cy="19" r="4.6" fill="{ear_in}"/><circle cx="48" cy="19" r="4.6" fill="{ear_in}"/>'
         f'<ellipse cx="32" cy="36" rx="21" ry="19.5" fill="{body}"/>')
    if muzzle:
        s += f'<ellipse cx="32" cy="43" rx="9.5" ry="7.5" fill="{muzzle}"/>'
    if face:
        s += (f'<circle cx="24.5" cy="33" r="2.6" fill="{face}"/><circle cx="39.5" cy="33" r="2.6" fill="{face}"/>'
              f'<ellipse cx="32" cy="40.5" rx="3.6" ry="2.6" fill="{face}"/>')
    return s

VARIANTS = {
    # A: ფიქალის კვადრატი, ქაღალდისფერი დათუჩა, ოქროსფერი შიგა ყურები და სახე
    'A': f'<rect width="64" height="64" rx="15" fill="{SLATE}"/>' + bear(PAPER, WARM, face=SLATE),
    # B: ფონის გარეშე, ფიქალისფერი სილუეტი, ქაღალდისფერი დრუნჩი
    'B': bear(SLATE, WARM, muzzle=PAPER, face=SLATE_D),
    # C: ქაღალდის კვადრატი, ფიქალისფერი სუფთა სილუეტი (ყურებში ამოჭრა)
    'C': f'<rect x="1" y="1" width="62" height="62" rx="14" fill="{PAPER}" stroke="{SLATE}" stroke-width="2"/>'
         + '<g transform="translate(32 34) scale(.86) translate(-32 -34)">' + bear(SLATE, PAPER) + '</g>',
}

def svg(v, size=64):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}">{VARIANTS[v]}</svg>'

def chrome():
    for p in (r'C:\Program Files\Google\Chrome\Application\chrome.exe', shutil.which('google-chrome') or '', shutil.which('chromium') or ''):
        if p and os.path.exists(p): return p
    sys.exit('Chrome ვერ ვიპოვე')

def shot(html, w, h, out):
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / 'p.html'
        f.write_text('<!DOCTYPE html><html><body style="margin:0;background:transparent">' + html + '</body></html>', encoding='utf-8')
        subprocess.run([chrome(), '--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
                        f'--window-size={w},{h}', f'--screenshot={out}', f.as_uri()], check=True, capture_output=True)

def build(v):
    (ROOT / 'favicon.svg').write_text(svg(v).replace(' width="64" height="64"', ''), encoding='utf-8')
    big = ROOT / 'android-chrome-512x512.png'
    shot(svg(v, 512), 512, 512, big)
    im = Image.open(big).convert('RGBA')
    for n, s in [('android-chrome-192x192.png', 192), ('favicon-32x32.png', 32), ('favicon-16x16.png', 16)]:
        im.resize((s, s), Image.LANCZOS).save(ROOT / n)
    # apple-touch: iOS გამჭვირვალეს შავად ხატავს — ქაღალდის ფონზე
    bg = Image.new('RGBA', (512, 512), PAPER); bg.alpha_composite(im)
    bg.convert('RGB').resize((180, 180), Image.LANCZOS).save(ROOT / 'apple-touch-icon.png')
    im.save(ROOT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
    print('ფაილები განახლდა, ვარიანტი', v)

def preview(out):
    cells = ''.join(
        f'<div style="text-align:center;font:600 22px sans-serif;color:#1B2428">{v}<br>'
        f'<div style="margin:10px;display:flex;gap:18px;align-items:end;justify-content:center">{svg(v,180)}{svg(v,48)}{svg(v,32)}{svg(v,16)}</div></div>'
        for v in VARIANTS)
    tab = ''.join(f'<div style="display:flex;align-items:center;gap:8px;background:#fff;border-radius:10px 10px 0 0;padding:8px 14px;'
                  f'font:14px sans-serif;width:230px">{svg(v,16)} ავთანდილ ფანგანი</div>' for v in VARIANTS)
    shot(f'<div style="background:#FBF4D8;padding:24px"><div style="display:flex;gap:30px">{cells}</div>'
         f'<div style="display:flex;gap:10px;background:#DEE1E6;padding:10px 10px 0;margin-top:16px">{tab}</div></div>', 1250, 380, out)

if __name__ == '__main__':
    a = sys.argv[1] if len(sys.argv) > 1 else 'preview'
    preview(sys.argv[2]) if a == 'preview' else build(a)
