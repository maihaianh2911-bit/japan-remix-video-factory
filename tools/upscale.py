"""Make a small or soft picture larger and sharper before it goes into a story (owner, 03/12/2026: "chọn ảnh đẹp vào,
sử dụng làm nét v...vv nữa, ảnh cũ hơi xấu").

    python -I tools/upscale.py [<model.onnx>] <in.jpg> stories/media/<story>/s-<k>-<n>.jpg [--long 2400]

then append `file:stories/media/<story>/s-<k>-<n>.jpg` to the story's searches and pick that instead of the original.
Without a model the one kept in the repository is used: news/upscale_x4.onnx (Real-ESRGAN general x4v3, BSD 3-Clause,
the model of japan-news-video-factory's automatic sharpening, 5 MB; brought here on 04/12/2026, when Hugging Face
refused the session). The larger Real-ESRGAN x4plus, ONNX with 128-px tiles (`real-esrgan-x4plus-128.onnx` of the
Hugging Face model `bukuroo/RealESRGAN-ONNX`, 67 MB, fetched into the session, not kept here), may be named first
where Hugging Face answers. `pip install onnxruntime numpy pillow`.
About 2 minutes a picture on 4 CPUs. 40 % of a plain sharpened enlargement is blended back in, so a photograph keeps
its grain and skin and does not turn into a painting (tried on 03/12/2026: the model alone smooths faces too much).
The engine credits a `file:` picture as 元動画: write its real site in the caption's credit line and the closing comment.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps
import onnxruntime as ort

TILE, PAD = 128, 12          # model input, overlap kept on each side
STEP = TILE - 2 * PAD


def upscale(session, image):
    a = np.asarray(image.convert("RGB"), dtype=np.float32) / 255.0
    h, w, _ = a.shape
    padded = np.pad(a, ((PAD, PAD + TILE), (PAD, PAD + TILE), (0, 0)), mode="reflect")
    out = np.zeros((h * 4, w * 4, 3), dtype=np.float32)
    name = session.get_inputs()[0].name
    for y in range(0, h, STEP):
        for x in range(0, w, STEP):
            tile = padded[y:y + TILE, x:x + TILE].transpose(2, 0, 1)[None]
            res = session.run(None, {name: tile})[0][0].transpose(1, 2, 0)
            core = res[PAD * 4:(PAD + STEP) * 4, PAD * 4:(PAD + STEP) * 4]
            hh, ww = min(STEP, h - y) * 4, min(STEP, w - x) * 4
            out[y * 4:y * 4 + hh, x * 4:x * 4 + ww] = core[:hh, :ww]
    return Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8))


def main(model, src, dst, long_side=2400):
    image = Image.open(src)
    image = ImageOps.exif_transpose(image).convert("RGB")
    session = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
    big = upscale(session, image)
    # a little of the plain enlargement back: keeps the grain and skin of a photograph, not a painted look
    plain = image.resize(big.size, Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=2))
    big = Image.blend(big, plain, 0.4)
    scale = long_side / max(big.size)
    if scale < 1:
        big = big.resize((round(big.width * scale), round(big.height * scale)), Image.LANCZOS)
    big = big.filter(ImageFilter.UnsharpMask(radius=1.0, percent=40, threshold=2))
    big.save(dst, quality=93)
    print(f"{src}: {image.size} -> {big.size}")


if __name__ == "__main__":
    args = sys.argv[1:]
    long_side = 2400
    if "--long" in args:
        i = args.index("--long"); long_side = int(args[i + 1]); del args[i:i + 2]
    if len(args) == 2:   # no model named: the small model kept in the repository
        args.insert(0, str(Path(__file__).resolve().parent.parent / "news" / "upscale_x4.onnx"))
    if len(args) != 3:
        sys.exit(__doc__)
    main(*args, long_side=long_side)
