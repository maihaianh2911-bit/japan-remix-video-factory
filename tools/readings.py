"""How the voice will read every line of a story, and how long the voice will be — before any render.

python tools/readings.py stories/<name>.json

The tool of `japan-news-video-factory` (`tools/readings.py`), brought here on 30/11/2026 for the k10 stories: the
script rules of 29/11/2026 ask for a length that is measured, not guessed, and the machine refuses a voice under
61 s. A story is read with its channel's defaults (`news/channels.py`: k10 reads at speed 1.2 with pauses of 0.1
and 0.2 s). Needs `pip install pyopenjtalk` in the session (the render does not use it).

1. The reading: each spoken line (its `say` when it has one) in kana, as Open JTalk reads it — the dictionary the
   VOICEVOX engine reads with. Look at names, numbers, counters and kanji with several readings; a wrong one is
   written `{"text": "<caption>", "say": "<reading in kana>"}` in the story, and this is run again.
2. The length, measured on the finished videos of the news repo (青山龍星; on 17 videos of 28–30/11/2026 0.6 s off
   on average, 1.9 s at most):
       seconds = (0.0975 × kana + 0.425 × commas + 0.425 × quote marks + 0.33 × middle dots + 0.59 × lines) ÷ speed
                 + line_pause × lines + scene_pause × scenes
   `commas`: every 、 and every 。？！ inside a line; `quote marks`: a 「 『 （ that does not open the line and a
   」 』 ） that does not close it; `middle dots`: every ・ (チャールズ・スペンサー). Each is a pause of the voice.
   Aim at 63–68 s: the tool warns under 63 s (iron rule 2: never under 61 s) and over 70 s (iron rule 3).
"""
import json
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from news import channels   # noqa: E402

PER_KANA, PER_COMMA, PER_LINE = 0.0975, 0.425, 0.59
VOICES = {"青山龍星": 1.0, "もち子さん": 1.08, "剣崎雌雄": 0.99, "玄野武宏": 0.94}
DEFAULT_VOICE = "青山龍星"
DEFAULT_SPEED = 0.96          # news/custom.py: the speed of a story without "pace"
MINIMUM, MARGIN = 61.0, 2.0   # iron rule 2, and a margin for the estimate
MAXIMUM = 70.0                # iron rule 3: a little over 61 s, written for about 63–70 s
PER_BRACKET, PER_DOT = 0.425, 0.33   # a quote mark inside a line, a middle dot: pauses of the voice (30/11/2026)
MARKS = "、，,。！？!?"
OPENING, CLOSING = "「『（(", "」』）)"


def inner_pauses(text):
    """(quote marks, middle dots) the voice pauses at inside a line: a mark that opens the line, closes it or
    stands beside a comma or a full stop adds nothing of its own."""
    text = text.rstrip(LINE_END)
    opening = sum(1 for at, char in enumerate(text) if char in OPENING and at > 0 and text[at - 1] not in MARKS)
    closing = sum(1 for at, char in enumerate(text)
                  if char in CLOSING and at < len(text) - 1 and text[at + 1] not in MARKS)
    return opening + closing, text.count("・")
KANA = re.compile(r"[ァ-ヺー]")
PAUSES = re.compile(r"[、，,。！？!?]")
LINE_END = "。．.！？!?」』）) 　"


def spoken(line):
    return line if isinstance(line, str) else line.get("say") or line["text"]


def main(path):
    try:
        import pyopenjtalk
    except ImportError:
        sys.exit("pip install pyopenjtalk   (the dictionary of the voice engine; then run this again)")
    if Path(path).is_dir():   # a drawn story is a folder: doodle/stories/<name>/
        path = Path(path) / "story.json"
    raw = json.loads(Path(path).read_text(encoding="utf-8"))
    if "scenes" not in raw and isinstance(raw.get("lines"), list):
        # a drawn story (channel 8, doodle/stories/<name>/story.json): its lines in a row, a line with "end": true
        # closes a scene (doodle/voice.py adds the scene pause there); without "pace", the pace doodle/voice.py takes
        scenes, group = [], []
        for line in raw["lines"]:
            group.append(line)
            if isinstance(line, dict) and line.get("end"):
                scenes, group = scenes + [{"label": "", "lines": group}], []
        scenes += [{"label": "", "lines": group}] if group else []
        story = {**raw, "scenes": scenes,
                 "pace": raw.get("pace") or {"speed": 1.2, "line_pause": 0.1, "scene_pause": 0.2}}
        if not any(isinstance(line, dict) and line.get("end") for line in raw["lines"]):
            story["pace"] = {**story["pace"], "scene_pause": 0.0}   # no scene is closed: no scene pause is added
    else:
        story = channels.inherit(raw)
    pace = story.get("pace") or {}
    speed = float(pace.get("speed", DEFAULT_SPEED))
    line_pause, scene_pause = float(pace.get("line_pause", 0.0)), float(pace.get("scene_pause", 0.0))
    scenes = story.get("scenes") or []
    seconds = kana = commas = lines = 0
    for number, scene in enumerate(scenes, 1):
        name = DEFAULT_VOICE   # the one voice: a "speaker" key is not read (news/voice.py, owner 27/11/2026)
        print(f"\n{number}. {scene.get('label', '')}")
        for line in scene.get("lines") or []:
            text = spoken(line)
            reading = pyopenjtalk.g2p(text, kana=True)
            k, c = len(KANA.findall(reading)), len(PAUSES.findall(text.rstrip(LINE_END)))
            kana, commas, lines = kana + k, commas + c, lines + 1
            brackets, dots = inner_pauses(text)
            seconds += ((PER_KANA * k + PER_COMMA * c + PER_BRACKET * brackets + PER_DOT * dots + PER_LINE) / speed
                        * VOICES.get(name, 1.0) + line_pause)
            shown = line if isinstance(line, str) else line["text"]
            print(f"   {shown}")
            print(f"   → {reading}" + ("   (say)" if not isinstance(line, str) and line.get("say") else ""))
        seconds += scene_pause
    voice = DEFAULT_VOICE
    print(f"\n{kana} kana, {commas} pauses, {lines} lines, {len(scenes)} scenes; {voice} at speed {speed:g}"
          f" (pauses {line_pause:g} / {scene_pause:g})")
    print(f"estimated voice: {seconds:.1f} s")
    if '"speaker"' in Path(path).read_text(encoding="utf-8"):
        print(f'note: "speaker" is not read: every video is read by {DEFAULT_VOICE} (owner, 27/11/2026); leave the key out')
    if story.get("trial"):
        return
    if seconds < MINIMUM + MARGIN:
        print(f"warning: under {MINIMUM + MARGIN:g} s: the machine refuses a voice under {MINIMUM:g} s (iron rule 2): "
              f"add true details of the same story before the render")
    if seconds > MAXIMUM:
        print(f"warning: over {MAXIMUM:g} s: every video is a little over {MINIMUM:g} s (iron rule 3): cut it to the "
              f"main thread before the render")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
