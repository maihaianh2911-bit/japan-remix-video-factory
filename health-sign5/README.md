# health-sign5 — video dọc 「〜のサイン5選」 (Remotion)

**DỪNG từ 4/12/2026** (chủ kênh gom 14 kênh về 4 nội dung; 3 video sức khỏe được 41–98 view): kênh 12 nay là Hoàng
gia Anh 2. Không dựng video sức khỏe nữa trừ khi chủ kênh bảo; file này giữ làm hồ sơ.

Khuôn video TikTok cho kênh sức khỏe tiếng Nhật: ảnh thật phủ kín màn hình + chữ, huy hiệu, hộp giải thích dựng bằng code.
Bản đang có: 20 giây đầu của 「睡眠不足のサイン5選」 (hook → tiêu đề → サイン1 → サイン2), 1080×1920, 30 fps, H.264 CRF 18.

Từ 30/11/2026 đây là **kênh 12 (Sức khỏe)**: mỗi video một issue `[12. Sức khỏe] …` (mở bằng `tools/video_issue.py`), dựng
trong chat (không qua workflow dựng video), đăng lên nhánh `renders` bằng `scripts/publish.py` (bước 5 dưới đây).

## Luật kênh sức khỏe (chủ kênh chốt 30/11/2026) — thắng mọi dòng cũ bên dưới

Chủ kênh, 30/11/2026: kênh làm **dạng dấu hiệu** (「〜のサイン…選」); thấy hình của bản thử 20 giây *"chưa ổn"* (người mẫu trẻ,
có người không phải người Nhật, ảnh không khớp dấu hiệu, cảnh nào cũng tối); gửi một tấm minh họa y khoa do AI tạo và hỏi
*"dùng ảnh Ai tạo kiểu này đc ko"*; nghe hướng Claude đề xuất (dưới đây) rồi chốt: *"hợp lí rồi, chốt kênh sức khoẻ, t sẽ gửi
kịch bản mẫu, m cho t biết cần những ảnh nào, t gửi cho m rồi m edit, chốt"*. Kênh làm ở chat riêng của nó.

**Cách làm một video**
1. Chủ kênh gửi kịch bản.
2. Claude trả lời trong chat, một lần:
   - kịch bản tiếng Nhật liền một mạch, rồi nghĩa tiếng Việt liền một mạch (kịch bản bằng tiếng khác thì dịch sang tiếng Nhật);
   - **từng ý sức khỏe kiểm theo nguồn chính thức của Nhật** (厚生労働省 và e-ヘルスネット, các hội y khoa): ý nào sai hoặc có thể
     làm hại người xem thì sửa hoặc bỏ, và nói rõ đã đổi gì. Kết video là lời khuyên đi khám, không bao giờ là chẩn đoán hay
     cách chữa;
   - độ dài 61–65 giây, đo bằng `tools/readings.py` của `japan-news-video-factory` trước khi nói con số;
   - **danh sách ảnh đánh số**, mỗi ảnh một lời nhắc tiếng Anh để chủ kênh dán vào ChatGPT, kèm câu kịch bản mà ảnh đó đi cùng.
3. Chủ kênh tạo ảnh và gửi lại trong chat. Claude xem từng ảnh (đúng luật ảnh dưới đây); ảnh nào hỏng thì nói số ảnh, lỗi gì,
   và đưa lời nhắc sửa.
