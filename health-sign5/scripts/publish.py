"""Put one finished health video (channel 12) into a checkout of the `renders` branch, as the news videos are published.

    python health-sign5/scripts/publish.py <renders checkout> <name> <issue>

The issue is opened first with `python tools/video_issue.py 12 "<Japanese title>" "<the idea in Vietnamese>"` (its title
starts with `[12. Sức khỏe]`): the script stops when the issue is not one of channel 12. It copies
`health-sign5/stories/<name>/out/{video.mp4,subtitles.srt,cover.jpg}` and `stories/<name>/caption.txt` into
`<renders>/suc-khoe-<name>/`, writes `credits.txt` (the pictures made by AI for the owner, the voice, the music of the
story) and `status.json`, and puts the video's line at the top of `<renders>/suc-khoe.md`. Pushing is left to the caller
(as for tin-tuc: `git -C <renders> add -A && git -C <renders> commit … && git -C <renders> push origin HEAD:renders`).
The weekly clean-up deletes `suc-khoe-<name>/` 14 days after `published_utc` (it has no story under `stories/`).
"""
import json
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HEALTH = ROOT / "health-sign5"
sys.path.insert(0, str(ROOT / "tools"))
import video_issue  # noqa: E402  (the 14 channels and their issue titles)

HEAD = """# Video kênh 12 (Sức khỏe), dựng bằng Remotion

Mới nhất ở trên. Bấm **video**, rồi nút tải về (Download raw file) để lưu video; **caption** là lời giới thiệu để đăng kèm
video (khi đăng, bật nhãn nội dung AI của TikTok và YouTube).

Video bị xoá khỏi đây sau 14 ngày: hãy tải về sớm.

"""


def seconds(video):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)],
                         capture_output=True, text=True, check=True).stdout
    return float(out)


def credits(name, story):
    lines = [f"【{story.get('title', name)}】", "", "画像: AI生成（ChatGPT）のイメージ画像"]
    music = (story.get("music") or {}).get("title") if isinstance(story.get("music"), dict) else None
    if music:
        lines += ["", f"音楽: {music}"]
    lines += ["音声: VOICEVOX:青山龍星"]
    if story.get("sources"):
        lines += ["", "参考:"] + [f"- {s}" for s in story["sources"]]
    return "\n".join(lines) + "\n"


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    renders, name, issue = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3])
    _, issue_title = video_issue.check_issue(video_issue.REMIX, issue, [12])
    src = HEALTH / "stories" / name
    story = json.loads((src / "story.json").read_text(encoding="utf-8"))
    if story.get("trial"):
        sys.exit(f"{name} is a trial (\"trial\": true): only the channel's real videos are published")
    caption = src / "caption.txt"
    if not caption.exists():
        sys.exit(f"write the posting caption first: {caption}")
    if "AI" not in caption.read_text(encoding="utf-8"):
        sys.exit(f"the caption needs its AI note (※一部の画像はAIで生成したイメージです): {caption}")
    dest = renders / f"suc-khoe-{name}"
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True)
    for f in ("video.mp4", "subtitles.srt", "cover.jpg"):
        shutil.copy2(src / "out" / f, dest / f)
    shutil.copy2(caption, dest / "caption.txt")
    (dest / "credits.txt").write_text(credits(name, story), encoding="utf-8")
    commit = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    (dest / "status.json").write_text(json.dumps({
        "stage": "render", "outcome": "ok", "made": "in a chat session (health-sign5, Remotion), pushed by hand",
        "issue": issue, "channel": 12, "commit": commit, "published_utc": now}, ensure_ascii=False, indent=1) + "\n",
        encoding="utf-8")

    s = seconds(dest / "video.mp4")
    d = f"suc-khoe-{name}"
    title = issue_title.split("] ", 1)[-1].split(" — ")[0]
    line = (f"- {now[:10]} · **{title}** ({int(s // 60)}:{int(round(s % 60)):02d}) · phiếu #{issue} — "
            f"[video]({d}/video.mp4) · [caption]({d}/caption.txt) · [phụ đề]({d}/subtitles.srt) · [nguồn]({d}/credits.txt)")
    listing = renders / "suc-khoe.md"
    old = listing.read_text(encoding="utf-8").splitlines() if listing.exists() else []
    items = [l for l in old if l.startswith("- ") and f"({d}/" not in l]
    listing.write_text(HEAD + "\n".join([line] + items) + "\n", encoding="utf-8")
    print(f"{dest}: {s:.1f} s, issue #{issue}, kênh 12. Sức khỏe")


if __name__ == "__main__":
    main()
