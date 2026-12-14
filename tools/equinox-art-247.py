#!/usr/bin/env python3
"""Equinox art batch 247 (Dec 13 2026, wiring): small finished pieces that were in Kat's folder but unused.
Kat's sources are only read (never moved, renamed or overwritten). Outputs:

  51 Wrapped books  -> assets/femc/equinox/art/books/
     eqx-wb-covers-1 / -3 (4 x 3 grids, BOOKS order then the echoes) -> <book id>.webp (each cover trimmed, native size)
       covers-2 (books 13-24) is SKIPPED: its airmail envelopes need Kat's Photoshop fix (EQUINOX-ART-WIRING batch 236).
       SKIP_IDS: covers whose printed title no longer matches the game (wb-harbour: the cover says "Harbour", the game
       says "Harbor" since Kat's Dec 13 answers). Drop an id from SKIP / SKIP_IDS after her fix and re-run.
     eqx-wb-shelf    -> parcel-c / parcel-u / parcel-r.webp (the twine, red-string and black-string parcels off the shelf)
     eqx-wb-page     -> page.webp (the right-hand page of the spread, the coffee ring and the turned corner)
     eqx-wb-bookcase -> bookcase.webp (opaque, Solar's empty shelves)
     index.js        -> window.EQX_BOOKS_ART = { v, covers: [ids], parcels: [c, u, r], page, bookcase }
  53 Which door     -> assets/femc/equinox/art/knock/
     eqx-knock-doors -> door-shut.webp / door-open.webp (one shared canvas, frames bottom-aligned; the open doorway's black
                        is made see-through so the figure behind it shows)
     eqx-knock-hand  -> hand.webp      eqx-knock-in-door -> in-door.webp
  55 Jobs after dark -> assets/femc/bg/eqx-shrine-torii-dawn, eqx-pier-zero-night, eqx-pier-zero-dawn (RGB q86 native)
                        assets/femc/cg/eqx-chagall-receipt (RGB q86 native)

Every low-alpha haze pixel (alpha < 48: ChatGPT's red fringe) is cleared on the cut-outs.
Usage: python3 tools/equinox-art-247.py [--preview DIR] [--no-record]
"""
import hashlib, json, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.expanduser('~/Documents/UniverseHub-Images/Femc Mode Images/Equinox')
BOOKS = os.path.join(ROOT, 'assets/femc/equinox/art/books')
KNOCK = os.path.join(ROOT, 'assets/femc/equinox/art/knock')
BG = os.path.join(ROOT, 'assets/femc/bg')
CG = os.path.join(ROOT, 'assets/femc/cg')
MANIFEST = os.path.join(ROOT, 'tools/femc-new-adds.json')
BATCH = 247

ORDER = ['wb-harbour', 'wb-bread', 'wb-detective', 'wb-letters', 'wb-paths', 'wb-nightgarden', 'wb-radio', 'wb-cats', 'wb-ward',
         'wb-rain', 'wb-wrap', 'wb-ferry',
         'wb-chess', 'wb-recipes', 'wb-marathon', 'wb-stars', 'wb-haunted', 'wb-sewing', 'wb-penpal', 'wb-arcade', 'wb-dog',
         'wb-exam', 'wb-wedding', 'wb-moving',
         'wb-umbrella', 'wb-allotment', 'wb-fourteen', 'wb-boxing', 'wb-seaglass', 'wb-thread', 'wb-konbini', 'wb-sideb',
         'wb-echo-syracuse', 'wb-echo-incheon', 'wb-echo-seoul']
SHEETS = [('eqx-wb-covers-1.png', 0), ('eqx-wb-covers-2.png', 12), ('eqx-wb-covers-3.png', 24)]
SKIP = {'eqx-wb-covers-2.png'}
SKIP_IDS = {'wb-harbour'}

done = []


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        h.update(f.read())
    return h.hexdigest()


def rgba(name):
    return np.array(Image.open(os.path.join(SRC, name)).convert('RGBA'))


def clean(x, lo=48):
    x = x.copy(); a = x[:, :, 3]
    a[a < lo] = 0
    x[:, :, 3] = a
    return x


def runs(v, th=5, min_len=20):
    out, s = [], None
    for i, n in enumerate(v):
        if n > th and s is None: s = i
        if n <= th and s is not None: out.append((s, i)); s = None
    if s is not None: out.append((s, len(v)))
    return [r for r in out if r[1] - r[0] > min_len]


def trim(x, pad=2):
    ys, xs = np.where(x[:, :, 3] > 0)
    y0, y1, x0, x1 = max(0, ys.min() - pad), min(x.shape[0], ys.max() + 1 + pad), max(0, xs.min() - pad), min(x.shape[1], xs.max() + 1 + pad)
    return x[y0:y1, x0:x1]


def save(arr, path, q=88, mode='RGBA'):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im = Image.fromarray(arr) if isinstance(arr, np.ndarray) else arr
    if mode == 'RGB': im = im.convert('RGB')
    im.save(path, 'WEBP', quality=q, method=6)
    return os.path.relpath(path, ROOT)