4. Ngay khi chủ kênh duyệt kịch bản, Claude mở issue của video (chủ kênh, 30/11/2026: "tất cả video mai làm đều đc đẩy lên
   phần created by me, và phần tên kênh chính xác (cẩn thận nhầm)"), từ thư mục gốc của repo:
   `python3 tools/video_issue.py 12 "<tiêu đề Nhật>" "<ý chính tiếng Việt>"` → issue `[12. Sức khỏe] …`, nhãn `12. Sức khỏe` và
   `remix-busy`; không bao giờ gõ tiêu đề bằng tay.
5. Claude dựng video (giọng 青山龍星, như mọi kênh), viết caption vào `stories/<tên>/caption.txt` (có dòng ※ ảnh AI), đăng lên
   nhánh `renders` rồi gửi video đã xong và comment link trên issue, bỏ `remix-busy`:
   ```bash
   git fetch --depth 1 origin +refs/heads/renders:refs/remotes/origin/renders
   git worktree add --detach /tmp/rw origin/renders
   python3 health-sign5/scripts/publish.py /tmp/rw <tên> <số issue>     # → renders/suc-khoe-<tên>/, dòng trong suc-khoe.md
   cd /tmp/rw && git add -A && git commit -m "sức khỏe: đăng suc-khoe-<tên>" && git push origin HEAD:renders
   ```
   `publish.py` dừng lại nếu issue không phải của kênh 12, nếu video là bản thử, hoặc caption thiếu dòng ảnh AI.

**Luật ảnh** (ảnh AI được phép từ 29/11/2026, luật chung số 14)
1. **Không chữ trong ảnh**: chữ trên màn hình do code viết; ảnh AI hay viết sai tiếng Nhật.
2. **Không công thức hóa học, không biểu đồ, không con số**: AI bịa ra (tấm mẫu chủ kênh gửi có công thức tinh bột sai).
3. **Đúng y học**: bộ phận nằm đúng chỗ, đúng hình; không hình gây hiểu sai (tấm mẫu vẽ lửa đốt mỡ ở cổ). Claude xem kỹ từng ảnh.
4. **Ảnh dọc.** ChatGPT cho ảnh 1024×1536 (2:3); khi dựng ảnh được cắt về 9:16, nên vật chính đặt ở giữa, nửa trên khung
   (nửa dưới là chỗ của chữ).
5. **Mỗi ảnh một ý; cả video, cả kênh một kiểu vẽ** (cùng nét, cùng màu).
6. **Hai loại ảnh trộn với nhau**: ảnh minh họa cơ thể (bộ phận đang nói tới sáng lên đúng chỗ) và ảnh người Nhật bình thường
   40–60 tuổi đang gặp dấu hiệu đó (sáng dậy mệt, đứng lên chóng mặt…), không phải người mẫu, không phải người có thật, không
   ảnh triệu chứng gây sốc (máu, vết thương). Thêm một **nhân vật bác sĩ** dùng chung cho mọi video (cùng một gương mặt), và
   bảng đánh dấu ✔ các dấu hiệu, vẽ bằng code.
7. Caption có dòng 「※一部の画像はAIで生成したイメージです」; khi đăng, chủ kênh bật nhãn nội dung AI của TikTok và YouTube.

**Đuôi cố định của lời nhắc** (dán sau phần mô tả cảnh, giống nhau ở mọi ảnh cùng loại, để cả kênh một kiểu):
- ảnh người: `vertical 9:16 portrait, realistic photograph, natural soft daylight, warm clean colours, ordinary Japanese
  home or town, main subject in the centre of the upper half of the frame, no text, no watermark`
- ảnh cơ thể: `vertical 9:16 portrait, clean soft 3D medical illustration, anatomically correct, the organ glowing gently
  in warm red, plain soft blue background, main subject in the centre of the upper half of the frame, no text, no labels,
  no numbers, no charts, no watermark`

**Chưa chốt**: cách viết (học từ kịch bản mẫu chủ kênh gửi), khung hình (khung hiện có của `src/` là điểm bắt đầu; chủ kênh
xem video đầu rồi nói), số dấu hiệu mỗi video, tên kênh. Ảnh Pexels và các bước tìm ảnh bên dưới là của bản thử 27/11.

## Dựng một video (từ 30/11/2026: giọng đọc tự canh giờ)

```bash
bash tools/setup_session.sh health                    # một lần mỗi chat: gói, phông, máy đọc giọng trong phiên
cd health-sign5
STILLS=1 bash scripts/build.sh <tên>                  # giọng đọc + các frame kiểm tra → out/stills/sheet.jpg
VOICE=0 bash scripts/build.sh <tên>                   # dựng hình + ghép tiếng → stories/<tên>/out/video.mp4
```

- **Lời đọc**: `stories/<tên>/story.json` (như `stories/suimin-thu/`): `lines` = từng câu (`{"text", "say"?, "end"?}`;
  `"end": true` ở câu cuối mỗi cảnh cho quãng nghỉ dài hơn), `voice` 青山龍星, `pace`, `music` (không bắt buộc),
  `"trial": true` cho bản thử dưới 61 giây. Đo độ dài trước bằng `tools/readings.py` của `japan-news-video-factory`.
- **Cảnh**: từ 01/12/2026 mỗi video một file `src/videos/<tên>.ts` (tên trùng thư mục `stories/<tên>/`), khai trong
  `src/videos/index.ts`; `scripts/build.sh <tên>` chọn video đó (`--props '{"video":"<tên>"}'`), không ghi thì là bản thử
  `suimin-thu`. `src/script.ts` chỉ còn các kiểu cảnh. Mỗi cảnh ghi `lines: [số thứ tự các câu của nó]`; **không ghi mốc thời gian**:
  `src/timeline.ts` lấy giờ thật từ giọng đọc (`src/timing.json`, `scripts/build.sh` chép vào). Chữ chính, dòng phụ,
  từng cụm giải thích, từng mục ✔ hiện đúng lúc chữ đó được đọc, nên **chữ trên màn hình phải có nguyên văn trong câu
  đọc** (không có thì chia đều trong cảnh).
- **Nhiều ảnh một cảnh**: `image` rồi `images: [{ src, position?, zoom? }, …]`, chia đều thời gian của cảnh, ảnh sau mờ
  dần đè lên ảnh trước (mỗi ảnh nên đứng 2–3 giây). Ảnh chủ kênh gửi chép vào `public/images/<tên>/<số>.jpg`.
- **Các kiểu cảnh**: `hook`, `title` (cũng dùng làm cảnh kết: chữ chính + dòng lời khuyên đi khám trên nền vàng),
  `sign` (huy hiệu サインN, `totalSigns` = số chấm), `check` (bảng ✔ nhắc lại các dấu hiệu), và từ 01/12/2026 `card`:
  một tranh vuông đã có sẵn chữ (tiêu đề + chú thích, chủ kênh làm) hiện nguyên vẹn ở giữa (870 px, trong vùng an toàn),
  trên nền mờ tối của chính nó, câu đọc chạy bên dưới làm phụ đề (64 px, mờ rồi sáng lên đúng lúc từng chữ được đọc,
  `keywords` tô vàng, chỉ xuống dòng giữa hai cụm từ nhờ BudouX). Dùng khi tranh có chữ của nó, như video gốc kiểu
  "bác sĩ + tranh minh họa" chủ kênh gửi.
- **Bác sĩ của kênh đứng suốt video** (chủ kênh, 02/12/2026, sau video `earthing` không có bác sĩ: "sao có hình ảnh bác
  sĩ mà m ko cho vào video"): `"presenter": "images/doctor.png"` trong kịch bản của video. Ảnh là bác sĩ chủ kênh tạo
  ngày 01/12/2026 (ảnh chụp kiểu thật, kính không viền, áo blouse trắng), tách nền bằng rembg (`isnet-general-use`),
  lấy từ đầu tới ngực, mờ dần hai bên và phía dưới (640×612). Nó đứng ở góc dưới bên trái (bên phải là cột nút của
  TikTok), trượt lên lúc mở đầu rồi thở nhẹ (`components/Presenter.tsx`); cảnh `card` khi có người dẫn thu tranh còn
  780 px và đặt phụ đề ngay dưới tranh, người dẫn dưới phụ đề. Mọi video sau của kênh dùng đúng ảnh này (một gương mặt).
- `scripts/build.sh` dựng hình không tiếng rồi `python -m doodle.sound` ghép giọng, nhạc và viết `subtitles.srt`,
  `cover.jpg` (tiếng pop/whoosh trong `src/` chỉ nghe khi xem bằng `npm run studio`; muốn có trong video thì ghi
  `"sounds"` trong `story.json` như `tin-tuc/`).
- Đã thử ngày 30/11/2026 với `suimin-thu` (2 dấu hiệu + bảng ✔ + cảnh kết, 26,4 giây): chạy trọn từ giọng đọc đến
  `video.mp4`. Chưa có: nhân vật bác sĩ (một ảnh chủ kênh tạo, dùng như ảnh của cảnh kết), khung chưa được chủ kênh duyệt.

### Các video đã làm
- **01/12/2026 `earthing`** (issue #36, 「最強の炎症止めは足の下に？アーシングの真相」): chủ kênh gửi một video TikTok tiếng Việt
  ("Tiếp đất là giải pháp chống viêm mạnh nhất", không có tiếng, chữ chạy từng từ) cùng **14 tranh tiếng Nhật chủ kênh đã
  làm bằng ChatGPT từ tranh của video gốc** (vuông 1254 px, có tiêu đề và chú thích; Claude đọc từng chữ, đều đúng), rồi
  tranh 15 (bác sĩ xem bàn chân, theo lời nhắc của Claude). Tranh có chữ nên dựng bằng kiểu cảnh `card`, mỗi tranh một câu.
  Kịch bản: bản đầu của Claude giảng giải từng ý một cách dè dặt, chủ kênh: "kịch bản của m ko còn gì hay nữa rồi"; bản
  thứ hai giữ các nhịp gây tò mò của video gốc (thuốc dưới chân, thủ phạm là đôi giày, gốc tự do cướp electron, mặt đất
  mang điện âm, ảnh nhiệt đỏ thành xanh, hồng cầu tách nhau), kể điều chưa chứng minh là "người ta nói / có báo cáo", chỉ
  hai câu lật (chỉ nhìn màu thì chưa nói được; nghiên cứu chỉ 10 người), kết bằng câu hỏi bỏ ngỏ và lời khuyên (người
  tiểu đường đừng đi chân trần, đau sưng kéo dài thì đi khám); chủ kênh: "ok ổn hơn r, dựng đi". Bỏ các ý sai của video
  gốc ("họ muốn bạn dùng thuốc tây", "gốc tự do mang điện dương", "thiếu điện làm máu đặc"). Giọng 62,9 giây, tốc độ 1,2,
  nhạc sáo trúc của chủ kênh (`music/k10-sao-truc.mp3`, 0,7). Cùng ngày, một video về 金縛り (bóng đè) đang chờ chủ kênh
  làm ảnh: kịch bản 63,8 giây đã gửi trong chat, chưa chốt.
- **02/12/2026 `ofuro`** (issue #41, 「交通事故より危ない冬のお風呂」): chủ kênh hỏi "m tự viết đc kịch bản loại này ko, phù
  hợp hơn với ng nhật, nhất là đang mùa đông, có thể làm cho ng già"; Claude viết theo kiểu `earthing` (con số gây sốc →
  cơ chế → một cú lật → cách phòng), đề tài người già chết trong bồn tắm mùa đông: 7.363 người từ 65 tuổi chết đuối trong
  bồn năm 2024, gấp hơn 3 lần 2.103 người cùng tuổi chết vì tai nạn giao thông (人口動態統計, 消費者庁 nhắc lại 12/2025),
  nhiều nhất tháng 1; ヒートショック, rồi cú lật "say nóng trong bồn" (tỉnh Tottori: đa số ca; giới nghiên cứu chưa thống
  nhất, nên chỉ nói "một nguyên nhân nữa"); 5 cách phòng của 消費者庁; kết bằng lời khuyên hỏi bác sĩ. Chủ kênh: "ok bây
  giờ đến phần hình ảnh". Claude gửi 15 lời nhắc (tiêu đề + chú thích tiếng Nhật viết sẵn, gửi kèm JP-01 của `earthing`
  làm mẫu, cảnh bồn tắm "chỉ thấy đầu và vai"), chủ kênh làm 15 tranh, Claude đọc từng chữ: đúng hết. Giọng 63,5 giây,
  bác sĩ đứng góc dưới. Đề tài mùa đông còn lại đã đề xuất: hóc mochi ngày Tết, bỏng nhiệt độ thấp, thiếu nước mùa đông.
- **03/12/2026 `teion`** (issue #42, 「こたつで寝て指を失った 冬の低温やけど」): chủ kênh "viết kịch bản mới cho hôm nay đi";
  Claude chọn bỏng nhiệt độ thấp (đầu mùa sưởi; mochi để cuối tháng 12). Mở bằng một ca thật của 国民生活センター
  (見守り新鮮情報 第241号: ngủ trong kotatsu tới sáng, cắt 2 ngón chân, ghép da ngón giữa; không ghi tuổi nên chỉ nói
  "một người đàn ông"), số liệu NITE (44 độ 3–4 giờ, 46 độ 30 phút–1 giờ), cách phòng của NITE. 17 tranh: **ba câu dài hơn
  6 giây có hai tranh** (`then: [{ image, from }]` trong cảnh `card`: tranh sau hiện lúc giọng đọc tới cụm chữ `from`, mờ
  dần đè lên tranh trước). Claude bắt làm lại tranh 5 (ChatGPT vẽ một máy sưởi lưới đỏ nhét dưới chăn: dễ hiểu nhầm và
  nguy hiểm; bản mới là hộp sưởi chân dẹt bọc vải). Phụ đề nay tự nhỏ lại để câu dài nhất cũng chỉ 4 dòng (câu 54 chữ ra
  5 dòng, dòng cuối đè lên mặt bác sĩ). Giọng 63,2 giây.
- **Khung vỡ (03/12/2026)**: video `teion` có hơn 200 khung vỡ (tranh lặp thành lưới dải, mỗi khung 1/30 giây), đúng ở
  các chỗ đổi tranh; dò lại thì `earthing` bản 2 và `ofuro` cũng có (Claude đã xem mỗi giây một khung nên bỏ sót, và đã gửi
  hai video đó cho chủ kênh). Nguyên nhân: CSS `blur(34px)` của nền trên từng frame, hai tranh chồng nhau lúc đổi: Chrome
  không vẽ kịp trước khi Remotion chụp. Sửa: nền làm mờ sẵn (`scripts/make_bg.py public/images/<video>` → `bg/`, chạy cho
  mỗi video mới), bỏ mọi `filter` CSS ở cảnh tranh và người dẫn; `scripts/check_frames.py` dò khung vỡ (so mỗi khung với
  trung bình hai khung bên cạnh) và `scripts/build.sh` dừng khi có. Ba video được dựng lại.

## Chạy

```bash
cd health-sign5
npm install
npm run stills        # chụp 4 frame kiểm tra → out/stills/
npm run render        # → out/intro.mp4
npm run studio        # xem và tua từng frame trong trình duyệt
```

Trong phiên Claude trên mây, Remotion không tự tải được trình duyệt, phải chỉ tới Chrome có sẵn:

```bash
export REMOTION_FLAGS="--browser-executable=/usr/bin/google-chrome --chrome-mode=chrome-for-testing"
bash scripts/stills.sh
npx remotion render Intro out/intro.mp4 --codec=h264 --crf=18 $REMOTION_FLAGS
```

## Các file

| File | Việc của nó |
| --- | --- |
| `src/script.ts` | **Kịch bản**: lời đọc, chữ trên màn hình, mốc thời gian, nguồn, ảnh của từng cảnh |
| `src/theme.ts` | Màu, font, cỡ chữ, vùng an toàn TikTok, độ nảy của chữ |
| `src/scenes/` | Ba kiểu cảnh: `HookScene`, `TitleScene`, `SignScene` |
| `src/components/` | Ảnh zoom chậm, lớp tối, huy hiệu + chấm tiến độ, chữ chính, hộp giải thích, dòng nguồn, chuyển cảnh, âm thanh |
| `public/images/` | Ảnh của từng cảnh (`<id cảnh>.jpg`) |
| `public/sfx/` | Tiếng "pop" và "whoosh" (tạo lại bằng `npm run sfx`, dùng ffmpeg) |
| `credits.md` | Tên file, tác giả, link gốc của từng ảnh |
| `scripts/use-picks.mjs` | Chép ảnh đã chọn vào `public/images/` và ghi `credits.md` |

## Đổi chủ đề: chỉ sửa `src/script.ts` và thay ảnh

*(Từ 01/12/2026: kịch bản của mỗi video ở `src/videos/<tên>.ts`, xem "Dựng một video"; phần dưới đây là cách của bản
thử 27/11, các khóa của cảnh vẫn như vậy.)*

1. **Sửa `src/script.ts`.** Mỗi cảnh là một mục trong `scenes`:
   - `headline`: chữ chính. `{từ khóa}` = tô vàng, `\n` = xuống dòng (tự ngắt dòng cho đẹp, mỗi dòng khoảng 5–8 chữ).
   - `explain`: hộp giải thích, chia thành từng cụm; `at` là giây cụm đó được đọc (cụm sáng lên lúc ấy). Cụm kết thúc bằng `\n` thì xuống dòng.
   - `narration`: lời đọc (để thu giọng), không hiện trên màn hình.
   - `start`, `end`: giây bắt đầu và kết thúc cảnh. Thêm サイン3–5: chép một mục `type: 'sign'`, đổi `number`, `id`, `image`, mốc thời gian.
   - `source`: dòng nguồn nhỏ. `totalSigns`: số chấm tiến độ.
   - Chữ dài quá thì tự thu nhỏ cho vừa bề ngang, không tràn khỏi vùng an toàn.
2. **Tìm ảnh bằng máy tìm ảnh của repo** (Pexels và các trang ảnh chặn phiên Claude trên mây, nên việc tìm chạy trên GitHub):
   - Viết một story chỉ để tìm ảnh, như `stories/k10-2026-11-27-thu-suimin-sign5.json` (`"stage": "find"`, `"trial": true`), mỗi cảnh 1–2 câu trong `searches`, ví dụ
     `"web:pexels asian woman tired rubbing eyes => an Asian woman rubbing her tired eyes, photograph"`.
     Thêm chữ `pexels` vào câu tìm để ra ảnh Pexels (dùng tự do).
   - Đẩy lên `main`, chờ khoảng 5–8 phút, rồi lấy kết quả ở nhánh `renders`, thư mục `<tên story>/find/`
     (`git archive origin/renders <tên story>/find | tar -x -C <thư mục>`). Xem các tờ `sheet_<k>.jpg` để chọn.
   - Ảnh từ trang tìm kiếm của Pexels chỉ là bản nhỏ (500×750): thêm một câu
     `"url:https://images.pexels.com/photos/<số ảnh>/pexels-photo-<số ảnh>.jpeg?auto=compress&cs=tinysrgb&h=2400 https://www.pexels.com/photo/<số ảnh>/"` để lấy bản lớn.
3. **Chọn ảnh** (tự xem từng ảnh):
   - Người châu Á nếu có; không phải người nổi tiếng; không phải ảnh triệu chứng gây sốc.
   - **Mặt người nằm ở nửa trên của ảnh**: nửa dưới là chỗ của chữ.
   - Ảnh dọc từ 1080×1920 trở lên, hoặc ảnh ngang cao từ 1600 px.
4. **Đưa ảnh vào project**:
   ```bash
   node scripts/use-picks.mjs <thư mục find> hook=12-1 title=18-1 sign1=15-1 sign2=10-5
   ```
   Lệnh này chép ảnh thành `public/images/<id cảnh>.jpg` và ghi `credits.md`.
   Tên tác giả: mở link gốc của ảnh, rồi thêm một dòng vào `scripts/authors.json` và chạy lại lệnh.
5. **Canh ảnh** trong `script.ts` nếu mặt bị chữ che hoặc bị cắt:
   - `imagePosition`: điểm được giữ lại khi cắt dọc (ảnh ngang: `'30% 50%'` = lấy phần bên trái).
   - `imageZoom`: phóng to sẵn. `imagePosition: '50% 100%'` + `imageZoom: 1.15` = giữ mép dưới, cắt bớt phía trên, người trong ảnh được đẩy lên.
6. **Kiểm tra rồi mới render**: `npm run stills`, mở 4 ảnh trong `out/stills/`.
   `SAFE=1 npm run stills` tô đỏ vùng cấm đặt chữ (380 px dưới cùng, 140 px mép phải). Chụp frame khác: `bash scripts/stills.sh 100 420`.

## Thêm giọng đọc (cách cũ, ghi mốc bằng tay; nay dùng `scripts/build.sh` ở trên)

1. Đặt file giọng vào `public/voice.mp3` (đọc theo các dòng `narration` trong `script.ts`).
2. Trong `src/script.ts` đổi `voiceFile: null` thành `voiceFile: 'voice.mp3'`. Âm lượng: `voiceVolume`; tiếng pop/whoosh: `sfxVolume`.
3. **Chỉnh mốc thời gian theo giọng.** Tìm giây bắt đầu của từng câu bằng một trong hai cách:
   - `npm run studio`, tua và nghe, ghi lại giây;
   - hoặc liệt kê các chỗ ngắt giọng:
     ```bash
     ffmpeg -i public/voice.mp3 -af silencedetect=noise=-35dB:d=0.25 -f null - 2>&1 | grep silence_end
     ```
     mỗi `silence_end` là giây một câu (hoặc một cụm) bắt đầu.
4. Ghi các giây đó vào `script.ts`:
   - `start` của cảnh = lúc câu đầu của cảnh bắt đầu (trừ đi khoảng 0.2 giây để ảnh kịp hiện); `end` = `start` của cảnh sau.
   - `headlineAt` = lúc đọc chữ chính; `subAt` (cảnh tiêu đề) = lúc đọc dòng phụ.
   - `explain[].at` = lúc đọc từng cụm trong hộp giải thích.
   - `end` của cảnh cuối = độ dài video (video tự dài đúng bằng mốc này).
5. `npm run stills` ở vài frame, rồi `npm run render`.

## Ghi chú

- Font: Noto Sans JP (`@fontsource/noto-sans-jp`), chữ tiêu đề weight 900.
- Mỗi cảnh: ảnh zoom chậm 1.0 → 1.08, lớp tối từ giữa xuống dưới, chữ chính bật nảy bằng `spring()`, chuyển cảnh mờ + trượt ngang 10 frame.
- Nội dung bản 睡眠不足: theo tờ hướng dẫn của 厚生労働省 「健康づくりのための睡眠ガイド2023」 (bản cho người lớn):
  buồn ngủ nhiều ban ngày và thói quen ngủ bù cuối tuần là dấu hiệu thiếu ngủ kéo dài — https://www.mhlw.go.jp/content/001288005.pdf
- Ảnh hiện có đều từ Pexels (giấy phép Pexels: dùng tự do, không bắt buộc ghi nguồn); tác giả và link ở `credits.md`.
