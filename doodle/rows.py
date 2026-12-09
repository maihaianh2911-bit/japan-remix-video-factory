"""The words on screen of a channel-8 photo video: the voice cut into phrases, each set in rows.

    python -m doodle.rows doodle/stories/<name>

Reads <story>/out/timing.json (doodle/voice.py) and, when it exists, doodle/remotion/src/timings/<name>.fix.json
({"<phrase>": ["<row>", "<row>"], …}: the rows of a phrase set by hand where the cut below reads badly), and writes
doodle/remotion/src/timings/<name>.rows.json: [{"a", "b", "s", "rows"}] — when the phrase starts and ends (seconds of
the voice), its words, its rows. src/PhotoFrame.tsx shows one phrase at a time in the middle of the picture.
A phrase ends at 、 or 。 outside 「」; a piece of four characters or fewer that ends at 、 joins the next one when the
voice runs on (a pause under 0.4 s); a phrase over 12 characters is cut into rows where budoux puts a phrase boundary
(the fewest rows, then the shortest longest row). Look at every phrase it prints, and set by hand the ones that read
badly (the six of kodokushi-genba: its fix file)."""
import json
from pathlib import Path
import sys

import budoux

CAP = 12


def phrases(timing):
    out = []
    for line in timing["lines"]:
        chars, start, depth = list(line["text"]), 0, 0
        for i, ch in enumerate(chars):
            depth += (ch == "「") - (ch == "」")
            if (ch in "、。" and depth == 0) or i == len(chars) - 1:
                s = "".join(chars[start:i + 1]).rstrip("、。")
                if s:
                    out.append({"a": round(line["start"] + line["chars"][start][0], 3),
                                "b": round(line["start"] + line["chars"][i][1], 3), "s": s, "comma": ch == "、"})
                start = i + 1
    for i in range(len(out) - 2, -1, -1):
        if len(out[i]["s"]) <= 4 and out[i]["comma"] and out[i + 1]["a"] - out[i]["b"] < 0.4:
            out[i + 1] = {"a": out[i]["a"], "b": out[i + 1]["b"], "s": out[i]["s"] + "、" + out[i + 1]["s"],
                          "comma": out[i + 1]["comma"]}
            del out[i]
    for p in out:
        del p["comma"]
    return out


def rows(s, parser, fix):
    if s in fix:
        return fix[s]
    if len(s) <= CAP:
        return [s]
    chunks, best = parser.parse(s), None
    for k in range(1, len(chunks)):
        a, b = "".join(chunks[:k]), "".join(chunks[k:])
        if len(a) > CAP:
            continue
        r = [a] + (rows(b, parser, fix) if len(b) > CAP else [b])
        score = (len(r), max(map(len, r)))
        if best is None or score < best[0]:
            best = (score, r)
    if best is None:
        h = (len(s) + 1) // 2
        return [s[:h]] + rows(s[h:], parser, fix)
    return best[1]


def main():
    story = Path(sys.argv[1])
    name = story.name
    timings = Path(__file__).parent / "remotion" / "src" / "timings"
    timing = json.loads((story / "out" / "timing.json").read_text(encoding="utf-8"))
    fix_file = timings / f"{name}.fix.json"
    fix = json.loads(fix_file.read_text(encoding="utf-8")) if fix_file.exists() else {}
    parser = budoux.load_default_japanese_parser()
    out = phrases(timing)
    for p in out:
        p["rows"] = rows(p["s"], parser, fix)
    (timings / f"{name}.rows.json").write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8")
    for p in out:
        print(f"{p['a']:6.2f}-{p['b']:6.2f}  " + " / ".join(p["rows"]))


if __name__ == "__main__":
    main()
