"""Blurred, darkened backgrounds of the card pictures, made once before the render:
python3 health-sign5/scripts/make_bg.py health-sign5/public/images/<video>  →  <video>/bg/<name>.jpg

The card scene once blurred the picture in the browser (CSS blur 34 px) on every frame; with two pictures crossing at a
change of card, headless Chrome sometimes took the screenshot before the page was painted and the frame came out broken
(03/12/2026). A small copy blurred here costs the browser nothing. What is kept: the middle of the square picture cut to
9:16 (as object-fit: cover showed it), blurred, at 42 % brightness and 110 % saturation."""
import sys
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = Path(sys.argv[1])
    out = folder / "bg"
    out.mkdir(exist_ok=True)
    for src in sorted(folder.glob("*.jpg")):
        im = Image.open(src).convert("RGB")
        w, h = im.size
        cw = round(h * 9 / 16)
        im = im.crop(((w - cw) // 2, 0, (w - cw) // 2 + cw, h)).resize((180, 320), Image.LANCZOS)
        im = im.filter(ImageFilter.GaussianBlur(6))
        im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(0.42)).enhance(1.1)
        im.save(out / src.name, quality=85)
    print(f"{out}: {len(list(out.glob('*.jpg')))} backgrounds")


if __name__ == "__main__":
    main()
