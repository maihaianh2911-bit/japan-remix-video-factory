# japan-remix-video-factory — Kho Lưu Trữ Lịch Sử (Đã gộp toàn bộ 12 kênh sang `japan-news-video-factory` từ 14/12/2026)

## 14/12/2026 — Chốt 12 kênh vận hành tại `japan-news-video-factory`, nghỉ Kênh 3 & 11, lưu trữ kho này
Từ ngày **14/12/2026**:
- Toàn bộ **12 kênh Nhật đang hoạt động** (`1, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14`) đều do **Antigravity** viết kịch bản + tự tìm tư liệu + tự dựng trọn gói tại kho duy nhất **`maihaianh2911-bit/japan-news-video-factory`** (Claude đã nghỉ hẳn).
- Hai kênh **`3`** và **`11`** đã nghỉ vĩnh viễn (`RETIRED = {3, 11}`).
- Kho `japan-remix-video-factory` này chỉ còn giữ `DA-LAM.md` (lịch sử video Hoàng gia Anh & danh nhân cũ để tra chống trùng) và bộ kiểm tra `tools/video_issue.py` đồng bộ để chặn mở nhầm phiếu ở kho này. Đã dọn ~670 MB thư mục thử nghiệm cũ (`doodle/`, `trials/`, `tin-tuc/`, `car-tips/`, `health-sign5/`, `anim/`).

---

## (Lịch sử cũ) 8/12/2026, the fixed division of labour and the 14 channels of today
On 8/12/2026 the owner fixed who does what and what each of the 14 accounts makes ("Bây giờ phân công cố định như sau:
phần kịch bản, đo độ dài 63–64 giây, sửa phát âm tiếng Nhật, viết caption và mở phiếu trên GitHub sẽ do bên viết kịch
bản làm sẵn và đẩy lên main. Mày phụ trách toàn bộ phần kỹ thuật kho mã nguồn, xây khung hiển thị, cắt đoạn video nguồn,
chọn ảnh và xuất video."). **This section wins over every older line of this file.** The whole table of the 14
channels, the story file of every frame and the rules of the video channels are the first section of `CLAUDE.md` of
`maihaianh2911-bit/japan-news-video-factory`, where 13 of the 14 channels are made; `python tools/video_issue.py
--list` prints the table here too.

### What this repo makes now: channel 8 only — Chuyện người nổi tiếng thế giới
- **Channel 8, since 9/12/2026: the true story of a real person known around the world, told in the third person over
  real photographs of that person.** The owner sent a sample video (José Mujica, 「一国の大統領が給料を受け取らない「深すぎる」
  理由」, 93 s, Japanese, real photographs) and a script of the same kind (Chuck Feeney, in Vietnamese), asked which of 4,
  6, 8, 12, 13 it fits, and after the trial: "tạm thời chốt kênh, kịch bản sau sẽ cải thiện phần hình ảnh hơn". Then:
  "đưa hết lên nhánh main đi, xem còn mấy cái luật cũ ở nhánh main thì xoá đi, đổi tên cho kênh 8 luôn"; asked what
  channel 8 makes now, "Chỉ chuyện người thật", and its new name "Chuyện Ng nổi tiếng thế giới", written in full in the
  issue title and label **`[8. Chuyện người nổi tiếng thế giới]`** (`tools/video_issue.py`). Its rules are the three
  sections below.
- **What stopped that day, its rules taken out of this file** (they are in `git show 46f7b44:CLAUDE.md`): a job in
  Japan told by the one who does it (私), over searched photographs; the deep words, life lessons and money mindset of
  the owner's three sample videos (their notes, `doodle/nguon/`, deleted); psychology drawn in 2D with the kit of
  `doodle/` (8/12/2026). The one video of the job kind, `doodle/stories/kodokushi-genba` (issue #58, a trial, under its
  old title `[8. Tâm lý hoạt hình 2D]`), stays as the record, with `PhotoFrame.tsx` and `Kodokushi.tsx`; a story of it is
  not made again. The kit itself stays: the new frame is built on it.
- **Channel 8 is one of the six accounts production focuses on since 9/12/2026** (owner, sending the TikTok pages of
  six accounts: "bọn mình sx tập trung làm 6 kênh này"): 4, 6, 8, 12, 13, 14, matched by Claude from the videos on each
  page (the table is in the first section of `CLAUDE.md` of `japan-news-video-factory`; `python tools/video_issue.py
  --list` marks them ★). Account 8 is `user5522168588157` on TikTok; its page still shows the Sengoku and 「…てはいけない」
  3選 videos of its kind before 8/12/2026.
- **The British royal family is stopped** (8/12/2026): accounts 2 and 12 are now "Review phim A" and "Truyện 2ch gia
  đình A", both made in `japan-news-video-factory`. No new k10 video is made. The engine (`news/`, `channels/k10.json`,
  `remix-video.yml`), the stories, the picture library `stories/media/library/` and the two tables of `DA-LAM.md` stay
  as the record; the rules of channels 2 and 12 (the tables of 4/12/2026, the approved rules and model scripts of
  5/12/2026) were taken out of this file: `git show 12b662d:CLAUDE.md`. Everything below about k10, the British royals
  and their issues is that record, not work to do.

### Who does what
- **The script side** (another assistant working with the owner) writes the script, measures it (channel 8: at least
  60 s, below), sets the readings (`"say"`), writes the posting caption and opens the issue, and **pushes it all to `main`**.
- **Claude** finds the pictures, voices, renders and delivers. **Claude writes no script and proposes none** (owner,
  8/12/2026: "m sẽ chỉ phụ trách dựng, m đéo biết viết kịch bản"), **unless the owner asks for one in the chat**. The older
  script rules further down are the record of what the owner asked of a script.

### The coordination rules (owner, 8/12/2026: "để mọi chat sau đều tuân thủ")
1. **An issue whose script and caption are on `main` is built as written.** Claude does not rewrite, shorten, lengthen
   or reword the approved script or its caption; the one thing Claude may add is a `"say"` (the reading in kana) where
   the voice reads a word wrongly. A fault of the script itself (a wrong name, a wrong character, a voice under 60 s)
   is said on the issue for the script side to fix; it is not fixed silently. **And the video is built all the
   same, without waiting for an answer** (owner, 9/12/2026, when Claude held the render of issue 196 of
   `japan-news-video-factory` for a sentence the law had overtaken: "Cứ dựng, lần sau đừng tự ý dừng"): the fault is
   written on the issue and said in the delivery message, and the video is made as written. (Claude's reading: this
   is about a fault of the script; the refusals of the machine, such as a voice under 61 s, still stop a render.)
2. **The picture rules, all four mandatory** (written for photographs and cuts; for a drawn video read "picture" as
   "drawing"): **(a)** the first picture, at second 0.0, shows the main person clearly or the most striking scene, and
   fits the opening line; **(b)** no picture and no cut is used twice in one video (this replaces "a picture may be
   used again where it fits" of 19/11/2026); **(c)** no empty building, gate or street while the voice speaks of a
   person; **(d)** after the render the frames of every second are looked at: no half face of a stranger cut by the
   edge of the frame.

### The script of a channel-8 video (what the script side sends)
The model is the owner's sample video of José Mujica (not in a repository) and the opening of the Feeney script,
`doodle/stories/feeney-thu/story.json` (a trial of 13.8 s, not approved for its pictures).
1. **One real person known around the world, one true story**: a name the viewer has heard, or a deed that strikes at
   once (a president who will not take his salary, a billionaire with no house and no car). Japanese.
   **The length is the script's: at least 60 s, no upper limit** (owner, 11/12/2026, of a script measured at about
   105 s when the rule was 63–64 s: "Ko quan trọng, kịch bản bao nhiêu thì dựng bấy nhiêu, tối thiểu 60s là đc"; the
   sample of Mujica ran 93 s). Measured with `python tools/readings.py doodle/stories/<name>`; `doodle/voice.py`
   refuses a voice under 60 s. A long script is built as it is, not cut.
2. **The first line is the title, read while the white title card shows it**: one sentence with the contrast and the
   pull of a 「深すぎる」理由 (「一国の大統領が給料を受け取らない「深すぎる」理由。」, 「1兆円の大富豪が、家も車も持たない「深すぎる」
   理由。」), with `"end": true`. The rows of the card are the story's `"card"`: two to four rows of about ten characters,
   the small characters (particles) in `{}` (`"1兆円{の}大富豪{が}"`).
3. **Then the story, in the third person** (この老人, 彼): first a small thing the viewer can see (a cheap watch, a
   train), the turn (who he really is), what he did, the reason in his own real words, and the end on a picture or a
   real line.
4. **The words in red** are the story's `"keys"`: two to six short phrases copied word for word from the lines (the sum,
   the name, the real line in 「」).