def note(src, outs, dest, placement):
    p = os.path.join(SRC, src)
    done.append({'batch': BATCH, 'source': 'Femc Mode Images/Equinox/' + src, 'size': os.path.getsize(p), 'sha256': sha(p),
                 'status': 'integrated', 'destination': dest, 'outputs': outs, 'placement': placement})


def books():
    covers = []
    for sheet, start in SHEETS:
        if sheet in SKIP:
            print(f'skip {sheet} (needs Kat\'s Photoshop fix)')
            continue
        x = clean(rgba(sheet)); a = x[:, :, 3] > 128
        cols, rows = runs(a.sum(0)), runs(a.sum(1))
        outs = []
        for r, (y0, y1) in enumerate(rows):
            for c, (x0, x1) in enumerate(cols):
                i = start + r * len(cols) + c
                cell = x[max(0, y0 - 6):y1 + 6, max(0, x0 - 6):x1 + 6]
                if (cell[:, :, 3] > 128).sum() < 5000 or i >= len(ORDER):
                    continue
                bid = ORDER[i]
                if bid in SKIP_IDS:
                    print(f'skip {bid} (title on the cover differs from the game)')
                    continue
                outs.append(save(trim(cell), os.path.join(BOOKS, bid + '.webp')))
                covers.append(bid)
        note(sheet, outs, 'assets/femc/equinox/art/books', 'wrapped-books.js cover(): the parcel grid, the side panel, the shelf detail and the margin card')
    # parcels off the shelf: left column, rows 1-3 = twine, red string, black string
    x = clean(rgba('eqx-wb-shelf.png'))
    boxes = {'c': (450, 150, 660, 405), 'u': (450, 450, 660, 695), 'r': (450, 738, 660, 985)}
    outs = []
    for k, (l, t, r_, b) in boxes.items():
        cell = x[t:b, l:r_].copy()
        # keep only the parcel: drop the shelf wood (dark red) around it by its own paper / string bounding box
        rgb = cell[:, :, :3].astype(int)
        paper = (rgb[:, :, 0] > 120) & (rgb[:, :, 1] > 80) & (rgb[:, :, 0] - rgb[:, :, 2] > 30)
        ys, xs = np.where(paper)
        cut = cell[ys.min():ys.max() + 1, xs.min():xs.max() + 1].copy()
        # the wood showing in the parcel's rounded corners: dark pixels reached from the edge go see-through
        h, w = cut.shape[:2]
        yy_, xx_ = np.mgrid[0:h, 0:w]
        band = np.minimum(np.minimum(yy_, xx_), np.minimum(h - 1 - yy_, w - 1 - xx_)) < 18
        r_ = cut[:, :, 0].astype(int)
        dark = (cut[:, :, :3].max(2) < 120) & (r_ > 40) & band   # wood, not the black string
        seen = np.zeros((h, w), bool)
        stack = [(0, 0), (0, w - 1), (h - 1, 0), (h - 1, w - 1)] + [(0, i) for i in range(w)] + [(h - 1, i) for i in range(w)] + [(i, 0) for i in range(h)] + [(i, w - 1) for i in range(h)]
        while stack:
            yy, xx = stack.pop()
            if yy < 0 or xx < 0 or yy >= h or xx >= w or seen[yy, xx] or not dark[yy, xx]:
                continue
            seen[yy, xx] = True
            stack += [(yy + 1, xx), (yy - 1, xx), (yy, xx + 1), (yy, xx - 1)]
        cut[seen, 3] = 0
        outs.append(save(cut, os.path.join(BOOKS, f'parcel-{k}.webp')))
    note('eqx-wb-shelf.png', outs, 'assets/femc/equinox/art/books', 'wrapped-books.js parcels (.wb-paper art; the words and string colour stay drawn)')
    # the page: the right-hand page of the spread
    pg = Image.open(os.path.join(SRC, 'eqx-wb-page.png')).convert('RGB').crop((772, 46, 1408, 980))
    note('eqx-wb-page.png', [save(pg, os.path.join(BOOKS, 'page.webp'), q=86, mode='RGB')], 'assets/femc/equinox/art/books', 'wrapped-books.css .wb-page background (html.wb-art-page)')
    bc = Image.open(os.path.join(SRC, 'eqx-wb-bookcase.png')).convert('RGB')
    note('eqx-wb-bookcase.png', [save(bc, os.path.join(BOOKS, 'bookcase.webp'), q=84, mode='RGB')], 'assets/femc/equinox/art/books', 'wrapped-books.css .wb-case background (html.wb-art-case)')
    covers = [b for b in ORDER if b in covers]
    with open(os.path.join(BOOKS, 'index.js'), 'w') as f:
        f.write('/* Wrapped-book art (EQUINOX-ART-TODO 51; written by tools/equinox-art-247.py, Dec 13 2026). wrapped-books.js reads it;\n'
                '   anything not listed (or failing to load) keeps its drawn CSS stand-in. */\n')
        f.write('window.EQX_BOOKS_ART = ' + json.dumps({'v': BATCH, 'covers': covers, 'parcels': ['c', 'u', 'r'], 'page': True, 'bookcase': True}) + ';\n')
    print(f'books: {len(covers)} covers, 3 parcels, page, bookcase')


