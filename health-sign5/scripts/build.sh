#!/usr/bin/env bash
# Một video sức khỏe từ đầu đến cuối:  bash scripts/build.sh <tên>      (stories/<tên>/story.json + src/script.ts)
#   1. giọng đọc 青山龍星 (cần máy đọc giọng: bash ../tools/voicevox_session.sh) → stories/<tên>/out/voice.wav, timing.json
#   2. chép timing.json vào src/timing.json: mọi mốc thời gian của src/script.ts lấy từ đó (src/timeline.ts)
#   3. STILLS=1: chỉ chụp các frame kiểm tra (out/stills/sheet.jpg) rồi dừng; không thì dựng hình
#   4. ghép giọng, nhạc, tiếng động → stories/<tên>/out/video.mp4, subtitles.srt, cover.jpg
# Dùng lại giọng đã có (chỉ sửa hình): VOICE=0 bash scripts/build.sh <tên>
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=${1:?tên video: thư mục trong stories/}
STORY=health-sign5/stories/$NAME
FLAGS=${REMOTION_FLAGS:-"--browser-executable=/usr/bin/google-chrome --chrome-mode=chrome-for-testing"}
# the video of src/videos/index.ts with the same name as the story folder
PROPS="{\"video\":\"$NAME\"}"
if [ "${VOICE:-1}" = "1" ]; then (cd .. && python3 -m doodle.voice "$STORY"); fi
cp "stories/$NAME/out/timing.json" src/timing.json
npx tsc --noEmit
if [ "${STILLS:-0}" = "1" ]; then
  mkdir -p out/stills && rm -f out/stills/s_*.png
  python3 - "$NAME" <<'PY' > out/stills/.seconds
import json, sys
timing = json.load(open(f"stories/{sys.argv[1]}/out/timing.json"))
print(" ".join(f"{line['start'] + (line['end'] - line['start']) * 0.8:.2f}" for line in timing["lines"]))
PY
  for sec in $(cat out/stills/.seconds); do
    frame=$(python3 -c "print(int(round($sec*30)))")
    npx remotion still Video "out/stills/s_$(printf '%06.2f' "$sec").png" --frame="$frame" --props="$PROPS" $FLAGS --log=error >/dev/null
  done
  python3 - <<'PY'
from PIL import Image, ImageDraw
import glob
files = sorted(glob.glob("out/stills/s_*.png")); cols, w, h = 6, 270, 480
sheet = Image.new("RGB", (cols * w, ((len(files) + cols - 1) // cols) * h), "black")
for i, name in enumerate(files):
    im = Image.open(name).convert("RGB").resize((w, h)); ImageDraw.Draw(im).text((6, 6), name.split("_")[-1][:-4] + " s", fill="yellow")
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save("out/stills/sheet.jpg", quality=85); print(len(files), "frames → health-sign5/out/stills/sheet.jpg")
PY
  exit 0
fi
npx remotion render Video "stories/$NAME/out/picture.mp4" --muted --concurrency=2 --props="$PROPS" $FLAGS --log=error
# GitHub refuses a file over 100 MB: a picture over 80 MB (the detailed pictures of 01/12/2026 came out at 151 MB) is
# encoded again with its bitrate capped (10 Mbit/s: about 80 MB a minute at most, still sharp on a phone)
PIC="stories/$NAME/out/picture.mp4"
if [ "$(stat -c %s "$PIC")" -gt 80000000 ]; then
  ffmpeg -v error -y -i "$PIC" -c:v libx264 -preset slow -crf 20 -maxrate 10M -bufsize 20M -pix_fmt yuv420p -an "$PIC.small.mp4"
  mv "$PIC.small.mp4" "$PIC"
fi
(cd .. && python3 -m doodle.sound "$STORY")
# a broken frame (Chrome took the screenshot before the page was painted) stops here: render again, never publish it
python3 scripts/check_frames.py "stories/$NAME/out/video.mp4"
