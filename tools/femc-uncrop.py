"""Give a cropped portrait folder its whole picture back (Kat, Nov 20 2026: never crop portraits; she trims them herself on
the placement page). Run: python3 tools/femc-uncrop.py FOLDER OUTDIR SOURCE [SOURCE ...]
  FOLDER   assets/femc/portraits/<id>; OUTDIR gets one PNG per face; SOURCE Kat's transparent sheets or single pictures
           (a 3:2 sheet is read as 3 x 2 cells, a 3:1 strip as 3 x 1, anything else as one picture).
How: every face is matched to its source cell (SIFT + a similarity transform); the canvas grows (or shrinks) to the union of
all the cells' art under those transforms plus a 10 px margin (none at the bottom), and each face is re-rendered from its
cell. Prints the new canvas, the offset and the factor for scale.js (x NH / CH) and the face centre ([0] x CH / NH, [1] =
(old x frac x CW + OX) / NW): the head keeps its size and spot. Faces with no match are reported and left out."""
import sys, os, glob, numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image
folder, out, srcs = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True)
cells = []
for path in srcs:
    im = np.asarray(Image.open(path).convert('RGBA')); H, W = im.shape[:2]; ar = W / H
    c, r = (3, 2) if abs(ar - 1.5) < .08 else (3, 1) if abs(ar - 3) < .15 else (1, 1)
    A = im[..., 3] > 40
    def cut(axis, n):
        L = W if axis == 'x' else H; prof = A.sum(axis=0 if axis == 'x' else 1); res = [0]
        for k in range(1, n):
            at = L * k // n; sp = L // (n * 5); res.append(at - sp + int(np.argmin(prof[at - sp: at + sp])))
        return res + [L]
    xs, ys = cut('x', c), cut('y', r)
    for j in range(r):
        for i in range(c):
            cell = im.copy(); m = np.zeros(A.shape, bool); m[ys[j]:ys[j + 1], xs[i]:xs[i + 1]] = True
            lab, n = ndi.label((im[..., 3] > 40) & m)
            if n:  # the figure, not faint haze or a neighbour's stray pixels
                sz = ndi.sum(np.ones_like(lab), lab, range(1, n + 1)); keep = np.isin(lab, [k + 1 for k in range(n) if sz[k] > sz.max() * .02])
                m &= ndi.binary_dilation(keep, iterations=3)
            cell[..., 3] = cell[..., 3] * m
            cells.append((f'{os.path.basename(path)}[{j},{i}]', cell))
sift = cv2.SIFT_create(5000)
def feats(rgba):
    g = cv2.cvtColor(np.ascontiguousarray(rgba[..., :3]), cv2.COLOR_RGB2GRAY); m = (rgba[..., 3] > 40).astype(np.uint8) * 255
    return sift.detectAndCompute(g, m)
CF = [(n, im, *feats(im)) for n, im in cells]
bf = cv2.BFMatcher(); jobs = []; CH = CW = None
for f in sorted(glob.glob(folder + '/*.webp')):
    E = np.asarray(Image.open(f).convert('RGBA')); CH, CW = E.shape[:2]
    ke, de = feats(E); best = None
    for n, im, kc, dc in CF:
        if dc is None or de is None: continue
        ms = [a for a, b in bf.knnMatch(dc, de, k=2) if a.distance < .7 * b.distance]
        if len(ms) < 12: continue
        M, inl = cv2.estimateAffinePartial2D(np.float32([kc[m.queryIdx].pt for m in ms]), np.float32([ke[m.trainIdx].pt for m in ms]), method=cv2.RANSAC, ransacReprojThreshold=2.0)
        if M is None: continue
        k = int(inl.sum())
        if not best or k > best[0]: best = (k, n, im, M)
    name = os.path.basename(f)[:-5]
    if not best or best[0] < 25: print(name, 'NO MATCH', best and best[0]); continue
    jobs.append((name, *best))
lo_x = lo_y = 1e9; hi_x = hi_y = -1e9
for name, k, n, im, M in jobs:
    yy, xx = np.nonzero(im[..., 3] > 40)
    pts = np.float32([[xx.min(), yy.min()], [xx.max() + 1, yy.min()], [xx.min(), yy.max() + 1], [xx.max() + 1, yy.max() + 1]])
    q = pts @ M[:, :2].T + M[:, 2]
    lo_x, hi_x, lo_y, hi_y = min(lo_x, q[:, 0].min()), max(hi_x, q[:, 0].max()), min(lo_y, q[:, 1].min()), max(hi_y, q[:, 1].max())
mg = 10; OX, OY = int(np.ceil(mg - lo_x)), int(np.ceil(mg - lo_y)); NW, NH = int(np.ceil(hi_x + OX + mg)), int(np.ceil(hi_y + OY))
print('CANVAS', CW, CH, '->', NW, NH, 'offset', OX, OY)
for name, k, n, im, M in jobs:
    M = M.copy(); M[0, 2] += OX; M[1, 2] += OY; sc = float(np.hypot(M[0, 0], M[0, 1]))
    pm = im.astype(np.float32); pm[..., :3] *= pm[..., 3:4] / 255
    cv = cv2.warpAffine(pm, M, (NW, NH), flags=cv2.INTER_AREA if sc < 1 else cv2.INTER_LINEAR, borderValue=0)
    a = cv[..., 3:4]; rgb = np.where(a > 0, cv[..., :3] / np.maximum(a, 1e-3) * 255, 0)
    Image.fromarray(np.dstack([np.clip(rgb, 0, 255), np.clip(a, 0, 255)]).astype(np.uint8)).save(f'{out}/{name}.png')
    print(name, 'from', n, 'inliers', k, 'scale', round(sc, 3))