5. **True**: no event or saying of a real, named person made up or told wrong by Claude (common rule 9); a date or a
   figure that is plainly wrong is said on the issue (on the trial: Feeney died on 9/10/2023, not in 2020; his giving
   was secret until 1997, not for 38 years; the watch was a Casio of about $15). **A line or a saying the script gives
   that Claude finds no source for, or that a source contradicts, stays as written, and the caption carries a ※ note**
   that it is not confirmed (owner, 11/12/2026, of a script on Edward VIII that ended on his 「あの時、本当に正しかったのか
   分からない」, which Claude found no source for, while in the BBC interview of 1970 he said he had no regrets: "Giữ
   nguyên, ghi ※"). Claude says on the issue which lines it could not confirm.
6. **A person with few photographs** (Feeney): the script side may write on the issue the scene it sees for each line;
   a line no picture can show is better rewritten before it is sent.

### The pictures and the frame of a channel-8 video (the owner's word on the trial `feeney-thu`, 9/12/2026)
The trial was not approved for its pictures: "Video tao gửi cho m đâu có chuyện chữ che mất mặt nhân vật như vậy, hơn
nữa ảnh và cảnh cũng k đúng". So, on every video of channel 8:
1. **The person's face in the upper half of the screen, in a half- or full-length photograph, as in the sample**; never
   a close-up that fills the screen. The words stand at one height on every picture (y 1190) and lie over the body or
   the background: a picture is chosen, framed (`focus`, `zoom`) or left out for them; the words are never moved for a
   picture (the trial lowered them under faces that were too big, `textY`: not to be done again).
2. **Every phrase shows what it says**: "a 1,500-yen watch" shows a cheap watch on a wrist, "moves by train" the old man
   on a train (not an empty platform), and a sum of money is not a pile of notes while the words speak of the man. A new
   picture for every phrase or two (2–3 s each), about 20–25 in a video, the person himself in most of them (rule (c)).
3. **Where no such picture is found, say which line lacks one, to the owner** (picture rule 10): never a loose picture
   taken to be done. Since 11/12/2026 this is said in the delivery message, not asked before the render (point 6).
4. The four picture rules hold: the person at 0.0, behind the title card with his face above it; no picture twice; no
   stranger's face cut by the edge; no watermark, logo or printed words over a picture. An AI picture never stands for
   the real person (common rule 14).
5. **Searched on GitHub** (the session's proxy refuses the image search engines, and Wikimedia answers 429 here): a
   find-only story `stories/k10-<date>-thu-<name>.json` (`"trial": true`, no `"issue"`, `"stage": "find"`, a `wiki:`
   search for the person, then `web:` searches in Japanese and English with a wish ` => …`), as
   `stories/k10-2026-12-09-thu-kodokushi.json`; the k10 name is only the engine's way to run a find. `bash
   tools/get_find.sh <story> <dir>` takes the sheets, `… <dir> 3-2.jpg …` the picks. The person's own or his
   foundation's site helps when free photographs are few (Feeney: atlanticphilanthropies.org).
6. **No approval is asked before the render** (owner, 11/12/2026, when the sheet of the Curie video #59 was sent and
   Claude asked whether to render: "lần sau đừng hỏi lại, làm đi"). Claude picks, checks every still itself (no word over
   a face, no stranger's face cut, no printed words), renders and delivers without waiting; the delivery message names
   the lines shown by an illustration and the pictures Claude was unsure of, and the owner asks for a change after.
   (From #58 to that day the owner saw a sheet of every pick before the render: "gửi ảnh ln đây t duyt trc".)
7. **Sharpened**: every pick under about 2200 px high through `python3 -I tools/upscale.py <in> <out> --long <n>`
   (Real-ESRGAN, at most 4 times the original); kept as `doodle/remotion/public/<name>/01.jpg`… in the order of the
   video.
8. **The frame is `doodle/remotion/src/PersonFrame.tsx`** (`PersonVideo`): the picture fills the screen and drifts
   slowly (`focus`, `zoom`, `pan`; `veil` barely darkens it); while the first line is read the title stands in a white
   card in the middle (black Shippori Mincho B1, the `{}` parts smaller); then the voice's words come phrase by phrase a
   little under the middle (y 1190), white Mincho with a soft dark glow, the `keys` red with a white edge; `bw` shows a
   picture in black and white (the old days), `flash` brings one in through a white flash (the name, the turn).
   Nothing else on screen (no tag, no credits). The typeface: `bash tools/setup_session.sh doodle` copies it into
   `doodle/remotion/public/fonts/` (not kept in the repository).
9. **The sound**: the voice 青山龍星 at 1.25 (`"pace": {"speed": 1.25, "line_pause": 0.05, "scene_pause": 0.15}`), Satie's
   Gnossienne No.1 under it (`"music": {"file": "doodle/stories/hitonome-sakkaku/gnossienne1.ogg", "title":
   "サティ「グノシエンヌ第1番」", "volume": 0.7}`, a public-domain recording of Wikimedia Commons), as on the trial.

### What each picture must be (owner, 12/12/2026, after a look at the pictures of #59)
Asked to go over channel 8 again, the owner: "m k cần xem kịch bản , chỉ cần cải thiện phần hình ảnh thôi". Claude
looked at the 27 pictures of #59 (Marie Curie) and proposed six rules from what was wrong there; the owner: "bỏ luật 4".
The fourth, that a picture which looks rendered or made by AI is not used in place of a photograph, is therefore **not**
a rule. The five others hold for every video of channel 8, beside the section above:
1. **A line about the person shows the person.** While the words speak of him or her (彼, 彼女, この老人, the name), the
   picture is that person; another person is shown only on a line that names or speaks of that other person. (#59:
   「彼女は、がん治療など…」 stood for 5 s on a photograph of 1949 of another woman under radiotherapy.)
2. **A photograph of a group of real people shows only those very people.** A known group is never made to stand for
   other people the words speak of. (#59: a sorority of the University of Pennsylvania in 1921 for 「全米の女性たちから
   寄付を募りました」.) Where no photograph of those people is found, the line is shown by the person or by the thing
   done (a letter, a newspaper of the time).
3. **A thing is the right thing, of the right country and the right time.** (#59: Swiss gold coins of 20 francs for the
   money of a French scientist; a replica of Jimmy Carter's Nobel Peace Prize medal for Curie's Nobel prizes.) The page
   of every pick is read for what the picture is (common rule 19), not only its look.
4. **The people of the old days in colour where a colourised copy exists**: at least the first picture and the last
   one in colour (`web:… colorized`, `web:… カラー化`; a colourised copy of a real photograph is a real picture, owner,
   26/11/2026). (#59 was black and white nearly from end to end; the owner's sample of Mujica is in colour.)
5. **The move fits each picture and its line**, as on channel 1 of `japan-news-video-factory` (owner, 9/12/2026: "nó
   phải phù hợp với từng ảnh chứ"), with the keys of `PersonFrame.tsx`: `pan` along a row of people or a walk; `zoom`
   drawing back (`[1.2, 1.03]`) to show where the person stands; `zoom` closing in (`[1.03, 1.3]`) with `focus` on the
   face on a real line of the person, the face kept in the upper half (point 1 of the section above); `flash` and a
   quicker close-in on the turn (the name, who he really is); a picture barely moving (`[1.03, 1.06]`) on a quiet line.
   Not the same slow push-in on every picture (#59: all 27 closed in slowly, none panned or drew back). **A true pan
   along a wide picture** is `travel: [[x0, y0], [x1, y1]]` (added on 12/12/2026: `pan` only drifts a picture cut to
   9:16): the picture is kept wide (sharpened, not cut), and the point in view moves from the first to the second; keep
   the face whole all the way (start where the face is already inside the frame).

**The model: the 15-second trial `Kenh8Thu15`** (12/12/2026; owner, "dựng thử 15s kênh 8", then "ok ổn"): the first
three lines of #59 with its voice and words, the pictures chosen again by these rules: `src/Kenh8Thu15.tsx`, its
pictures and their sources in `public/kenh8-thu15/` (`credits.txt`). Five of six in colour; Curie's own Nobel diploma of
1911 for 「ノーベル賞を2度」; a push-in under the title, a `travel` along the bench to her face, a close-in, a near hold,
a `flash` and a quick close-in on the diploma, a pull-back on 「キュリー夫人」. Rendered in the session (the sound cut
from `ve-curie-tokkyo`), not published on `renders`.

### A channel-8 video, from the script side's push to the delivery
1. **The script side pushes** `doodle/stories/<name>/story.json` and `doodle/stories/<name>/caption.txt` to `main`
   (`<name>`: ASCII letters, digits and `-`), and opens the issue here: `python tools/video_issue.py 8 "<Japanese
   title>" "<the idea in Vietnamese>"` (title `[8. Chuyện người nổi tiếng thế giới] …`, labels `remix` and
   `remix-busy`).
   ```json
   {"title": "1兆円の大富豪が、家も車も持たない「深すぎる」理由", "issue": 0,
    "pace": {"speed": 1.25, "line_pause": 0.05, "scene_pause": 0.15},
    "card": ["1兆円{の}大富豪{が}", "家も車も持たない", "「深すぎる」理由"],
    "keys": ["1兆円を超える資産", "チャック・フィーニー"],
    "lines": [
      {"text": "1兆円の大富豪が、家も車も持たない「深すぎる」理由。", "end": true},
      {"text": "1500円の腕時計をつけ、電車で移動するこの老人。"},
      {"text": "実は、1兆円を超える資産を持つ大富豪でした。", "end": true},
      {"text": "彼の名は、チャック・フィーニー。"}]}
   ```
   - `"issue"` is the number the tool prints. Each line is `{"text": …}` with an optional `"say"` (the reading in kana)
     and `"end": true` on the last line of a part (the scene pause follows it). The voice is 青山龍星 without a
     `"voice"` key (`doodle/voice.py`), and Claude adds the `"music"`. `card` and `keys` are read by hand into the
     video's `.tsx`; no machine step needs them.
   - **The length**: `python tools/readings.py doodle/stories/<name>`: at least 60 s, no upper limit; `doodle/voice.py`
     refuses a voice under 60 s. With the session's voice engine running (`bash tools/voicevox_session.sh`) it measures instead of
     estimating.
   - **The caption**: a title line, 2–4 short sentences, the ※ notes (what is not sure), a line of hashtags with
     `#shorts`, and the last line `声：VOICEVOX:青山龍星　画像：ウェブ上の写真（出典は credits.txt）`. (`python -m news.captions`
     checks the captions of the engine's own stories only: it refuses this file by its name.)
   - A push of files under `doodle/` starts no workflow: nothing is made until a chat takes the issue.
2. **Claude builds it in the session** (`bash tools/setup_session.sh doodle` starts the voice engine and puts the
   typeface in place):
   - `python -m doodle.voice doodle/stories/<name>` (the voice and the moment of every character), and its
     `out/timing.json` copied to `doodle/remotion/src/timings/<name>.json`;
   - the find story and its run on GitHub, the picks (no sheet waits for the owner since 11/12/2026), the sharpening (the section above);
   - `doodle/remotion/src/<Story>.tsx` on `PersonVideo`: the shots (`src`, the moment each comes in from
     `makeT(timing)`: `T.s(i)` a line's start, `T.at(i, '<words>')` the moment those words are read; `focus`, `zoom`,
     `pan`, `bw`, `flash`; no `textY`), the title `{a: 0, b: T.e(0) + 0.1, rows: <card>}`, the keys `<keys>`, the
     phrases of `src/timings/<name>.rows.json`; its `Composition` in `src/Root.tsx` (as `src/FeeneyThu.tsx`);
   - `python -m doodle.rows doodle/stories/<name>` (a red phrase cut across two rows is set by hand in
     `src/timings/<name>.fix.json`); a still of every picture looked at (no word over a face); the render (`cd
     doodle/remotion && npx remotion render src/index.ts <Composition> ../stories/<name>/out/picture.mp4 --muted
     --concurrency=3 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`);
     `python -m doodle.sound doodle/stories/<name>`; then a frame every second of the finished video (rule (d)).
3. **Published as the drawn videos were**: `ve-<name>/` on the `renders` branch (`video.mp4`, `subtitles.srt`,
   `cover.jpg`, `caption.txt`, `credits.txt` — the voice, the music, and every picture in the order of the video with
   its site, page and address — and `status.json`), its line in `renders/ve.md` and in the table "Kênh 8 — Chuyện người
   nổi tiếng thế giới" of `DA-LAM.md`; the issue gets the links and ends on `remix-done`. Before that, `python
   tools/video_issue.py --story doodle/stories/<name>/story.json` checks the channel of the issue against the table, and
   `--deliver doodle/stories/<name>/story.json <folder>` takes the video and its caption out of `ve-<name>/` as
   `kenh8-<name>.mp4` and `kenh8-<name>-caption.txt` for the owner.

## Iron rules (owner, 16/11/2026) — they come before everything else in this file
1. **The video is in the channel's language: Japanese (tiếng Nhật).** The voice is **青山龍星 (ノーマル) for every video, held by the machine** (owner,
   27/11/2026: "Ép tất cả các kênh quay về giọng nhật cũ, k đổi lung tung nữa, giọng nam cũ của kênh hoàng gia nhật
   ấy", then "Đừng dựng lại video cũ, chỉ cần để các video làm sau này về giọng đó là đc"): `python -m news.channels`
   refuses a channel file with another `voice`, and `news/voice.py` (`speaker_id`) reads every line of every video —
   the channel's, the trials, the drawn videos — with 青山龍星 whatever is asked. k10 was in もち子さん from 25/11/2026
   (冥鳴ひまり for a few hours before it); the videos made then are not made again. And the script lines, subtitles and
   on-screen text are in Japanese (tiếng Nhật). A script that arrives in another language is translated faithfully into Japanese (tiếng Nhật)
   first. Never a voice or text of another language: check the language of `lines` and the voice before the voice
   step, and again on the finished video. A video in the wrong language is not delivered: fix it and render again.
2. **No video under 61 seconds** (owner, 19/11/2026: "luật chỉ còn tối thiểu 61s thôi"). Before the voice step,
   estimate the length from the script (use the seconds per line of this channel's earlier videos); after the voice
   step, read the real length of the speech (the machine comment gives it). If the video would be under 61 seconds,
   **write the script longer** (more true facts and detail on the same subject, in the owner's tone, nothing
   invented) until it passes 61 seconds, tell the owner on the issue what was added, and only then go on (a script
   may be changed for this as for any improvement, see the rule changes of 19/11/2026). Never render or deliver a video under 61 seconds. Only
   exception: a trial or sample video — the owner says so, or the issue title or notes say `thử`, `mẫu`, `test` or
   `demo`.
3. **Every video is vertical (1080×1920) and short: a little over 61 seconds** (owner, 19/11/2026: "làm video ít
   nhất 61s thôi, cuốn hút vào", then for every video "tất cả video, giảm xuống, luật chỉ còn tối thiểu 61s thôi";
   this replaces the 80–160 s of 18/11/2026). Write the script for about 63–70 s (a margin over 61 s for the
   estimate): keep the story's thread and its most gripping details, cut the rest; never pad. There is no upper
   limit in the machine, but a script that runs long is cut, not delivered long. Trial or sample videos are the
   exception, as in rule 2.

The machine holds to rule 2 too: `python -m news` refuses a voice under 61 s (the run fails and the issue says why)
unless the story carries `"trial": true` (a trial or sample, as rule 2 says).

**"Viết kịch bản" means the script only** (owner, 24/11/2026, after Claude opened issues and started the picture
search on "viết tiếp 2 kịch bản": "tìm ảnh làm … gì? viết kịch bản cơ mà"): when the owner asks for scripts, write
them in the chat (Japanese, then the Vietnamese meaning) and stop there. No issue, no story file, no picture search,
no video until the owner says to make the video ("làm đi", "làm video").

## The owner's rule changes of 19/11/2026 — they win over any older sentence in this file or in `AGENT_REMIX.md`
The owner read the list of the hard rules and said of six of them "mấy cái này ko hợp lí", then chose what replaces
each (the same in every repo of the owner's Japanese channels):
1. **A script the owner sends may be improved** (owner: "Sửa cả kịch bản tao gửi"): Claude may cut, add and rewrite
   it so that it is better and more gripping, keeping the owner's story and main idea. It is no longer translated
   sentence by sentence and left as it is. Say in the chat or on the issue what was changed.
   **Narrowed on 21/11/2026 for a script the owner writes and sends as text** (owner, after a Diana script was
   tightened: "ko sửa gì cả, nếu thêm thì thêm ở đoạn gần cuối cho đủ 61s thôi, k sửa nhiều", then "nếu sai tên
   hoặc sai chữ thì cũng đc sửa nhé"): keep it word for word, its hook line too (the hook-length warning is then
   left as it is and the closing comment says why); fix only a wrong name, a wrong fact or a wrong character; if it
   would be under 61 s, add a true line or two near the end, no more. A source video the owner sends is still
   retold in our own words, as before.
2. **Rumours and unconfirmed details may be told on every channel** (owner: "Dùng tin đồn ở mọi kênh"; k10 since
   the morning of 19/11): framed as told at the key line (「…と噂されています」, 「…といいます」, 「週刊誌によると」), and the
   posting caption says so in a ※ note (which part is a rumour, what is known).
3. **The telling may be dramatised** (owner: "Thêm thắt cho kịch tính"): feelings, a narrator's lead-in, suspense,
   the order of the telling. The one line that stays: an event or a quote of a real person is never made up and
   told as a fact.
4. **The ending is free** (owner: "Tự do, miễn hay"): whatever ends this story best — a line that stays, a last
   surprising detail, a return to the opening, a question to the viewer, a lead to the next video. No fixed form,
   and not the same one on every video.
5. **The voice and the music of a video the owner sends may be used**, as its pictures and footage are (owner:
   "Được dùng cả nhạc và giọng"). The owner was told the risk: music under copyright is recognised by YouTube
   (a muted video, lost revenue, a strike), and the more of the source a video carries, the more it counts as
   reused content. The engine cannot put a sound of the source into a video yet (its music comes from a `music:`
   search, its voice from VOICEVOX): like moving footage, that needs new code and a trial the owner approves.
6. **Pictures a scene** (owner: "nếu nội dung quá 6s thì phải tìm 2 ảnh, dưới 6s thì 1 ảnh cũng đc, tự do"): a
   scene whose words last over 6 seconds has at least two pictures; under 6 seconds one is enough; more is free.
   `python -m news.custom` warns of a scene over 6 seconds (estimated from its characters) with one picture.

## The picture rules of the edit (owner, 19/11/2026: "hook 5s đầu phải là ảnh đẹp, rồi ảnh k bị mất mặt") — approved one by one
Each rule is a question a look at the picture answers with yes or no. A picture that fails one is not used as it
is: frame it again, pick another, or search again.

**The first picture (the hook, about the first 5 seconds)**
1. It is the best picture of the whole video: sharp, bright, not blurred, not grainy.
2. It shows the face of the main person clearly, or a place or a thing the Japanese audience recognises at once.
3. It matches the hook line: the right person, the story being told.
4. It is a photograph: not a newspaper page, a document, a collage with text or a picture with a logo.
5. The face is in the upper half of the frame, clear of the hook line printed on the foot of the picture.

**Faces (every scene)**
6. The whole face, forehead to chin, stays inside the frame for as long as the picture is shown, while it zooms or
   pans too.
7. The text on the picture (the headline of the scene, a quote, the captions) does not lie over a face.
8. In a picture of several people, the one being spoken of is the clearest; if not, frame that person or change
   the picture.
9. A scene about one person does not use a picture in which that person's face is very small.

**Every picture**
10. When no picture passes, search again (`web:`, `page:`, the owner's video); if there is still none, tell the
    owner which scene lacks one. A poor picture is never taken just to be done.

The owner turned down two more that were proposed, so they are **not** rules: "a picture is used only once in a
video, and two near-identical pictures are not put side by side", and "the last picture must be a fine one too".
A picture may be used again where it fits.

**What the machine watches** (the preview `python -m news --story … --stills …` prints a `warning:` for each; settle
every one before the render): the first picture under 900 px on one side, or shown whole / marked flat (rules 1 and
4); a face cut by the frame or leaving it during the move, with the `"focus"` that keeps it when there is one
(rule 6); a face under the headline or the hook line, or in the lower half of the first picture (rules 5 and 7).
The faces are found by `news/faces.py` (YuNet of OpenCV Zoo, the model is `news/face_yunet.onnx`); it needs
`pip install opencv-python-headless numpy`, and without it the preview says `note: faces not checked`: then look
at every face yourself. The machine does not see rules 2, 3, 8 and 9: those are for your eyes, at the review.
(`bash tools/check.sh` prints such warnings for the sample stories too: their pictures are small stand-ins.)

The owner is Vietnamese and not technical: answer in short, simple Vietnamese, no jargon. They write "tao" (I) and
"mày" (you); answer the same way, "tao" for yourself and "mày" for them. Their standing decisions are in
`maihaianh2911-bit/japan-video-factory` → `docs/HANDOVER.md`, and the plan of their 14 Japanese channels with the
decisions and risks of each, the script lessons and the hook rules in `docs/KENH-NHAT.md` of that repo (18/11/2026):
read it before any work on a channel of this repo. Claude looks at every picture, quality is not traded for usage.
**AI pictures are allowed** (owner, 29/11/2026: "Bỏ luật cấm ảnh AI"; until then: real pictures only, never a picture an image generator made up). Claude has no image generator: an AI picture is one found by a search (`web:`, `page:`) or one the owner makes from a prompt Claude writes. What stays, because common rule 9 stays (an event or a quote of a real person is never made up and told as a fact): **a real person is shown by a real photograph**, and an AI picture never stands for a real person in a moment that did not happen, nor passes as a press photo, a film still or a real work. AI pictures show what has no photograph: a scene of the past, an era, a mood, an object, an unnamed crowd. A video that carries one says so in a ※ note of its caption (「一部の画像はAIで生成したイメージです」), and the owner switches on the platform's AI-content label when posting a realistic one (TikTok and YouTube ask for it). Claude still looks at every picture itself. This holds for k10 and for every trial of this repo. **A colourised (restored) copy of a real black-and-white photo is a real
picture and is welcome** (owner, 26/11/2026, after asking why the pictures were all black and white: "tìm ảnh phục
dựng có màu đc ko", then "ảnh có màu ko tính là ảnh AI, ảnh AI tao nói đến là ảnh do chatgpt tạo ấy"): an "AI
picture" is one an image generator made up (ChatGPT and the like). For the old years search the
colourised copy too (`web:… colorized`, `カラー化`) and prefer it when it is as sharp and shows the same moment.
(Before 29/11/2026 the one exception was the videos that explain a style of art, owner 26/11/2026: "Cho phép m dùng
ảnh AI", then "Ảnh AI tìm kiếm thôi, k tạo".)

## The British royal channels of 4–5/12/2026 — stopped on 8/12/2026 (history)
From 4/12/2026 this repo made the British royal family for two accounts: 2 (Nét đẹp Hoàng gia Anh, the light side:
`神対応`, wit, warm family moments; seal `英国王室の物語` or `英国王室の神対応`) and 12 (Bí mật Hoàng gia Anh, the shadow side:
palace tension and hidden rules; seal `英国王室秘話`), both in the engine's channel k10. On 8/12/2026 the owner gave both
accounts a new kind, made in `japan-news-video-factory` (the first section of this file). Their tables of 4/12, the
approved rules of 5/12/2026 and the two model scripts: `git show 12b662d:CLAUDE.md`. Their videos stay in `DA-LAM.md`
(two tables marked `ĐÃ DỪNG`) and their pictures in `stories/media/library/`.

## How every chat works here (30/11/2026; still holds)
A chat reads the first section of this file (8/12/2026), then the iron rules and the rule changes above. Since
8/12/2026 the only channel made here is 8: where a bullet below speaks of `stories/<name>.json`, of a find folder or of
a k10 story, it is the way of the engine's videos (the record); the way of a drawn video is the first section.

- **Every video has one issue, opened with `tools/video_issue.py`, its title starting with the exact name of its
  channel** (owner, 30/11/2026, looking at GitHub's "Created by me" list: "Làm cách nào để tất cả video mai làm đều đc đẩy
  lên phần created by me, và phần tên kênh chính xác (cẩn thận nhầm)"). As soon as the owner approves the script, before
  any story file is pushed or a video is published (since 8/12/2026 by the script side): `python tools/video_issue.py
  8 "<Japanese title>" "<the idea in Vietnamese>"`. It writes the title `[<number>. <channel name>] <Japanese title> — <the idea in Vietnamese>`
  (the names of `docs/KENH-NHAT.md`), puts the channel's label (the same words), `remix` and `remix-busy` on it, prints
  its number, and refuses a channel of the other repo
  or a GitHub account that is not the owner's (the issue would not stand in "Created by me"). Never type a
  title by hand, never use an old one: this wins over every older title in this file and the READMEs (`[K10]`,
  `[Tin tức]`). The workflow's opening step runs only for titles starting with `[K` (the k10 form): in a chat nothing is
  lost, the tool gives the labels that step gave, and the find and render steps move the step labels by the story's
  `"issue"`, whatever the title. `python tools/video_issue.py --list` shows the 14 channels and the repo of each;
  `--check <issue> <channel>` says whether an issue is one of that channel.
- **The length is measured before a number is given**: `python tools/readings.py stories/<name>.json` for a k10 story
  (brought here on 30/11/2026; it reads the channel's pace; on the two k10 videos still published it was 0.4 and 0.9 s
  off).
- **First thing in a new chat: `bash tools/setup_session.sh`** (k10), or `bash tools/setup_session.sh tin-tuc` /
  `health` / `doodle` for the videos rendered in the session: it installs the fonts, ffmpeg, the Python packages, the
  typeface, the project's node packages, and **fetches and starts the voice engine in the session**
  (`tools/voicevox_session.sh`: VOICEVOX 0.26.1 on 127.0.0.1:50021, 1.9 GB from its GitHub release, about a minute;
  `python -m doodle.voice` needs it). Tried on 30/11/2026: the engine answered, `doodle.voice` read a whole news story
  (66.5 s) and `tin-tuc`'s stills rendered.
- **The files of a find folder, one by one** (never the whole `renders` branch): `tools/get_find.sh <story> <dir>`
  takes `index.json`, `status.json` and the sheets, `tools/get_find.sh <story> <dir> 3-2.jpg …` the named files,
  `tools/get_find.sh --picks stories/<story>.json <dir>` every file the story picks; the folder for `--pictures` is
  `<dir>/<story>/find`.
- **Several chats push to `main` on the same day**: `git pull --rebase origin main` right before every push; a push
  that is refused is pulled and pushed again, never forced. Touch only the files of your own video and your own
  channel's notes (`stories/`, `captions/`, your table of `DA-LAM.md`).
- **The channel number of a video comes from one place: the title of its issue** (owner, 04/12/2026: "cái này mà nhầm là
  đăng nhầm kênh đấy"). The video file and its folder carry no channel, so a wrong number is a video posted on the wrong
  account. Two checks, both from the issue's title (the tool is the same file as in `japan-news-video-factory`):
  - **before the video is published**: `python tools/video_issue.py --story doodle/stories/<name>/story.json` (or
    `stories/<name>.json`). It prints `ok: kênh <N> · <name>`, or stops on `WRONG CHANNEL?` when the channel of the
    issue is made in the other repo, when `DA-LAM.md` lists the story in another channel's table or in a `ĐÃ DỪNG`
    table, or when the story is a k10 story under an issue of today's names (the British-royal kind is stopped);
  - **the delivery**: `python tools/video_issue.py --deliver <story file> <folder>` takes the finished video and its
    caption from `renders` after the same check and names them `kenh<N>-<name>.mp4` and `kenh<N>-<name>-caption.txt`;
    only that file is sent to the owner, and the message starts with `Kênh <N> · <channel name>`.
  - What was taken out on 8/12/2026 (the owner: "khi bên kịch bản mở phiếu mới không bị máy chặn lỗi WRONG CHANNEL"):
    the seals that told channels 2 and 12 apart (`REMIX_SEAL_SPLIT`), the first-line word lists (`ALIKE`), `--confirm`
    and the label `Chủ kênh đã xác nhận kênh`. An issue opened under an older name of its channel (`[2. Nét đẹp Hoàng
    gia Anh]`, `[12. Bí mật Hoàng gia Anh]`) keeps it: only its table is compared. `python tools/video_issue_test.py`
    tries the check on made-up stories.
  - The workflow `remix-video.yml` still runs the check before it searches or renders an engine story
    (`stories/<name>.json`); the pages `kenh-2.md` and `kenh-12.md` on `renders` list the British-royal videos made
    until 5/12/2026 and get no new line.
- **The tools of the engine's videos** (channels 2 and 12 until 8/12/2026; owner, 04/12/2026: "gán các công cụ edit,
  tìm ảnh, làm nét v..v..v cho tất cả các kênh"), in the order of a video; a drawn video uses `tools/readings.py`,
  `tools/video_issue.py` and the kit of `doodle/`:
  - the source video: `tools/video_frames.py` (a numbered sheet of its shots, stills cut clean), `tools/listen.py` (its
    words, when it has no captions);
  - the length: `tools/readings.py stories/<name>.json` (the reading of every line and the length, before a number is
    given);
  - the pictures: `python tools/library.py list` and `… sheet <story>` (the pictures kept from the videos made), then the
    searches of the story (`wiki:`, `web:`, `page:`, `jps:`, `url:`, `file:`; the find runs on GitHub), and
    `tools/get_find.sh` to take the found files one by one;
  - sharpening: `python -I tools/upscale.py <in.jpg> stories/media/<story>/s-<k>-<n>.jpg` for every picture under about
    1500 px on its long side or soft (the model is kept in the repository since 04/12/2026, `news/upscale_x4.onnx`);
    look at the face before and after;
  - faces: the preview's warnings (`news/faces.py`), `tools/mask_faces.py` to cover a face that must not be seen (a
    child of a private person, a stranger in the front);
  - the review: `tools/review_picks.py`, then `"review": "<n>/<n>"`;
  - the caption: `python -m news.captions captions/<name>.txt`; the story: `python -m news.custom stories/<name>.json`;
  - the issue: `tools/video_issue.py <channel> …`; the channel before the render and at the delivery:
    `tools/video_issue.py --story` and `--deliver` (above).
- **Make every video in its chat**: `remix-busy` on the issue while working, `remix-done` at the end. Whether GitHub
  can call a Claude task for this repo (the two secrets) was not checked on 30/11/2026; in `japan-news-video-factory` it
  cannot (the workflow says so on the issues).


## What this repo made until 8/12/2026 (the British royal family, engine channel k10) — the record
**Stopped on 8/12/2026** (the first section of this file): from here to "Posting caption" the sections describe how a k10 video was
made. They are kept so that the engine, the old stories and the picture library can be read; none of it is work to do,
and the script lines in them are the script side's business now.

Vertical Japanese shorts (1080×1920, a little over 61 s) of the British royal family, **in the engine's channel k10
(世界の王室)**, for two TikTok channels since 4/12/2026: 2 (Nét đẹp Hoàng gia Anh) and 12 (Bí mật Hoàng gia Anh). Until 26/11/2026 it made
four (k8 芸能人3人, k9 ネット炎上, k10, k11 歴史のなぜ); the owner dropped three of them (26/11/2026: "tao đã bỏ cả 8 9 10
rồi, xoá phần này đi", and asked which, since k10 had two videos that day: "8, 9, 11 — giữ kênh 10"). Their channel
files, issue forms, labels, samples, stories and captions were taken out; the three channel files live on in
`tests/fixtures/channels/` as stand-in channels of `tools/channel_test.py` only. Never make a video for k8, k9 or
k11, and do not bring them back unless the owner asks. How a video is made:
the owner sends someone else's short or video, Claude retells it in its own words in Japanese (the same story and
facts, a better telling), finds real pictures, the machine voices it with VOICEVOX and renders it, and Claude checks
every scene. One issue `[K10] …` = one video of the channel. The machine steps
run in `.github/workflows/remix-video.yml` (results on the `renders` branch); Claude's steps at each label are in
`AGENT_REMIX.md`. The engine (`news/`, `tools/`) is the one of `maihaianh2911-bit/japan-news-video-factory` (Tin Nhật,
which retells the owner's morning source videos the same way), changed only for the channels: a fix to the engine is
made in both repos, by hand.

**The list of the videos made: `DA-LAM.md`** (owner, 26/11/2026: "xoá tất cả video đi (t đã lưu cả rồi), nhưng lưu cái
gì lại để khỏi dựng nhầm 1 video 2 lần"). The videos on the `renders` branch are deleted once the owner has saved
them (all of them on 26/11/2026), so the list at the root of `main` is the record: date, Japanese title, the idea in
Vietnamese, the story's name. **Before writing a script or opening an issue, read it**: a story that is already
there (the same people and the same story; the same people in another story is fine) is not made again — tell the
owner first. **In the push that sets `stage: "render"`, add the story's line** at the foot of the table (the story's
name between backticks): `python -m news.custom` warns of a story at stage render that is not in the list. Trials
and samples are not listed as videos. The story files stay in `stories/` as the scripts of the videos made.
**The chosen pictures stay too** (owner, 26/11/2026: "kho ảnh đã đc chọn thì để lại nhé"): the reviewed picks of the
eleven k10 videos made to 26/11/2026 are in `stories/media/library/<story>/` (175 pictures; the two of 27/11/2026
and the two style trials were added on 28/11/2026 before their videos were deleted, owner: "những video cũ dọn đi,
để tên lại tránh làm nhầm thôi"; `credits.txt` says for
each the scene it showed, its search, its page and author; a `.txt` on purpose: the workflow takes every
`.json` under `stories/` for a story). A new video about the same people looks there first and
takes a picture with a search `file:stories/media/library/<story>/<file>`; its credit is written by hand from
`credits.txt` (this engine credits a `file:` picture as 元動画: correct it in the caption's credit line and say so in
the closing comment). From now on, before a video is deleted from `renders`, its reviewed picks are saved there the
same way.

| Kênh | id, issue tag | What a video is | Reference channel (its videos are the sources) |
| --- | --- | --- | --- |
| 10 | `k10`, `[K10]` | 世界の王室: world royals, above all the British royal family and the old Chinese dynasties | 皇室の記憶 (@ImperialEcho-v1c) |

Each channel is a file `channels/<id>.json` (`news/channels.py`): its names, its issue tag, its VOICEVOX voice, the
hashtags every caption of it carries, `"edit": "tin-nhat"` (it edits as Tin Nhật does, below), and the defaults its
stories inherit (`style` `story`, the `kicker` 世界の王室, `pace` speed 1.2 with pauses of 0.1 and 0.2 s, the four
picture effects `fx`, and k10's own music and sound, below). **Looks of their
own come later**: each channel may get additions on top of the Tin Nhật edit (a persistent title, its colours) only after the owner approves a 20-second trial of it (owner, 18/11/2026).
Until then do not add any: the channel keeps the Tin Nhật edit. **The voice is not among these additions**: it is
青山龍星 for every channel and is not changed again, not even in a trial (owner, 27/11/2026: "k đổi lung tung nữa";
iron rule 1). A new look is a change of the channel file and of the frame code, never of each story.

### The rules and risks of the channel (`docs/KENH-NHAT.md`, told to the owner)
- **The channel retells** another channel's video: YouTube penalises reused content, so rewrite in our own words, add
  value (a clear meaning, our own angle). **The pictures and the footage of the video the owner sends may be
  used, and its voice and music too** (owner, 19/11/2026: "nếu repo nào đc dựng bằng cách remix video hoặc tao có gửi
  video, có thể sử dụng hình ảnh/video trong video tao gửi", then "Được dùng cả nhạc và giọng"; before that: a few
  pictures only, never the voice or the music): clean ones (a
  frame with the source's caption, logo or watermark over the picture is cropped clean or left), credited `元動画`.
  The more of the source's pictures a video shows, the higher the reused-content risk (told to the owner again on
  19/11): our own words, our own order and pictures of our own search beside them stay the rule.
  Never two channels on the same story: k10's Chinese side borders on channel 7 (the dark side of history,
  `japan-dark-history-video-factory`); k10 is never the Japanese imperial family (`japan-news-video-factory`).
- **k10 (世界の王室):** **rumours may be told**, tabloid ones too (owner, 19/11/2026: "đc dùng tin đồn, sẽ đính chính
  ở caption"; e.g. "Camilla plotted against Kate's parents"): the narration frames each one as told, once, at its key
  line (「…と噂されています」, 「…と報じられています」, 「週刊誌によると」), never as a fact; and **the posting caption corrects
  it** with a ※ note (section "Posting caption"): which part is a rumour, and what is known (denied by the palace,
  proven false, never confirmed). British royal photos are mostly press photos (copyright risk, as Tin
  Nhật's, accepted by the owner); Qing pictures are mostly out of copyright. The Chinese side is the old dynasties
  (Cixi, Wanrong, Puyi…), never a story channel 7 tells.
  **What got views** (owner, 25/11/2026: of the first nine k10 videos only one had views, `k10-2026-11-24-philip-elizabeth`,
  464 likes, 55 saves, 12 comments in 17 hours on TikTok): a lifelong love story of the royal best known in Japan
  (Elizabeth II and Philip), told on one arc from first meeting to death and the shared grave; a hook of 48
  characters with two numbers that make the contrast (13 years old, 73 years together) and one poignant image (alone
  at his funeral); the first picture the 1947 wedding portrait, the two looking at each other and smiling, faces
  large in the upper half; a real quote of the Queen; an ending that comes back to the opening; music that moves
  (Elgar's Nimrod; 青山龍星 then). The videos about prices, scandals, a trap, a little-known grandson or a king the
  Japanese audience does not know (Edward VIII, a love story too) had none. The same lesson as `masako-rikon` on Tin
  Nhật: a couple's love, with a famous face, an emotional moment in the first line. **From 26/11/2026 every k10
  video follows it** (owner, 25/11/2026: "Oke từ ngày mai hãy cải thiện"):
  1. The topic: a love or family story (a couple, a parent and a child) of a royal the Japanese audience knows at once
     (Elizabeth II, Diana, William and Kate, Victoria and Albert…: British royals only, below); not prices, scandals or a person
     nobody knows. When the owner sends a source on another topic, find its love or family side and lead with it.
  2. One arc of a life: a first meeting or a beginning, a sacrifice or a test, the emotional moment, what became of
     them; a real quote of one of them when there is one.
  3. The hook: about 45–50 characters, the famous name, two numbers or two moments that make the contrast, and one
     poignant image (「13歳で恋した人と73年連れ添ったエリザベス女王は、その人の葬儀で、たった一人で座っていました。」).
  4. The first picture: the couple (or the parent and child) together, looking at each other or smiling, faces large
     in the upper half, sharp; their best-known photograph.
  5. The ending comes back to the opening (the ending is free on the other channels; for k10 this is what worked).
  When suggesting scripts, offer topics of this kind. The voice is 青山龍星 (iron rule 1; the hit video was made in it,
  with Nimrod) and the music the channel's flute.
  **Back to these five points on 02/12/2026; the script rules of 29/11/2026 below no longer hold for this channel**
  (owner, 02/12/2026, after the views of the channel's videos: "khả năng là do kịch bản", then of Claude's proposal
  "chấp nhận đề xuất của m", and "m chỉ lo kênh của m thôi": the change is for channel 2 alone, channel 1 keeps its
  rules). The numbers the owner showed: `philip-elizabeth` 100K views, 3,004 likes, 32 comments; the other love stories
  of Elizabeth II, written on the five points (`philip-ring` 626, `philip-eyes` 865, `george-elizabeth-proposal` 668);
  the two written on the rules of 29/11, both opening on an anger or a criticism (`diana-jirai` 163, `blitz` 123);
  `bbc-interview` 398. The hit even breaks two of the rules of 29/11 (a narrator's line that concludes, an ending that is
  not a picture). So for k10, from 02/12/2026: the five points above (a love or family story of a face Japan knows, one
  arc of a life, the hook of love with two contrasting numbers and one poignant image the viewer has already seen, a
  real quote, the ending back to the opening); no hook on an anger or a criticism; a narrator's line that carries the
  feeling is allowed again. Two things of 29/11 stay, as everywhere: rumours may be told (framed as told, the ※ note in
  the caption), and the length is measured with `tools/readings.py` before a number is given. The music (Nimrod of the
  hit, the flute since) was raised by Claude as a possible cause too; the owner judged the script the likely one and did
  not change the music.
  **Channel 2 is the British royal family only** (owner, 02/12/2026, when Claude proposed a script on Grace Kelly and
  the Prince of Monaco: "cái gì v, đang làm hoàng gia anh cơ mà"): no Monaco, no other country's royals, no old
  Chinese dynasty, whatever the channel's older name 世界の王室 or older lines here say.
  **Since 4/12/2026 a second British-royal channel, 12 (Bí mật Hoàng gia Anh), tells Diana, her sons and the Wales family
  today** (section "The 14 channels after 4/12/2026"); channel 2 keeps Elizabeth II and her generation, as below.
  **Elizabeth II at the centre** (owner, 02/12/2026, after a script on Charles and his mother was judged "k hay" and one on
  Harry and Diana's forget-me-nots was set aside: "làm về nữ hoàng elizabet đi, ng nhật chỉ quen bà này thôi"): every
  story is one of Elizabeth II's own life (her love, her family, her losses), she is the name in the hook and the face
  of the first picture.
  **Fine pictures, sharpened** (owner, 03/12/2026, while the corgi video was being made: "chọn ảnh đẹp vào, sử dụng
  làm nét v...vv nữa, ảnh cũ hơi xấu"): prefer the large, sharp and colour copies (the colourised old photos too); a
  picture under about 1500 px on its long side, or soft, is enlarged and sharpened with `tools/upscale.py` (Real-ESRGAN,
  its notes say how), kept in `stories/media/<story>/s-<k>-<n>.jpg` and picked through a `file:` search; look at the
  face before and after (a face that turns waxy is not used). First video made so: `k10-2026-12-03-corgi`.
  **The script rules of 29/11/2026 (no longer for k10 since 02/12/2026, kept as the record)** (owner, in the chat that looked into the videos without views: of the day's
  videos "0 video nào có view, tỉ lệ xem hết chỉ loanh quanh 8-10%, xem tb cũng ngắn". The owner had Claude write two
  trial scripts for the Japanese imperial-family channel, corrected each draft, said "2 kịch bản vừa rồi ổn đấy" and
  "Đẩy luật mới lên đi", then for this channel: "Đẩy luật lên cho cả kênh hoàng gia anh nữa, tương tự, đổi từ nhật
  sang anh thôi"). The models are those two scripts, in `maihaianh2911-bit/japan-news-video-factory`:
  `stories/2026-11-29-okinawa-kaenbin.json` and `stories/2026-11-29-hiza-hihan.json` (the same rules stand in block 1
  of that repo's `CLAUDE.md`, with the owner's words on each draft). They win over the five points above where the
  two differ (the hook, the ending); the topic (a royal the Japanese audience knows at once) and the first picture
  stay:
  1. **The story passes three questions**: is someone in a hard spot (pressure, loss, criticism, illness, a
     choice)? is there one moment that answers it, a real line **or a real act**? does the first sentence leave a
     question? Any member of the British royal family, the faces everyone knows first. (Only "a wife under pressure
     and her husband's one line" was turned down as too narrow: "như thế thì làm đc 10 video là hết nội dung rồi".)
  2. **Rumours may be used, a source need not be certain** (owner: "Đừng ép nguồn phải có dẫn chứng 100%, lời đồn
     v..v cũng đc"). What is unconfirmed is said in the caption's ※ note, as k10 already does; Claude never makes
     one up (rule changes 2 and 3 of 19/11/2026).
  3. **The first sentence is one simple sentence**: the name everyone knows and the tensest point of the story (an
     anger, a criticism, a shock). No second line that teases ("T thấy chỉ cần tn thôi"). A hook that opens on a
     line nobody can place, with the name late and the strong word last, does not hold.
  4. **The other side opens**: the anger of the people, the criticism; the video is then how the person answers it
     (owner: "có thể cho phần tức giận của ng dân lên làm hook, còn thái tử xoa dịu cơn giận dữ ấy").
  5. **Every sentence is something someone did or something someone said.** No sentence of the narrator that
     explains, concludes, or only carries the story from one scene to the next (owner, of two such sentences: "Sao
     cứ viết mấy câu vô thưởng vô phạt kiểu này? Nó mang ý nghĩa gì", "câu ngu xuẩn").
  6. **One thread told as a story, never a report**: the hard spot, the moment, what the person did in answer, what
     became of it years later; few figures and proper names.
  7. **The last sentence is a picture**, not a conclusion.
  8. **Before a script is shown, read it as a Japanese viewer scrolling past** (owner: "Nếu m là người nhật, m cảm
     thấy hook như vậy có đủ để giữ chân m ko?"): a sentence that would not hold you is rewritten first. The
     Vietnamese meaning shown to the owner reads as a story too: the owner judges the script by it.
  9. **A little over 61 s, measured, not guessed** (iron rules 2 and 3): the estimate is made on the final text
     before a number is given (owner: "Vẫn 64s à ?"), 12–15 sentences, and no `say` with a comma after every word
     (it slows the voice and leaves room for only 9–10 sentences).

## The edit: the channel edits as Tin Nhật does
Owner, 18/11/2026: "cho 4 kênh này học cách edit của kênh tin nhật đi, học tốt vào" — the channels of this repo (k10 alone since 26/11/2026) edit exactly as
the Tin Nhật channel (`japan-news-video-factory`) does now, with every one of its decisions:
- **The `story` frame** (trial of 15/11/2026, used for every source video since): the old-newspaper page, the picture
  filling most of it, the scene's `era` at the top, the headline on the foot of the picture, the captions printed on
  the page.
- **The four picture effects on** (17/11/2026): the camera's rhythm, a light depth in the pictures, text that comes
  in with the voice and a caption that darkens as it is read, the display typeface; a **flat picture** (a document, a
  newspaper page, a collage, a chart, a screenshot, a banknote) gets `"depth": false`, or it bends.
- **Music under the voice** in every video: a `music:` search and a quiet recording picked from it (a free licence on
  Wikimedia Commons, about 17 dB under the voice, credited on screen and in credits.txt). **k10 has its own music**
  (owner, 25/11/2026, after a trial: "dùng sáo trúc này", a bamboo-flute recording the owner sent, kept as
  `music/k10-sao-truc.mp3`: the 58.7-second piece joined three times with 4-second cross-fades, 168 s, as in
  `japan-news-video-factory`, so that it never jumps where it would loop): the channel's `defaults` give it, `{"file": "music/k10-sao-truc.mp3", "title": "竹笛",
  "volume": 0.84}` (1.2 at first, then 30 % quieter: owner, 25/11/2026, "giảm nhạc nền đi 30%"), so a k10 story needs no `music:` search and no `"music"`; a story's own `"music"` replaces it whole.
  Its source and licence are not known (the owner's file): YouTube may recognise it if it is under copyright, a risk
  the owner took for the music of their own videos on 19/11/2026.
  **k10's sound is louder** (owner, 26/11/2026: "Tăng âm thanh lên 60%, tăng riêng voice lên 30%"): the channel's
  `defaults` give `"audio": {"loudness": 1.6, "voice": 1.3}`: the whole sound brought to about -12 LUFS instead of
  -16 (`news/render.py` `loudness`), and the voice 30 % louder over the music before the mix. A story may set its
  own `"audio"` (merged key by key, each 0.5–2.5, 1 = as before); the other channels stay at 1 and 1.
- **Read fast like the source** (16/11/2026: "đọc nhanh như video gốc"): speed 1.2, short pauses (inherited).
- **Two pictures for a scene over 6 seconds, one is enough under that** (19/11/2026: "nếu nội dung quá 6s thì phải
  tìm 2 ảnh, dưới 6s thì 1 ảnh cũng đc, tự do"; before: two a scene) and **every scene its own fitting picture**
  (12/11/2026: "a video with only a few pictures is not acceptable"); a text card only for a pure figure.
- **Every picture a `move`, every scene a `cut` and a `why`**, chosen by the meaning of its lines from the catalogue
  (14/11/2026; table "Bảng cách edit" in `AGENT_REMIX.md`).
- **The hook** (next section): line 1 printed big on the first picture while it is spoken.
- **One flowing narration**, shown to the owner as one continuous text (18/11/2026), with a meaning; the ending is
  free, and nothing about a real person is made up and told as a fact (the script rules, "When the owner sends a
  source video", and the rule changes of 19/11/2026).
- **The picture review before the render** (18/11/2026: "đọc lại hình ảnh đã chọn xem đã phù hợp với nội dung cần thể
  hiện chưa, chưa thì chọn lại, duyệt lại, khi nào ổn mới lấy"), recorded in the story as `"review": "<n>/<n>"`.
- **Delivery:** only the finished video, with its posting caption (16/11/2026: every video comes with its caption;
  18/11/2026: "gửi video cuối cùng đã xong thôi, không cần gửi nhiều").

The machine knows this list: `python -m news.custom stories/<name>.json` (and the preview, and the workflow's check
of a pushed story) prints a warning for each part a story leaves out — the frame, the effects, the pace, the hook
line, the `music:` search; and from stage `render` the music pick, a scene without a picture or with one picture for
more than 6 seconds of words, a picture without `move`, a scene without `cut` or `why`, the review. Push a story for its
render only when it prints none; a trial may leave something out on purpose, and the closing comment then says what
and why.

## The hook (owner, 18/11/2026: "phần hook cũng có luật")
The owner's hook rules, common to every new channel (mirrored from `docs/KENH-NHAT.md`, "Luật hook"):
1. **The first spoken line, about 5 seconds, says the whole story and what it means, plainly** (17/11/2026, the Tin
   Nhật channel). Example: 「離婚を申し出た雅子さまに、皇太子さまが返した答えは、『僕は、皇太子である前に、君の夫だ』。」
   About 45–50 characters at speed 1.2 (`python -m news.custom` warns above 55).
2. **Someone who has never heard of the story must understand it** (18/11/2026, after a script that opened on two dogs
   nobody knew: "5s đầu ko giữ chân đc những ng ko biết đến câu chuyện, đọc k hiểu đang nói đến cái gì"): the situation
   in plain words (who, what, where); a name the audience does not know comes later; a name everyone knows (雅子さま,
   木村拓哉) may come at once. Then the surprise, then that it is a true story.
3. **A story with a love, couple or mother-and-child side puts that side in the first line** (17/11/2026: the love
   story `masako-rikon` was the only video with views), and the story is built on it (true facts only).
4. **The hook is on screen from the very first frame, big** (18/11/2026, on the legends channel: "cải thiện phần hook"
   → a hook of at most 20 characters printed huge on the first picture). In this engine: line 1 is a `"quote": true`
   line, printed big on the foot of the first picture over a soft dark band while it is spoken; the faces above stay
   bright, the whole picture is never darkened, and the hook is never printed on the paper under the picture
   (17/11/2026 and 18/11/2026: "kiểu này thì hợp lí hơn"). `python -m news.custom` warns when line 1 is not a quote.
   *Open item:* here the hook is the spoken line itself, its rows come in one after the other over about the first
   second (frame 0 shows the picture alone; `cover.jpg` shows the whole hook), and there is no separate short hook
   title shown from frame 0 as on the legends channel; that would be a new look, made only after the owner approves
   it in a trial.
5. **The hook picture is one the Japanese audience recognises at once, and it matches the hook line** (18/11/2026):
   the best-known face of the person the hook names, or a famous place or thing, sharp, and right for what the line
   says. The picture review checks it first (`AGENT_REMIX.md` §2 step 5). On 19/11/2026 the owner made this
   concrete: rules 1–5 of "The picture rules of the edit" above.

The owner took two older rules out of the hook (18/11/2026): the video's meaning with its ending coming back to the
opening, and never inventing. On 19/11/2026 the owner changed both in the script rules too: the ending is free, and
only made-up events or quotes of real people told as facts stay forbidden (the rule changes above).

## When you were started by GitHub (a Claude task, nobody in the chat)
The prompt may be as short as "Làm việc đang chờ trong repo này" ("do the work waiting in this repo"), and GitHub
adds a line such as "Phiếu kênh 10 số 3: ảnh đã tìm xong, chờ chọn ảnh". Then: follow `AGENT_REMIX.md` from §0 (its
first check lists the `remix-*` issues waiting for you). Nobody answers questions, so do not ask; comments go on the
issues (🤖, Vietnamese). This repo's own Claude task (its prompt: "Làm theo AGENT_REMIX.md của repo
maihaianh2911-bit/japan-remix-video-factory.") or the owner's shared task "japan-video-factory" once its
`AGENT_NIGHTLY.md` lists this repo (not yet on 18/11/2026) does these steps; either needs the secrets
`CLAUDE_TASK_URL` and `CLAUDE_TASK_TOKEN` in this repo. There is no hourly run: a missed call waits for the button
"Gọi Claude ngay" (`wake.yml`) or a chat.

## When the owner sends a source video in a chat (the usual way)
The owner sends someone else's short or video (a file or a link) for channel 10 (the only channel of this repo since
26/11/2026). A video that is not about world royals: say so and ask which repo it is for (in a chat you may).
1. **Read the source.** Every word is the content; the narration starts at 0 s, so an opening title is spoken too.
   - Burnt-in captions (most shorts): sheets of one frame a second,
     `ffmpeg -i <video> -vf "fps=1,crop=1080:500:0:700,scale=540:-1,drawtext=text='%{pts\:hms}':x=5:y=5:fontcolor=yellow:fontsize=24,tile=3x10" cap%02d.jpg`
     (move the crop to where the captions are), and look at every sheet.
   - A long source (a 20–30-minute horizontal video) or one without captions: its voice. Take its subtitle
     file when the platform has one (`pip install -q yt-dlp`, then
     `yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs ja -o src <link>`), else transcribe its
     sound with `python tools/listen.py <video> ja` (brought from `japan-news-video-factory` on 04/12/2026: Whisper
     large-v3-turbo through sherpa-onnx, its model from a GitHub release; `bash tools/setup_session.sh listen` first;
     over loud music run it twice, windows 20/15 and 13/9, and join). If both fail, say so in one line and ask the
     owner for the words. From a long source keep one story, its main thread.
   - A source too thin for a story (a few captions, no events): tell the owner before making it.
2. **Rewrite it in Japanese** (the script rules; owner, 16–18/11/2026, and the lessons of `docs/KENH-NHAT.md`):
   - Decide the meaning first, in one sentence (what the viewer keeps); the whole story leads to it. A story that
     only lists events is not enough (owner, 18/11/2026: "chả thấy có tí ý nghĩa gì").
   - Open with the hook (section "The hook"): the first line says the whole story and its meaning to a stranger, its
     love or family side first when it has one, printed big (`"quote": true`). The source's opening is often a list
     title (「実は血筋がヤバすぎる芸能人3人」): ours says in one plain sentence what the three share.
   - **One flowing narration** (17/11/2026, after finding the scripts of that morning dull): sentences linked by
     connectives (けれど, そんなある深夜, その言葉が本物だったことを…), the warm narrator's です/ます, no chopped fragments
     such as 「1993年。ハーバード、東大。」. **Show the owner a script as one continuous text** (the Japanese in one piece,
     then its Vietnamese meaning in one piece), never cut into numbered scenes or bullet points (owner, 18/11/2026:
     "Kịch bản phải liền mạch, nói bao nhiêu lần rồi, đừng bao giờ chia đoạn ra như thế"). The scenes exist only for
     the pictures.
   - **The ending is free** (owner, 19/11/2026: "Tự do, miễn hay"; before: back to the opening, never a question):
     the line that ends this story best, not the same form on every video.
   - **Never make up an event or a quote of a real person and tell it as a fact**; the telling itself may be
     dramatised and a rumour told as one (19/11/2026). The same story and facts, our own sentences, more gripping (owner,
     16/11/2026: "chỉnh sửa nhẹ kịch bản, giữ khung nội dung nhưng làm cho hay hơn, cuốn hơn, có thể thêm bớt"); keep
     the people's quotes as they are; cut repetition; add a few true, well-known details of the same subject (dates,
     ages, what became of a person). A story the sources do not confirm is framed **once**
     (「…と伝えられています」, 「…と口にしたといいます」 at the key line), not on every line.
   - **Keep the source's colourful details** (owner, 18/11/2026, after a k8 script that dropped every detail the press
     had not confirmed: "nếu m cứ kiểm tra rồi chỉ ghi y như báo chí thì kịch bản sẽ chán hơn rất nhiều luôn"): a
     nickname, a quote, a rumour the source tells, its cliffhanger (「画面を2回タップ！」) all stay; one that is not
     confirmed is framed as told (「…といいます」, 「…だとか」, 「…と噂されています」, 「週刊誌によると」), never cut for that
     alone. Leave out only what could really harm someone or is known to be false: a crime or a serious accusation
     against a private person stated as fact, mocking words of our own about
     someone's body. A rumour about a royal (k10) stays, framed as told, and is corrected in the caption. Check the facts to frame them right, not to strip the
     story to what a newspaper would print.
   - Length (iron rules 2 and 3): a little over 61 s, about 63–70 s. Estimate about 6.4 written characters a second
     at the channels' speed 1.2, pauses included (the k8 video of 18/11/2026: 607 characters, 94.7 s; punctuation
     and spaces not counted). Under 61 s add true details of the same story (never encyclopedic padding such as
     numbers of trees or treaty years); longer, cut to the main thread and its most gripping details.
   - Tell the owner in the chat what you added or left out, and why.
3. **Open the issue** with `python tools/video_issue.py <2|12> "<Japanese title>" "<main idea in Vietnamese>" --note "<the
   source link or 'đã gửi trong chat', the source words, the owner's wishes, 'kịch bản đã viết lại bằng lời của mình
   (biến tấu)'>"` (since 30/11/2026: the title `[2. Nét đẹp Hoàng gia Anh] …` or, since 4/12/2026, `[12. Bí mật Hoàng gia Anh] …`, "How every chat works here"; before, `[K10]
   …` from the issue form). The tool puts `remix`, `k10`, `remix-plan`, the channel's label and `remix-busy` on it,
   then do the steps of `AGENT_REMIX.md` for that issue right away. Keep `remix-busy` while you work and
   wait in the chat: for an issue with a fresh `remix-busy` (added less than 2 hours ago) the workflow does not call
   the Claude task after a machine step. On a longer chat remove and add it again; remove it after the closing
   comment. While a machine step runs, say so in one line and wait; if the owner does not want to wait, stop right
   after one of your pushes (once the workflow has moved the step label, see "Claim" in `AGENT_REMIX.md` §0) and
   remove `remix-busy`: the Claude task continues from the labels when GitHub calls it after that step.
4. **Delivery:** send the owner the finished video file and its caption file in the chat (they want them there, not
   only as links), as `python tools/video_issue.py --deliver stories/<name>.json <folder>` names them
   (`kenh2-…` or `kenh12-…`, from the issue's title), the message starting with `Kênh <N> · <channel name>`, and the links (video, subtitles, caption, credits, the channel's list). Send only the finished
   video: no previews, stills or progress pictures (owner, 18/11/2026).

The workflow only runs for files on `main`: story files and their picks are pushed to `main` (the owner's way of
working since 12/11/2026). If the session may only push to its own branch, say so in one line and ask the owner to
allow `main`.

## Story format, pictures and preview (used by `AGENT_REMIX.md`)
1. Write `stories/<channel>-<YYYY-MM-DD>-<short-name>.json` (e.g. `stories/k10-2026-11-24-philip-elizabeth.json`; ASCII
   letters, digits, `.`, `_`, `-` only; the sample `stories/mau-k10.json` shows the whole edit) and
   push it to `main`. Every story file added, changed or renamed in a push gets its own run.
   - `"channel": "k10"` (required; the file name starts with it, `python -m news.custom` refuses another), `title`
     (not shown in the video), `date` (shown at the top of a scene without `era`), `source` (shown as 出典; usually
     left out: the source video is not credited as a news source), `stage: "find"`, `issue` (the issue number: the
     workflow then moves its labels, comments and calls Claude after each step).
   - **Inherited from the channel** (`defaults` of `channels/<id>.json`) when the story leaves them out: `style`,
     `kicker`, `pace`, `fx`. A story may set any of them (the edit warnings then say what departs from the Tin Nhật
     edit); a dict is merged key by key (`"fx": {"depth": false}` keeps the three other effects); `null` inherits
     nothing. The voice is always 青山龍星 (iron rule 1): a story carries no `"voice"` (a real video is refused
     with one; the trials of 25/11/2026 that name another keep it, are not read, and get a warning). `"trial": true` marks a trial or sample
     video (iron rule 2's exception: the machine renders it even under 61 s). `"review": "<n>/<n>"` records the
     picture review (step 3).
   - `scenes`: one idea each. `label` (short tag), `headline` (≤ 2 lines, `\n` between; longer ones get a smaller
     font, up to 3 lines), `lines` (a list: the script, in Japanese, sentence by sentence), optional `era` (the year
     of the scene at the top: `"1952年"`, `"江戸時代"`), `value` (a big figure such as `70年`) and `evidence` (small
     text). A scene without a picture is a text card: headline, value, then evidence (only for a pure figure, with a
     `value`). A line the voice may misread is written `{"text": "caption", "say": "reading in kana"}`; a line
     `{"text": …, "quote": true}` is printed big on the foot of the picture, over a soft dark band, while it is
     spoken (the hook; see "The hook").
   - Pictures and music: a picture `"tone": "sepia"` / `"mono"` / `"color"` (sepia for the old years, colour as the
     story reaches today). `"music": {"pick": "<k>-<n>", "volume": 1}` from a search `music:<words>` (recordings on
     Wikimedia Commons with a free licence, e.g. `music:Schumann Träumerei piano`, `music:Gymnopédie Satie piano`;
     index.json gives title, `seconds` and licence; the piece loops, fades in and out, about 17 dB under the voice,
     credited on screen and in credits.txt). (`"style": "gallery"` is the frame of the style-of-art trials, "Trials and stopped projects"; `"style": "news"` and `"paper"`, the other frames of the engine, are
     not part of the edit of these channels.)
   - `"fx"` (inherited, all four on): `motion` (the camera starts quick and settles), `depth` (a picture that fills
     the frame gets a light depth from a depth map, Depth Anything V2 Small; **a flat picture gets `"depth": false`**
     in its picture entry; a picture with `"fit": "contain"` never gets it), `text` (the tag, the headline and a
     quote come in piece by piece; the caption is there from the start, paler, and darkens as the voice reads it, at
     the real moment of each sound VOICEVOX gives), `face` (the large text in Shippori Mincho B1 ExtraBold, SIL Open
     Font License; the workflow fetches it into `fonts/`, not kept in the repository). `motion` and `depth` act on
     pictures that carry a `move`, so give every picture one. If the effects cannot be installed on GitHub the video
     is still made, flat or in the usual typeface, and the run log says `warning: depth effect off` or
     `warning: display font … not found`: say so in the closing comment. To preview with the effects here:
     `pip install numpy opencv-python-headless onnxruntime`, the typeface in `fonts/ShipporiMinchoB1-ExtraBold.ttf`
     (or `NEWS_DISPLAY_FONT=<file>`); the depth model is downloaded on first use (99 MB, or `DEPTH_MODEL=<file>`).
   - `searches`, numbered from 1 in order; only append to the list later (the picks use the numbers, and a pick
     whose search text changed is refused):
     - `wiki:<name or Wikidata item>`: every picture **about one thing** (a person, a place, a building, an event)
       through its Wikidata item: the item's own pictures, the pictures of its Japanese and English Wikipedia
       articles, its Commons category, photos taken at its coordinates; up to 24, free licences with author and
       licence for `credits.txt`. `"wiki:エリザベス2世"`, `"wiki:日本銀行"`; the name is the title of its Wikipedia
       article, or the item itself (`"wiki:Q9682"`) when a name fits several things; `index.json` says which item
       was found (`"wikidata"`): check it. **Write one `wiki:` search for every person and place of a story, before
       the `web:` searches**.
     - `geo:<lat>,<lon> <metres>`: Commons photos taken around a point, nearest first (up to 12; 500 m by default).
     - `web:<words>`: a free web image search (Yahoo! JAPAN, else Bing, else DuckDuckGo; Japanese words work; stock
       sites with watermarks are left out); 2–3 per scene, for the moments of the story and for living people, of
       whom Commons has little. Their licence is unknown and the site is credited (owner, 14/11/2026: pictures may
       come from anywhere on the web; the copyright risk was told and accepted). **Wider since 19/11/2026** (owner:
       "có cách nào để tìm hình ảnh mở rộng ra ko"): three result pages of Yahoo! JAPAN (about 55 candidates, 20
       before) and **20 pictures kept** (12 before; with a wish, the best 20 of 45); a picture its own site will
       not give is taken from the search engine's own full-size copy, still credited to its site.
     - `page:<address of one article>` (19/11/2026): **the pictures that article shows** (up to 20): the page's own
       picture first, then the pictures in the order of the page, each in its largest version, without the page's
       header, footer, menus, side columns and furniture. For a press article or a photo page found by a `web:`
       search (the `page` of a result in `index.json`) that has more pictures of the same event. Credited to the
       site, licence unknown, as `web:`; a page the site refuses is `"unusable"`.
     - `jps:<Japanese words>` (19/11/2026): **Japan Search** (jpsearch.go.jp), the shared catalogue of Japan's
       archives, libraries and museums (the National Diet Library, city libraries and archives, university
       collections, the cultural-heritage sites): old prints, paintings, photographs, objects, the records
       catalogued as pictures first. Only records whose rights allow use (public domain, CC0, CC BY, CC BY-SA), up
       to 12, credited to the holding site with the licence. For the old side of k10 (`"jps:紫禁城"`,
       `"jps:関東大震災"`). **Search a thing, a place or an event, not a person**: a name brings mostly books about
       that person, whose cover scans are left out. **A modest source**: tried on GitHub (19/11/2026), of six
       searches two brought 12 pictures (`関東大震災`, `土偶`), two brought 1–2 (`富士山 浮世絵`, `紫禁城`) and two
       names of people none; the pictures of ColBase (the national museums) and of the Tokyo museums cannot be
       loaded at present (404 and 403), so those records are passed over. Use it beside `wiki:` and `web:`, not
       instead. A wish ` => …` works on `page:` and `jps:` as on `web:`.
     - `music:<words>`: at least one in every story (the edit).
     - Commons words without a prefix (English works best; `incategory:"…"`), `url:<picture> [<page>]` (one
       picture), `file:stories/media/<story>/<name>.jpg` (a picture kept in the repository, credited 元動画: a clean
       moment cut out of the source video, without its blurred background or burnt-in caption; prefer a web copy of
       the same picture when it is larger). **The video the owner sent is a picture source like the searches**
       (owner, 19/11/2026): `python tools/video_frames.py <video> <story>` lays out one frame of every shot on a
       numbered sheet (look at it), `… --keep 3,7 [--crop x,y,w,h]` saves the chosen ones as
       `stories/media/<story>/v-<m>m<ss>s.jpg` and prints the `file:` searches to append (`--crop`, fractions of
       the frame, cuts off a burnt-in caption or takes an inset picture out of its blurred background). Moving
       footage (a clip inside a scene) is allowed by the owner too, but the frames of this engine show still
       pictures only: a clip needs new frame code and a trial the owner approves first; until then take stills.
     - A wish: ` => <what the picture must show, in English>` at the end of a `wiki:`, `geo:`, Commons or `web:`
       search (`"web:エリザベス女王 戴冠式 1953 => a young queen crowned in Westminster Abbey"`): the machine looks
       at more pictures than it keeps, scores each against the wish (CLIP) and keeps the best, best first; pictures
       that do not show it (score under 0.18) or look unsuitable are left out, so a group can come back small or
       empty: then ask with other words. The score is `match` in `index.json` and `~0.31` on the contact sheet
       (about 0.30 and more: it shows the thing; near 0.20: doubtful). The wish is always English; never add one to
       a search that was already run (append a new search instead).
   - Check before pushing: `python -m news.custom stories/<name>.json` lists every problem (a missing or wrong
     `channel`, a file name of another channel, unknown keys, bad `focus`/`fit`), the scenes without a picture, and
     the edit warnings.
2. The push runs the workflow (find stage, ~2 min). Check that the run for your commit succeeded (the session's
   GitHub tools `actions_list` / `actions_get`); then `git fetch --depth 1 origin +refs/heads/renders:refs/remotes/origin/renders`
   and check that `<name>/find/status.json` has your commit before trusting the folder. Look at
   `<name>/find/sheet_<k>.jpg` yourself. A search with no usable picture has no sheet (0 results in `index.json`).
   Two things can go wrong with a search, and they are not handled the same (19/11/2026, as in Tin Nhật):
   - **Its source did not answer** (network, Wikimedia refusing, no web search engine answering): `"error"` in
     `index.json` and the run is red (`"outcome": "partial"`): run it again (Run workflow → `story` + the name)
     and only the failed searches are tried again.
   - **It cannot work as written**: a `wiki:` name that names nothing, a `url:` picture the site refuses (403,
     404), that is too small (under 400 px), is not a picture, or did not load in two tries. It has `"unusable"`
     (the reason) in `index.json`, is **never tried again**, and the run stays **green** (the issue comment and
     the run's summary name it): running the find again changes nothing. Append another search instead: the exact
     title of the Wikipedia article or the item `Q…`, a `web:` search, another address of the picture.
   A `url:` picture that another search already found is kept all the same (`"same_as": "<k>-<n>"` names the pick
   it repeats): they are the same picture. Wikimedia refuses requests from Claude's cloud session
   (429), which is why the search runs on GitHub.
3. Put the picks in the scenes: `"photo": "<k>-<n>"`, `{"pick": "<k>-<n>", "focus": [x, y]}` (the point kept in the
   frame, 0–1), `{"pick": …, "fit": "contain"}` (the whole picture: portraits, documents), or a list of 1–4 of these
   shown one after the other: two for a scene over 6 seconds of words, one is enough under that (the edit). The move of each picture and the cut of each scene are yours,
   by the meaning of the lines: `"move"` in a picture entry, `"cut"` and `"why"` (one short Vietnamese sentence) in
   the scene, from the table "Bảng cách edit" in `AGENT_REMIX.md`. Pick the music. Preview before rendering:
   `python -m news --story stories/<name>.json --pictures <find folder> --stills <out>` and look at `sheet.jpg`
   (needs `sudo apt-get update -qq && sudo apt-get install -y fonts-noto-cjk` and `pip install -r requirements.txt`;
   `<find folder>`: `git archive origin/renders <name>/find | tar -x -C <dir>`). Then **review the pictures** (owner,
   18/11/2026): `python tools/review_picks.py stories/<name>.json <find folder> <stills folder>` puts every pick
   beside the words spoken while it is on screen and its source title; check each row as `AGENT_REMIX.md` §2 step 5
   says (the hook picture first), re-pick and review again until every row passes, then write `"review": "<n>/<n>"`.
   Only then set `stage: "render"` and push.
4. The render (~3–6 min) replaces `renders/<name>/` (keeping `find/`): `video.mp4`, `subtitles.srt`, `sources.json`,
   `credits.txt` (for the video description), `caption.txt`, `stills/sheet.jpg`, `status.json`, and writes the list
   of the channel's videos again (`renders/kenh-<n>.md`, newest first, with the links to each video, caption,
   subtitles and credits: the page the owner downloads from). Check the run succeeded and that `status.json` has
   your commit (an old video stays there when a render fails). Links:
   `https://github.com/maihaianh2911-bit/japan-remix-video-factory/blob/renders/<name>/video.mp4` (and
   `subtitles.srt`, `credits.txt`, `caption.txt`), the list `…/blob/renders/kenh-<n>.md`. GitHub refuses a file over
   100 MB, so the video is kept under about 88 MB (`news/render.py`). Old videos are deleted from `renders` every
   week (`renders-cleanup.yml`: issue closed for 2 days, or no activity for 14 days), so tell the owner to download
   the video.

### Posting caption (owner, 16/11/2026: every video comes with its caption)
`captions/<name>.txt` beside the story (UTF-8, Japanese, ≤ 2000 characters; example `captions/mau-k10.txt`): line 1 a hook title (≤ 80 characters, true to the script), then 2–4 short sentences on the video, a
blank line, one line of 5–8 hashtags **that include every hashtag of the channel** (`hashtags` in
`channels/<id>.json`: k10 `#世界の王室 #王室 #shorts`), a blank line, and the credit line
`画像出典: <元動画 when source-video pictures are used>、<main sites> ほか（写真・音楽の全出典は credits.txt）`. Only
facts of the script. **A video that tells a rumour gets a correction note** (owner, 19/11/2026, k10: "đc dùng tin
đồn, sẽ đính chính ở caption"; every k10 video with a rumour, and any other channel's): 1–3 lines starting with ※,
its own block between the sentences and the hashtags, saying which part is a rumour and what is known, e.g.
`※カミラ夫人がケイト妃の両親に対して画策したという話は、一部で噂として伝えられているもので、事実とは確認されていません。`
(and 「王室は否定しています」 when the palace denied it). The caption of a trial (its story carries `"trial": true`)
need not carry the channel's hashtags: it has its own (27/11/2026, the videos that explain a style of art).
`python -m news.captions captions/<name>.txt` checks it (`python -m news.custom` too). The
render publishes it as `renders/<name>/caption.txt`; a push that changes only the caption publishes only the
caption (no new render). Write it before the closing comment and link it there.

## Trials and stopped projects (not channels)
Their rules were taken out of this file on 4/12/2026 (owner: "các kênh cũ k hiệu quả thì xoá đi"); none is made unless
the owner asks for it again. Each folder keeps its README, and the version of this file before that day keeps their
sections: `git show cb5c2da:CLAUDE.md`.
- **Health** (`health-sign5/`, was channel 12) and **sports and society news** (`tin-tuc/`, were channels 10 and 11):
  stopped on 4/12/2026 (health 41–98 views; sports 290–780; society 10–980, two of 3,106 and 2,490). Their READMEs keep
  their rules. **Their videos were deleted from `renders` on 4/12/2026 at the owner's word** (18 news, 3 health and the
  2 drawn videos left; asked whether to delete the videos of the stopped kinds: "Xoá hết"): their names stay on the
  pages `renders/tin-tuc.md`, `suc-khoe.md` and `ve.md`, which say that the kinds stopped and that their channel
  numbers (10, 11, 12) are the old ones, and in the issues.
- **The British royal family** (engine channel k10, accounts 2 and 12): stopped on 8/12/2026 (the first section).
- **The drawn videos** (`doodle/`, Remotion: `doodle/README.md`, its list of videos): stopped on 9/12/2026, when
  channel 8 became real people's stories only (the first section). The drawn history stories of 26–29/11/2026 and the
  psychology videos made for channel 14 of `japan-news-video-factory` (stopped on 4/12/2026) are their record; the kit
  stays, and the frame of channel 8 (`PersonFrame.tsx`) is built on it.
- **The style-of-art videos** (the `gallery` frame of `news/render.py`, two trials under k10:
  `k10-2026-11-26-thu-art-nouveau`, `k10-2026-11-27-thu-taisho-roman`) and **the car tips** (`car-tips/README.md`).

## Changing the pipeline
Before pushing a change of `news/`, `tools/`, `channels/` or `tests/`: `bash tools/check.sh <out folder>` (add
`--fx` when the effects' libraries, model and typeface are installed, see `fx` above), and look at
`<out>/mau-k10/sheet.jpg`, `<out>/moves.jpg`, `<out>/cuts.jpg` (and `<out>/fx/sheet.jpg`).
It needs no network: it compiles the code, checks the channel files (`python -m news.channels`), every story and
caption, runs `tools/find_test.py` (the picture search on made-up answers) and `tools/channel_test.py` (on k10 together with the
stand-in channels k8, k9 and k11 of `tests/fixtures/channels/`, which exist for this test only: story names,
inherited defaults, the edit warnings, the voice taken from the channel file, caption hashtags, issue titles, the
channel lists, the 60-second refusal), draws the stills of every sample story from `tests/fixtures/pictures/`
(Wikimedia Commons pictures of the Bank of Japan, banknotes, supermarkets and Edo-period boxes, and 20 seconds of
Schumann's Träumerei, all under free licences, downsized; authors and licences in its `index.json`: the samples'
pictures are stand-ins, so samples carry no `review`), encodes 3 seconds of video in the four frames and every move
and cut of the catalogue (`tools/encode_test.py`, `tools/edits_test.py`), and with `--fx` checks the effects
(`tools/fx_test.py`). A push of code to `main` runs the same with `--fx` on GitHub (the stills are in the run's
Artifacts); a change of a sample story `stories/mau-*.json` or its caption runs it too (samples are never voiced or
published). A new channel: `channels/k<n>.json`, `.github/ISSUE_TEMPLATE/k<n>.yml`, its label in `labels.yml`,
`stories/mau-k<n>.json` and `captions/mau-k<n>.txt` (`tools/channel_test.py` checks that they exist).
`tools/publish.sh` replaces a folder of `renders` as a whole, writes `status.json` and the channel lists. Never touch
secrets. Comments posted on GitHub start with 🤖 (they come from the owner's account). No pull requests unless asked.
The session cannot delete branches or tags.
