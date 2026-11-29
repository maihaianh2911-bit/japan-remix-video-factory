"""Put one finished news video into a checkout of the `renders` branch, as the drawn videos are published.

    python tin-tuc/scripts/publish.py <renders checkout> <name> <issue> "<Japanese title>"

Copies `tin-tuc/stories/<name>/out/{video.mp4,subtitles.srt,cover.jpg}` and `caption.txt` into
`<renders>/tin-<name>/`, writes `credits.txt` (from the video's section of `tin-tuc/credits.md`, plus voice and
music) and `status.json`, and puts the video's line at the top of `<renders>/tin-tuc.md`. Pushing is left to the
caller. The weekly clean-up deletes `tin-<name>/` 14 days after `published_utc` (it has no story under `stories/`).
"""
import json
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NEWS = ROOT / "tin-tuc"

HEAD = """# Video tin tức (「数字で読むニュース」, dựng bằng Remotion)

Tin kinh tế và đời sống Nhật Bản có con số, mới nhất ở trên. Bấm **video**, rồi nút tải về (Download raw file) để lưu
video; **caption** là lời giới thiệu để đăng kèm video.

Video bị xoá khỏi đây sau 14 ngày: hãy tải về sớm.

"""


def seconds(video):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)],
                         capture_output=True, text=True, check=True).stdout
    return float(out)


def credits(name, story):
    text = (NEWS / "credits.md").read_text(encoding="utf-8")
    part = re.split(r"^## ", text, flags=re.M)
    section = next((p for p in part if f"`stories/{name}`" in p.splitlines()[0]), "")
    lines = [f"【{story.get('title', name)}】", "", "画像（ページ）:"]
    for row in section.splitlines():
        cells = [c.strip() for c in row.strip("|").split("|")]
        if len(cells) >= 4 and cells[0].startswith("`") and "http" in cells[3]:
            lines.append(f"- {cells[3]}")
    music = story.get("music", {}).get("title")
    if music:
        lines += ["", f"音楽: {music}"]
    lines += ["音声: VOICEVOX:青山龍星", "", "数字の出典は caption.txt の「出典」行を参照。"]
    return "\n".join(lines) + "\n"


def main():
    renders, name, issue, title = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), sys.argv[4]
    src = NEWS / "stories" / name
    story = json.loads((src / "story.json").read_text(encoding="utf-8"))
    dest = renders / f"tin-{name}"
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    for f in ("video.mp4", "subtitles.srt", "cover.jpg"):
        shutil.copy2(src / "out" / f, dest / f)
    shutil.copy2(src / "caption.txt", dest / "caption.txt")
    (dest / "credits.txt").write_text(credits(name, story), encoding="utf-8")
    commit = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    (dest / "status.json").write_text(json.dumps({
        "stage": "render", "outcome": "ok", "made": "in a chat session (tin-tuc, Remotion), pushed by hand",
        "issue": issue, "commit": commit, "published_utc": now}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    s = seconds(dest / "video.mp4")
    d = f"tin-{name}"
    line = (f"- {now[:10]} · **{title}** ({int(s // 60)}:{int(round(s % 60)):02d}) · phiếu #{issue} — "
            f"[video]({d}/video.mp4) · [caption]({d}/caption.txt) · [phụ đề]({d}/subtitles.srt) · [nguồn]({d}/credits.txt)")
    listing = renders / "tin-tuc.md"
    old = listing.read_text(encoding="utf-8").splitlines() if listing.exists() else []
    items = [l for l in old if l.startswith("- ") and f"({d}/" not in l]
    listing.write_text(HEAD + "\n".join([line] + items) + "\n", encoding="utf-8")
    print(f"{dest}: {s:.1f} s, issue #{issue}")


if __name__ == "__main__":
    main()
