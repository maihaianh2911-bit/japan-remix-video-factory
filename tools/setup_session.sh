#!/usr/bin/env bash
# What a chat session needs before its first preview, in one go (run it once when the chat starts):
#
#   bash tools/setup_session.sh              k10: the fonts and ffmpeg, the Python packages of the preview and of the
#                                            picture effects, the reading dictionary of tools/readings.py, the typeface
#   bash tools/setup_session.sh tin-tuc      … and the news videos: the voice engine in the session and tin-tuc/'s packages
#   bash tools/setup_session.sh health       … and the health videos: the voice engine and health-sign5/'s packages
#   bash tools/setup_session.sh doodle       … and the drawn videos: the voice engine and doodle/remotion's packages
#
# Nothing here stops on a failure: each part says "ok" or "MISSING", and the chat goes on with what it has.
set -uo pipefail
cd "$(dirname "$0")/.."
say() { printf '%-28s %s\n' "$1" "$2"; }

if bash tools/install_deps.sh >/dev/null 2>&1; then say "fonts and ffmpeg" ok; else say "fonts and ffmpeg" MISSING; fi

if python3 -m pip install -q -r requirements.txt numpy opencv-python-headless onnxruntime pyopenjtalk >/dev/null 2>&1
then say "python packages" ok; else say "python packages" MISSING; fi

FONT=fonts/ShipporiMinchoB1-ExtraBold.ttf
if [[ ! -s $FONT ]]; then
  mkdir -p fonts
  { curl -fsSL --retry 3 --max-time 120 -o "$FONT.part" \
      https://raw.githubusercontent.com/google/fonts/main/ofl/shipporiminchob1/ShipporiMinchoB1-ExtraBold.ttf \
    && mv "$FONT.part" "$FONT"; } || rm -f "$FONT.part"
fi
if [[ -s $FONT ]]; then say "display typeface" ok; else say "display typeface" MISSING; fi

if python3 -c "import pyopenjtalk; pyopenjtalk.g2p('試験', kana=True)" >/dev/null 2>&1
then say "reading dictionary" ok; else say "reading dictionary" MISSING; fi

packages() {   # the node packages of one Remotion project
  if (cd "$1" && { [[ -d node_modules ]] || npm ci --no-audit --no-fund >/dev/null 2>&1; }); then say "$1 packages" ok; else say "$1 packages" MISSING; fi
}
voice() { say "voice engine" "$(bash tools/voicevox_session.sh 2>&1 | tail -1)"; }
for extra in "$@"; do
  case $extra in
    tin-tuc) voice; packages tin-tuc ;;
    health)  voice; packages health-sign5 ;;
    doodle)  voice; packages doodle/remotion
             # the Mincho of src/PersonFrame.tsx is read from public/fonts/ (fonts/ is not kept in git)
             if [[ -s $FONT ]]; then mkdir -p doodle/remotion/public/fonts && cp "$FONT" doodle/remotion/public/fonts/; fi ;;
    listen)  if python3 -m pip install -q sherpa-onnx numpy >/dev/null 2>&1; then say "speech to text" "ok (the model, 560 MB, comes with the first tools/listen.py)"; else say "speech to text" MISSING; fi ;;
    *)       say "$extra" "unknown (tin-tuc, health, doodle, listen)" ;;
  esac
done
if [[ -x /usr/bin/google-chrome ]]; then say "chrome for remotion" ok; else say "chrome for remotion" "MISSING (/usr/bin/google-chrome)"; fi
if gh api user >/dev/null 2>&1; then say "github (gh api)" ok; else say "github (gh api)" MISSING; fi
