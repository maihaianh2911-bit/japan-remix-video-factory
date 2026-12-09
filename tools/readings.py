"""How the voice will read every line of a story, and how long the voice will be — before any render.

python tools/readings.py doodle/stories/<name>          a story of doodle/ (channel 8): the folder or its story.json
python tools/readings.py stories/<name>.json            a story of the engine (k10, stopped on 8/12/2026)

The tool of `japan-news-video-factory` (`tools/readings.py`), brought here on 30/11/2026; it reads a drawn story since
8/12/2026. A story of the engine is read with its channel's defaults (`news/channels.py`: k10 reads at speed 1.2 with
pauses of 0.1 and 0.2 s), a drawn story with its own `pace` (without one: 1.2, 0.1, 0.2, as `doodle/voice.py`).
Needs `pip install pyopenjtalk` in the session (the render does not use it).

1. The reading: each spoken line (its `say` when it has one) in kana, as Open JTalk reads it — the dictionary the
   VOICEVOX engine reads with. Look at names, numbers, counters and kanji with several readings; a wrong one is
   written `{"text": "<caption>", "say": "<reading in kana>"}` in the story, and this is run again.
2. The length. **Measured again on 8/12/2026 against the voice engine itself** (the 977 lines of 70 stories of the
   news repo, asked of VOICEVOX 0.26.1 in a session: 0.3 s off on average for a whole story, 1.2 s at most; the
   formula before it was 0.9 s off on average and 3.4 s at most on the same stories):
       seconds = (0.107 × moras + 0.43 × pauses + 0.15 × questions + 0.32 × lines) ÷ speed
                 + line_pause × lines + scene_pause × scenes
   `moras`: the kana of the reading, a small ャ ュ ョ ァ ィ ゥ ェ ォ not counted (キャ is one sound). `pauses`: every
   place inside a line where the voice stops — a run of marks between two spoken stretches counts once, whatever
   it holds: 、 。 ！？ … 「」 ・ 〜 ― → 【】 ： or a space (！？ is one pause, 」「 is one, …… is one). A mark that
   opens or closes the line adds nothing. `questions`: every ？ (the voice ends a question on one more sound,
   rising). In a drawn story the scene pause follows every line with `"end": true`.
3. **With a voice engine in the session the length is measured, not estimated** (`bash tools/voicevox_session.sh`
   starts one on 127.0.0.1:50021; `VOICEVOX_URL` names another): the tool asks it for the length of every sound of
   every line, as the voice step does, and prints `measured with the voice engine`. Without an engine it prints
   the estimate.
   A drawn video is 61–65 s: aim at 63–64 s, the tool warns under 63 s and over 64 s.
"""
import json
import os
from pathlib import Path
import re
import sys
import urllib.parse
import urllib.request

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from news import channels   # noqa: E402

PER_MORA, PER_PAUSE, PER_LINE = 0.107, 0.43, 0.32
QUESTIONS = re.compile(r"[？?]+")
VOICES = {"青山龍星": 1.0, "もち子さん": 1.08, "剣崎雌雄": 0.99, "玄野武宏": 0.94}   # the record of the voices tried
DEFAULT_VOICE = "青山龍星"
DEFAULT_SPEED = 0.96          # news/custom.py: the speed of a story without "pace"
MINIMUM, MARGIN = 61.0, 2.0   # iron rule 2, and a margin for the estimate
MAXIMUM = 65.0                # a drawn video (channel 8) is 61–65 s like every other
OVER = 64.0                   # the estimate warns from here: the real voice can come out a second longer
MAXIMUM_K10 = 70.0            # the k10 stories (stopped on 8/12/2026) were written for about 63–70 s
KANA = re.compile(r"[ァ-ヺー]")
SMALL = "ャュョァィゥェォヮ"
# what the voice says: kana, kanji, digits, letters and the few signs it reads aloud; anything else is a break
SPOKEN = r"0-9０-９A-Za-zＡ-Ｚａ-ｚぁ-ゖァ-ヺー々〆ヶ一-鿿㐀-䶿%％&＆+＋"
BREAKS = re.compile(rf"(?<=[{SPOKEN}])[^{SPOKEN}]+(?=[{SPOKEN}])")
NO_BREAK = re.compile(r"(?<=[0-9０-９])[.．,，](?=[0-9０-９])|(?<=[A-Za-z])\.")   # 1.5, 1,000, No.1: read through
ENGINE = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021")
PRE, POST, PAUSE_SCALE = 0.07, 0.12, 0.72   # as the voice steps set them (doodle/voice.py, news/voice.py)
UPSPEAK = 0.15   # a question ends on one more sound, rising (the engine adds it when it makes the sound)


def pauses_in(text):
    """How often the voice stops inside a line: once at every run of marks between two spoken stretches."""
    return len(BREAKS.findall(NO_BREAK.sub("0", text)))


def moras_of(reading):
    return len(KANA.findall(reading)) - sum(reading.count(small) for small in SMALL)


def spoken(line):
    return line if isinstance(line, str) else line.get("say") or line["text"]


def engine_speaker():
    """The id of 青山龍星 (ノーマル) in the voice engine of the session, or None when no engine answers."""
    try:
        with urllib.request.urlopen(ENGINE + "/speakers", timeout=3) as answer:
            voices = json.load(answer)
    except (OSError, ValueError):
        return None
    for voice in voices:
        if voice.get("name") == DEFAULT_VOICE:
            for style in voice.get("styles") or []:
                if style.get("name") == "ノーマル":
                    return style["id"]
    return None


