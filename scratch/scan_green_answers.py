import os, glob
from PIL import Image

folders = sorted(glob.glob('FE/*'))
for folder in folders:
    if not os.path.isdir(folder):
        continue
    imgs = sorted(glob.glob(os.path.join(folder, '*.webp')))
    hits = []
    for p in imgs:
        im = Image.open(p).convert('RGB')
        w, h = im.size
        # Sample bottom-left region: x in [0.02w, 0.22w], y in [0.75h, 0.98h]
        px = im.load()
        green_ys = []
        for y in range(int(h * 0.75), int(h * 0.98), 2):
            for x in range(int(w * 0.02), int(w * 0.22), 2):
                r, g, b = px[x, y]
                if g > 90 and (g - r) > 35 and (g - b) > 15:
                    green_ys.append(y)
        if len(green_ys) >= 15:
            hits.append((os.path.basename(p), w, h, min(green_ys), max(green_ys)))
    if hits:
        print(f"{os.path.basename(folder)}: {len(hits)}/{len(imgs)} images have green 'Đáp án' (sample: {hits[0]})")