def knock():
    x = clean(rgba('eqx-knock-doors.png'))
    a = x[:, :, 3] > 128
    cols = runs(a.sum(0))
    rows = runs(a.sum(1))
    (s0, s1), (o0, o1) = cols[0], cols[1]
    y0, y1 = rows[0]
    shut, opn = x[y0:y1, s0:s1].copy(), x[y0:y1, o0:o1].copy()
    # the open doorway: flood the near-black interior from its middle and make it see-through (feathered by brightness)
    h, w = opn.shape[:2]
    v = opn[:, :, :3].max(2).astype(int)
    seen = np.zeros((h, w), bool)
    sy, sx = h // 2, int(w * 0.66)
    stack = [(sy, sx)]
    while stack:
        yy, xx = stack.pop()
        if yy < 0 or xx < 0 or yy >= h or xx >= w or seen[yy, xx] or v[yy, xx] > 46:
            continue
        seen[yy, xx] = True
        stack += [(yy + 1, xx), (yy - 1, xx), (yy, xx + 1), (yy, xx - 1)]
    fade = np.clip((v - 14) / 32.0, 0, 1)
    al = opn[:, :, 3].astype(float)
    al[seen] = al[seen] * fade[seen]
    opn[:, :, 3] = al.astype(np.uint8)
    W = max(shut.shape[1], opn.shape[1]) + 4
    def canvas(p):
        c = np.zeros((h, W, 4), np.uint8); ox = (W - p.shape[1]) // 2
        c[:, ox:ox + p.shape[1]] = p
        return c
    outs = [save(canvas(shut), os.path.join(KNOCK, 'door-shut.webp'), q=90), save(canvas(opn), os.path.join(KNOCK, 'door-open.webp'), q=90)]
    print(f'knock: doors {W}x{h}, doorway cleared {seen.sum()} px')
    note('eqx-knock-doors.png', outs, 'assets/femc/equinox/art/knock', 'knock-doors.js: each door (shut / open; peek and open swap to the open one)')
    note('eqx-knock-hand.png', [save(trim(clean(rgba('eqx-knock-hand.png'))), os.path.join(KNOCK, 'hand.webp'), q=88)], 'assets/femc/equinox/art/knock', 'knock-doors.js .hand (a wrong door reaching out)')
    note('eqx-knock-in-door.png', [save(trim(clean(rgba('eqx-knock-in-door.png'))), os.path.join(KNOCK, 'in-door.webp'), q=88)], 'assets/femc/equinox/art/knock', 'knock-doors.js .behind (the Knock in the real doorway)')


def jobs():
    for src, out, dest, place in [
        ('eqx-shrine-torii-dawn.png', 'eqx-shrine-torii-dawn', BG, 'jobs-eerie-b.js jb-am-4 place line bg:'),
        ('eqx-pier-zero-night.png', 'eqx-pier-zero-night', BG, 'jobs-eerie-b.js jb-fm-1 place line bg:'),
        ('eqx-pier-zero-dawn.png', 'eqx-pier-zero-dawn', BG, 'jobs-eerie-b.js jb-fm-4 place line bg:'),
        ('equinox cgs/eqx-chagall-receipt.png', 'eqx-chagall-receipt', CG, 'jobs-eerie-a.js jb-ch-5 { cg } on the receipt line, cleared after')]:
        im = Image.open(os.path.join(SRC, src)).convert('RGB')
        note(src, [save(im, os.path.join(dest, out + '.webp'), q=86, mode='RGB')], os.path.relpath(dest, ROOT), place)
    print('jobs: 3 backgrounds, 1 CG')


def preview(d):
    os.makedirs(d, exist_ok=True)
    tiles = []
    for folder in (BOOKS, KNOCK):
        for n in sorted(os.listdir(folder)):
            if n.endswith('.webp'):
                im = Image.open(os.path.join(folder, n)).convert('RGBA'); im.thumbnail((220, 220))
                bg = Image.new('RGBA', (230, 230), (235, 235, 235, 255)); bg.alpha_composite(im, ((230 - im.width) // 2, (230 - im.height) // 2))
                tiles.append(bg)
    cols = 8; rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new('RGBA', (cols * 230, rows * 230), 'white')
    for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * 230, (i // cols) * 230))
    sheet.save(os.path.join(d, 'batch247.png'))
    print('preview:', os.path.join(d, 'batch247.png'))


if __name__ == '__main__':
    books(); knock(); jobs()
    if '--preview' in sys.argv: preview(sys.argv[sys.argv.index('--preview') + 1])
    if '--no-record' not in sys.argv:
        m = json.load(open(MANIFEST))
        srcs = {e['source'] for e in done}
        m['entries'] = [e for e in m['entries'] if not (e.get('batch') == BATCH and e.get('source') in srcs)] + done
        with open(MANIFEST, 'w') as f:
            json.dump(m, f, indent=2, ensure_ascii=False); f.write('\n')
        print(f'tools/femc-new-adds.json: {len(done)} entries (batch {BATCH})')