def engine_seconds(text, speaker, speed):
    """The real length of one line: the lengths the engine gives for every sound and pause, as the voice step
    sets them (no sound is made). None when the engine does not answer for this line."""
    address = ENGINE + "/audio_query?" + urllib.parse.urlencode({"text": text, "speaker": speaker})
    try:
        with urllib.request.urlopen(urllib.request.Request(address, data=b"", method="POST"), timeout=60) as answer:
            query = json.load(answer)
    except (OSError, ValueError):
        return None
    total = PRE + POST
    for phrase in query.get("accent_phrases") or []:
        total += sum((mora.get("consonant_length") or 0.0) + (mora.get("vowel_length") or 0.0)
                     for mora in phrase.get("moras") or [])
        total += ((phrase.get("pause_mora") or {}).get("vowel_length") or 0.0) * PAUSE_SCALE
        moras = phrase.get("moras") or []
        if phrase.get("is_interrogative") and moras and (moras[-1].get("pitch") or 0.0) > 0:
            total += UPSPEAK
    return total / speed


def main(path):
    try:
        import pyopenjtalk
    except ImportError:
        sys.exit("pip install pyopenjtalk   (the dictionary of the voice engine; then run this again)")
    if Path(path).is_dir():   # a drawn story is a folder: doodle/stories/<name>/
        path = Path(path) / "story.json"
    raw = json.loads(Path(path).read_text(encoding="utf-8"))
    drawn = "scenes" not in raw and isinstance(raw.get("lines"), list)
    if drawn:
        # a drawn story (channel 8, doodle/stories/<name>/story.json): its lines in a row, a line with "end": true
        # closes a part (doodle/voice.py adds the scene pause there); without "pace", the pace doodle/voice.py takes
        scenes, group = [], []
        for line in raw["lines"]:
            group.append(line)
            if isinstance(line, dict) and line.get("end"):
                scenes, group = scenes + [{"label": "", "lines": group, "closed": True}], []
        scenes += [{"label": "", "lines": group, "closed": False}] if group else []
        story = {**raw, "scenes": scenes,
                 "pace": raw.get("pace") or {"speed": 1.2, "line_pause": 0.1, "scene_pause": 0.2}}
    else:
        story = channels.inherit(raw)
    pace = story.get("pace") or {}
    speed = float(pace.get("speed", DEFAULT_SPEED))
    line_pause, scene_pause = float(pace.get("line_pause", 0.0)), float(pace.get("scene_pause", 0.0))
    scenes = story.get("scenes") or []
    speaker = engine_speaker()
    seconds = measured = 0.0
    moras = pauses = lines = 0
    for number, scene in enumerate(scenes, 1):
        print(f"\n{number}. {scene.get('label', '')}")
        for line in scene.get("lines") or []:
            text = spoken(line)
            reading = pyopenjtalk.g2p(text, kana=True)
            m, c = moras_of(reading), pauses_in(text)
            moras, pauses, lines = moras + m, pauses + c, lines + 1
            estimate = (PER_MORA * m + PER_PAUSE * c + UPSPEAK * len(QUESTIONS.findall(text)) + PER_LINE) / speed
            seconds += estimate + line_pause
            real = engine_seconds(text, speaker, speed) if speaker is not None else None
            if real is None:
                speaker = None   # no engine, or it stopped answering: the estimate from here on
            measured += (estimate if real is None else real) + line_pause
            shown = line if isinstance(line, str) else line["text"]
            print(f"   {shown}")
            print(f"   → {reading}" + ("   (say)" if not isinstance(line, str) and line.get("say") else ""))
        if scene.get("closed", True):   # a drawn story: only after a line with "end": true
            seconds += scene_pause
            measured += scene_pause
    print(f"\n{moras} moras, {pauses} pauses, {lines} lines, {len(scenes)} scenes; {DEFAULT_VOICE} at speed {speed:g}"
          f" (pauses {line_pause:g} / {scene_pause:g})")
    print(f"estimated voice: {seconds:.1f} s")
    if speaker is not None:
        print(f"measured with the voice engine: {measured:.1f} s   (the length the video will have)")
        seconds = measured
    else:
        print("(no voice engine in this session: `bash tools/voicevox_session.sh` starts one, and the length is "
              "then measured instead of estimated)")
    if not drawn and '"speaker"' in Path(path).read_text(encoding="utf-8"):
        print(f'note: "speaker" is not read: every video is read by {DEFAULT_VOICE} (owner, 27/11/2026); leave the key out')
    if story.get("trial"):
        return
    most = MAXIMUM if drawn else MAXIMUM_K10
    if speaker is not None:   # measured: the length is known to a few tenths of a second
        if seconds < MINIMUM + 0.5:
            print(f"warning: under {MINIMUM:g} s, or too near it: the machine refuses a voice under {MINIMUM:g} s "
                  f"(iron rule 2): the script is too short")
        elif seconds > most:
            print(f"warning: over {most:g} s: every video is a little over {MINIMUM:g} s (iron rule 3): the script "
                  f"is too long")
    elif seconds < MINIMUM + MARGIN:
        print(f"warning: under {MINIMUM + MARGIN:g} s: the machine refuses a voice under {MINIMUM:g} s (iron rule 2), "
              f"and the estimate can be a second off: the script is too short")
    elif seconds > most:
        print(f"warning: over {most:g} s: every video is a little over {MINIMUM:g} s (iron rule 3): the script is "
              f"too long")
    elif drawn and seconds > OVER:
        print(f"warning: over {OVER:g} s: the real voice can come out a second longer than this estimate, and the "
              f"video must stay under {MAXIMUM:g} s: aim at {MINIMUM + MARGIN:g}–{OVER:g} s")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
