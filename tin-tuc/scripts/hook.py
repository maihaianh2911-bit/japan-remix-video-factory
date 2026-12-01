"""The hook picture of a sports video (kênh 10): a fitting sports background + the person of the news, cut out.

    python tin-tuc/scripts/hook.py <background.jpg> <person.jpg> <out.jpg> [--crop x0,y0,x1,y1] [--height 0.96]
                                   [--x R|0.5] [--top 0.05] [--dim 0.95] [--size 1240x1200] [--parts 1] [--cut <person.png>]

Owner, 1/12/2026, of three trials on 佐藤輝明 (`stories/satocubs`): "kiểu 2 ổn đấy", then "luôn mở kiểu này". The person
is cut out of a press photograph (rembg, model `isnet-general-use`, 179 MB from GitHub the first time:
`pip install rembg`), only the largest part of the mask is kept, the edges where the photograph itself cut the body
(its left, right or bottom border) fade out, and a thin white edge and a soft shadow lift the person off the
background. The background (a stadium, a rink, a ring: the place of the news) is cut to `--crop` (fractions of the
picture), lightly blurred and dimmed (`--dim`). The picture is 1240×1200 by default, the shape of the clipping card
of the news frame (`Clipping` in `src/kit.tsx`); `--size 1620x1143` gives the shape of the footage of the other frame
(`ClipFrame` in `src/clipframe.tsx`, 1080×762). `--parts 2` keeps two people who do not touch in the photograph. `--height` is the person's height as a part of the picture, `--x` the centre of
the person (or `R`: against the right edge), `--top` where the head starts. Keep the face in the upper half and clear
of the red stamp at the foot. `--cut` saves the cut-out too (a transparent PNG), to try other layouts quickly.
"""
import argparse

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

W, H = 1240, 1200   # --size changes them


def cut_out(photo, parts=1):
    from rembg import new_session, remove
    rgba = np.array(remove(photo, session=new_session("isnet-general-use")))
    alpha = rgba[:, :, 3].astype(np.float32) / 255
    count, labels, stats, _ = cv2.connectedComponentsWithStats((alpha > 0.5).astype(np.uint8))
    if count > 1:   # the person, without stray bits of the backdrop
        biggest = 1 + np.argsort(stats[1:, cv2.CC_STAT_AREA])[::-1][:parts]
        main = np.isin(labels, biggest).astype(np.uint8)
        alpha *= cv2.dilate(main, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    return np.array(photo), cv2.GaussianBlur(alpha, (3, 3), 0)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("background")
    parser.add_argument("person")
    parser.add_argument("out")
    parser.add_argument("--crop", default="0,0,1,1")
    parser.add_argument("--height", type=float, default=0.96)
    parser.add_argument("--x", default="R")
    parser.add_argument("--top", type=float, default=0.05)
    parser.add_argument("--dim", type=float, default=0.95)
    parser.add_argument("--size", default="1240x1200")
    parser.add_argument("--parts", type=int, default=1)
    parser.add_argument("--cut")
    args = parser.parse_args()
    global W, H
    W, H = map(int, args.size.lower().split("x"))

    x0, y0, x1, y1 = map(float, args.crop.split(","))
    bg = Image.open(args.background).convert("RGB")
    bw, bh = bg.size
    bg = bg.crop((int(x0 * bw), int(y0 * bh), int(x1 * bw), int(y1 * bh))).resize((W, H), Image.LANCZOS)
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(1.6))).enhance(args.dim)
    canvas = np.array(bg).astype(np.float32)

    rgb, alpha = cut_out(Image.open(args.person).convert("RGB"), args.parts)
    if args.cut:
        Image.fromarray(np.dstack([rgb, (alpha * 255).astype(np.uint8)]), "RGBA").save(args.cut)
    ph, pw = alpha.shape
    # fade the borders where the photograph cut the body
    ramp = 110
    yy, xx = np.mgrid[0:ph, 0:pw]
    body = alpha > 0.5
    fade = np.ones_like(alpha)
    if body[:, :3].any():
        fade = np.minimum(fade, np.clip(xx / ramp, 0, 1))
    if body[:, -3:].any():
        fade = np.minimum(fade, np.clip((pw - 1 - xx) / ramp, 0, 1))
    if body[-3:, :].any():
        fade = np.minimum(fade, np.clip((ph - 1 - yy) / (ramp * 1.6), 0, 1))

    scale = args.height * H / ph
    nw, nh = int(pw * scale), int(ph * scale)
    rgb = cv2.resize(rgb, (nw, nh), interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)
    alpha = cv2.resize(alpha, (nw, nh), interpolation=cv2.INTER_LINEAR)
    fade = cv2.resize(fade, (nw, nh), interpolation=cv2.INTER_LINEAR)
    px = W - nw if args.x == "R" else int(float(args.x) * W - nw / 2)
    py = int(args.top * H)

    def paste(layer, a, ox, oy):
        X0, Y0, X1, Y1 = max(ox, 0), max(oy, 0), min(ox + a.shape[1], W), min(oy + a.shape[0], H)
        if X1 > X0 and Y1 > Y0:
            la = a[Y0 - oy:Y1 - oy, X0 - ox:X1 - ox, None]
            canvas[Y0:Y1, X0:X1] = canvas[Y0:Y1, X0:X1] * (1 - la) + layer[Y0 - oy:Y1 - oy, X0 - ox:X1 - ox] * la

    shadow = cv2.GaussianBlur(alpha * fade, (0, 0), 22) * 0.55
    paste(np.zeros((nh, nw, 3), np.float32), shadow, px + 18, py + 22)
    ring = cv2.dilate((alpha > 0.5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    paste(np.full((nh, nw, 3), 255, np.float32), cv2.GaussianBlur(ring.astype(np.float32), (0, 0), 1.2) * fade, px, py)
    person = Image.fromarray(rgb)
    person = ImageEnhance.Contrast(person).enhance(1.05).filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    paste(np.array(person).astype(np.float32), alpha * fade, px, py)
    Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8)).save(args.out, quality=93)
    print(f"{args.out}: person {nw}×{nh} at ({px}, {py}); look at it: the face whole, in the upper half, no stray bits")


if __name__ == "__main__":
    main()
