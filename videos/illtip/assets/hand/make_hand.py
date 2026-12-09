"""The held phone's hand (Pexels 6279105, a backlit hand holding a phone upright, front-on).
Keys the dark silhouette off the warm backdrop by brightness, grades it to a soft dark brown
(the reference's backlit hand, about rgb 35,22,20) and softens it like an out-of-focus hand.
Writes hand.webp (hand only, phone area left in) and phone.json (the phone body and screen rect in
hand.webp pixels), so the film can draw its own phone exactly over the photo's."""
import json, numpy as np
from PIL import Image
from scipy import ndimage as nd
S = 0.6
src = Image.open('src_pexels_6279105.jpg').convert('RGB'); src = src.resize((int(src.width * S), int(src.height * S)), Image.LANCZOS)
im = np.asarray(src).astype(float); H, W, _ = im.shape; L = im @ [.299, .587, .114]
a = np.clip((34 - L) / 16, 0, 1)
# the screen (white) and the phone body around it
scr = L > 235; lab, n = nd.label(scr); k = 1 + np.argmax(nd.sum(scr, lab, range(1, n + 1))); ys, xs = np.where(lab == k)
sx0, sx1, sy0, sy1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
mask = a > 0.5; mask[sy0:sy1, sx0:sx1] = True
lab, n = nd.label(mask); k = lab[(sy0 + sy1) // 2, (sx0 + sx1) // 2]; keep = lab == k
keep[-3:] |= nd.binary_dilation(keep, iterations=30)[-3:]
filled = nd.binary_fill_holes(nd.binary_closing(keep, iterations=5)); inner = nd.binary_erosion(filled, iterations=3)
alpha = nd.gaussian_filter(np.where(inner, 1.0, np.where(filled, a, 0.0)), 1.2)
# phone body: the bezel measured around the screen in this photo (48 px left, 44 px top, 42 px right, 44 px bottom at S=0.6)
bx0, by0, bx1, by1 = sx0 - 48, sy0 - 44, sx1 + 42, sy1 + 44
# grade: the reference's backlit hand is a soft dark brown (about rgb 35,22,20) whose edges catch warm light
lum = nd.gaussian_filter(L, 2) / 255
edge = nd.distance_transform_edt(alpha > 0.5); rim = np.exp(-edge / 38) * (alpha > 0.02)
rgb = np.stack([36 + 160 * lum + 82 * rim, 23 + 66 * lum + 46 * rim, 20 + 38 * lum + 30 * rim], -1)
rgb = np.stack([nd.gaussian_filter(rgb[..., c], 5) for c in range(3)], -1)
alpha = nd.gaussian_filter(alpha, 4) * 0.97
ry, rx = np.where(alpha > 0.02); cy0, cy1, cx0, cx1 = ry.min(), ry.max() + 1, rx.min(), rx.max() + 1
Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8)[cy0:cy1, cx0:cx1]).save('hand.webp', quality=90, method=6)
J = {'w': int(cx1 - cx0), 'h': int(cy1 - cy0), 'body': [int(bx0 - cx0), int(by0 - cy0), int(bx1 - bx0), int(by1 - by0)],
     'screen': [int(sx0 - cx0), int(sy0 - cy0), int(sx1 - sx0), int(sy1 - sy0)]}
json.dump(J, open('phone.json', 'w')); print(J)
