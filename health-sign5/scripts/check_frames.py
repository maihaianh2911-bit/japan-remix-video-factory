"""Find the broken frames of a rendered video: python3 health-sign5/scripts/check_frames.py <video> [--quiet]

A broken frame (seen 03/12/2026: headless Chrome took the screenshot before every tile of the page was painted, so the
frame shows the top strip of the picture repeated in a grid) looks like neither of its neighbours, while a frame of a
fade or a slide lies between them. So each frame is compared with the mean of the frame before and the frame after
(on a 54×96 grey copy): a frame further than LIMIT from that mean is broken. Prints the broken frames and their second,
and exits 1 when there is one (scripts/build.sh stops then, so a broken video is never published)."""
import subprocess
import sys

import numpy as np

W, H, LIMIT = 54, 96, 12.0


def broken(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
    middle = (frames[:-2] + frames[2:]) / 2
    off = np.abs(frames[1:-1] - middle).mean(axis=(1, 2))
    return [(i + 1, float(v)) for i, v in enumerate(off) if v > LIMIT], len(frames)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    bad, total = broken(sys.argv[1])
    if bad:
        print(f"{sys.argv[1]}: {len(bad)} broken frame(s) of {total}: "
              + ", ".join(f"{n} ({n / 30:.2f} s, {v:.0f})" for n, v in bad[:40]))
        sys.exit(1)
    print(f"{sys.argv[1]}: {total} frames, none broken")


if __name__ == "__main__":
    main()
