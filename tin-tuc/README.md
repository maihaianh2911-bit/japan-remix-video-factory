# tin-tuc — kênh tin tức (bản thử 28/11/2026, Remotion)

**DỪNG từ 4/12/2026** (chủ kênh gom 14 kênh về 4 nội dung): kênh 10 và 11 không còn làm tin tức, nay là kênh người nổi tiếng
C và D của `japan-news-video-factory`. Không dựng video tin tức nữa trừ khi chủ kênh bảo; file này giữ làm hồ sơ.

Chủ kênh gửi một video tin tức tiếng Việt (khung giấy kem, khung vuông viền đen, số to chạy, cột VS đỏ đen,
cửa sổ "TIN NÓNG", tem đỏ, nhân vật que, phụ đề tô đỏ) và hỏi làm cho Nhật được không; rồi: "chỉ cần là dạng tin
tức", kết hợp **ảnh thật** tìm bằng máy tìm ảnh của repo, **kênh mới, tên "tin tức"**, "làm thử đi".
Bố cục là của mình: tên trên màn hình 「数字で読むニュース」, phóng viên que đội mũ nồi đỏ có thẻ PRESS, mẩu báo
cắt có băng dính cho ảnh thật (`src/kit.tsx`). Chưa có file kênh, chưa có issue.

**Chỉ làm tin mới** (chủ kênh, 28/11/2026: "Cập nhật dữ liệu mới nhất đến hôm nay đi, có thể tìm kiếm trên mạng,
đừng làm tin cũ"): tìm tin của mấy ngày gần nhất trên mạng trước khi viết. **Mỗi ngày 2 tin, không chính trị, không nghệ sĩ** (chủ kênh, 28/11/2026: "bỏ dạng tin tức nghệ sĩ", rồi "giảm
xuống 2 tin, bỏ tin chính trị"): tin kinh tế và đời sống có con số (thuế, lương, giá cả, du lịch, giáo dục…).
Cách chọn: tin vừa đang được tìm nhiều trên Google Trends Nhật (https://trends.google.co.jp/trending?geo=JP), vừa có
con số rõ, vừa đụng tới đời sống; tin chưa xác nhận thì bỏ. Video `seki` (chính trị) đã làm trước khi bỏ mảng này.
**Cách tìm tin mỗi ngày** (chủ kênh, 28/11/2026, sau khi Claude bỏ sót tin 「第3子生まれたら1000万円」 đứng số 4 bảng đọc
nhiều của Yahoo: "Vấn đề là m có thể tìm tin tức như thế hàng ngày ko", rồi "tao sẽ là ng gọi m"; chủ kênh nhắn mỗi
ngày, Claude đi đủ danh sách này rồi mới đề xuất, không tìm theo chữ khóa đoán trước):
1. Bảng đọc nhiều nhất của Yahoo!ニュース (trong nước, kinh tế): mở thẳng trang ranking thì trả về bản cũ, nên đọc
   qua tìm kiếm và các trang bài báo (bài nào cũng có アクセスランキング kèm theo); bảng của dメニューニュース cũng vậy.
2. Bảng xếp hạng tin của テレ朝, 日テレ, TBS, FNN, ABEMA.
3. Google Trends Nhật: https://trends.google.co.jp/trending?geo=JP (đọc được trực tiếp).
4. Kênh TikTok tiếng Việt "Kiến thức kinh tế" (@kienthuckinhte28) mà chủ kênh gửi: Claude không mở được TikTok,
   chủ kênh gửi video là tin mẫu.
5. Lọc: tin về tiền của dân (trợ cấp, thuế, lương, giá cả, lương hưu, du lịch, dân số) là kinh tế, kể cả khi
   một đảng hay chính phủ đề xuất; bỏ scandal chính trị và tin nghệ sĩ. Đề xuất 4 tin, chủ kênh chọn 2.

Đầu video là đầu bản tin (dải đen, NEWS, ngày, tiêu đề lớn đứng suốt video); phụ đề kiểu テロップ.

| Tên (`stories/<tên>`) | Tiêu đề | Độ dài | Số liệu |
| --- | --- | --- | --- |
| `hounichi` | 訪日客、中国半減でも過去最多 | 68 s | JNTO, công bố 18/11/2026 |
| `ijime` | いじめ79万件で過去最多、性的いじめ初調査8158件 | 70 s | 文部科学省, công bố 26/11/2026 |
| `seki` | 関文科相の問責決議案、4票差で否決 (政治) | 70 s | 参院本会議 27/11/2026 (共同, ロイター) |
| `daisanshi` | 第3子生まれたら1000万円 (自民提言) | 66 s | テレ朝/ABEMA 27–28/11/2026, 人口動態統計 2025 |
| `bakurocho` | 馬喰町駅で19歳女子大学生が突き落とされ死亡 (kênh 11, #33; bản 2: cảnh quay ở trên, tiêu đề dưới) | 64 s | 毎日, 朝日, 時事, テレ朝, TBS, 産経 30/11–1/12/2026 |
| `satocubs` | 佐藤輝明がカブス入団会見、背番号はまだ空欄 (kênh 10, #34) | 63 s | báo thể thao 27/11–1/12/2026 |
| `ryukogo` | りくりゅうが流行語年間大賞、フィギュア界から20年ぶり (kênh 10, #37; khung `ClipFrame`) | 63 s | 報知, スポニチ, ANN, 東スポ, 時事 1/12/2026 |
| `inouebam` | 井上尚弥vsバム交渉、井上陣営「書面で600万ドル提示」 (kênh 10, #40; khung `ClipFrame`) | 63 s | RONSPO, スポーティングニュース, サンスポ, 東スポ 1–2/12/2026 |
| `u17korea` | 「31位のくせに」と皮肉られたU-17日本代表、韓国に3-0 (kênh 10, #45; khung `ClipFrame`) | 63 s | フットボールチャンネル, 高校サッカードットコム, サッカーキング 1–2/12/2026 |
| `kumamoto` | 大の里、豊昇龍らが熊本城で献花 被災の義ノ富士「早い復旧復興を」 (kênh 10, #46; khung `ClipFrame`) | 63 s | 共同, KAB, RKK, デイリー, 産経 24/11–2/12/2026 |
| `tsukahara` | 「月面宙返り」の塚原光男さん死去 78歳 五輪金5個 (kênh 10, #51; khung `ClipFrame`) | 63 s | 日刊, 報知, スポニチ, 時事 3/12/2026 |
| `bamsaikosho` | 井上尚弥戦にバム陣営「再交渉する価値がない」 (kênh 10, #52; khung `ClipFrame`) | 64 s | 東スポ, スポニチ 3/12/2026 |
| `bakurocho2` | 「死刑になれば母親に会える」馬喰町駅突き落とし、20歳中国人容疑者の供述 (kênh 11, #35) | 62 s | 産経, 読売, FNN, 集英社オンライン, ポストセブン 1/12/2026 |
| `sakai` | 堺市のアパート全焼、2人死亡3人けが 茨木市でも1人死亡 (kênh 11, #38) | 64 s | NHK, MBS, 読売テレビ, 共同, ANN, ABC 2/12/2026 |
| `trailer` | 東関東道でトレーラー横転相次ぐ ドラレコが捉えた瞬間 (kênh 11, #43) | 64 s | báo chí 14/11–2/12/2026 |
| `tsushima` | カメラ仕掛け自宅を監視か 留守を狙った窃盗 愛知・津島市 (kênh 11, #44) | 63 s | báo chí 2/12/2026 |
| `sanbongi` | 農業高校の実習中に農具が頭に刺さり生徒死亡 県に1億1470万円の賠償命令 (kênh 11, #49, ảnh) | 63 s | báo chí 3/12/2026 |
| `hakata` | 博多・明治通りで車5台の多重事故 1台が歩道に (kênh 11, #50, ảnh) | 63 s | báo chí 3/12/2026, 警察庁 |

Mỗi video: `stories/<tên>/story.json` (lời đọc, nhạc, tiếng động), `caption.txt`, `music/`; ảnh trong
`public/images/<tên>/`; cảnh trong `src/videos/<Tên>.tsx` (dùng `NewsFrame` của `src/frame.tsx` và đồ của
`src/kit.tsx`), đăng ký trong `src/Root.tsx` (id = tên). Nguồn ảnh: `credits.md`.

```bash
python -m doodle.voice tin-tuc/stories/<tên>     # giọng 青山龍星 (VOICEVOX ở 127.0.0.1:50021)
cp tin-tuc/stories/<tên>/out/timing.json tin-tuc/src/videos/<tên>.timing.json
# ảnh: story tìm ảnh stories/k10-<ngày>-thu-<tên>.json (stage find, trial) → renders/<story>/find/
cd tin-tuc && npm install && COMP=<tên> bash scripts/stills.sh
npx remotion render src/index.ts <tên> stories/<tên>/out/picture.mp4 --muted --concurrency=2 \
  --browser-executable=/usr/bin/google-chrome --chrome-mode=chrome-for-testing
cd .. && python -m doodle.sound tin-tuc/stories/<tên>   # → out/video.mp4, subtitles.srt, cover.jpg
```

Cảnh nào bắt đầu ở chữ nào của giọng đọc: `at(câu, "chữ")` trong `src/videos/<Tên>.tsx`. Từ khóa tô đỏ trong phụ
đề: `HOT`. Tin buồn về trẻ em (`ijime`): không dùng ảnh mặt trẻ em, không kể chi tiết tự tử, cuối video là số
điện thoại tư vấn.

**Đăng như các video khác** (chủ kênh, 29/11/2026: "Đẩy mấy video tin tức lên đây đi", gửi ảnh danh sách issue):
mỗi video một issue, và một thư mục `tin-<tên>/` trên nhánh `renders` (`video.mp4`, `caption.txt`, `subtitles.srt`,
`credits.txt`, `cover.jpg`, `status.json`), có dòng trong `renders/tin-tuc.md`:

**Issue: mở bằng máy, ghi đúng tên kênh** (chủ kênh, 30/11/2026: "tất cả video mai làm đều đc đẩy lên phần created by me, và
phần tên kênh chính xác (cẩn thận nhầm)"). Tin thể thao là **kênh 10**, tin xã hội là **kênh 11**: hai kênh, không bao giờ
chung một `[Tin tức]` như trước. Ngay khi chủ kênh duyệt kịch bản:

```bash
python3 tools/video_issue.py 10 "<tiêu đề Nhật>" "<ý chính tiếng Việt>"   # tin thể thao → [10. Tin thể thao] …
python3 tools/video_issue.py 11 "<tiêu đề Nhật>" "<ý chính tiếng Việt>"   # tin xã hội   → [11. Tin xã hội] …
```
Máy in ra số issue; issue có nhãn của kênh và `remix-busy` (bỏ `remix-busy` khi xong). `publish.py` dừng lại nếu số issue
đưa vào không phải của kênh 10 hay 11, và ghi tên kênh vào dòng của video trong `renders/tin-tuc.md`.

```bash
git fetch --depth 1 origin +refs/heads/renders:refs/remotes/origin/renders
git worktree add --detach /tmp/rw origin/renders
python3 tin-tuc/scripts/publish.py /tmp/rw <tên> <số issue> "<tiêu đề Nhật>"
cd /tmp/rw && git add -A && git commit -m "tin tức: đăng tin-<tên>" && git push origin HEAD:renders
```
Thư mục bị xoá sau 14 ngày (`tools/renders_cleanup.py` đọc `published_utc`). Đã đăng 29/11/2026: #24 訪日客, #25 第3子,
#26 いじめ, #27 関文科相 (ba video cũ được dựng lại với ảnh chuyển động trước khi đăng).

## Luật 2 kênh tin tức: xã hội và thể thao (chủ kênh duyệt 30/11/2026)

Chủ kênh đi các bước (quét 4 video thử 28–29/11, chỉ 「訪日客」 có chút view; luật cũ; đề xuất; viết thử; sửa) rồi
nói: *"viết theo dạng tin tức, ít câu cảm thán, nhưng mỗi câu đều phải có ý nghĩa"*, *"khả ổn, chau chuốt từ ngữ nữa là
ổn hẳn"*, rồi với kịch bản thể thao *"ổn, chau chuốt hơn r đẩy lên, thế là xong 2 kênh tin tức"*. Luật này thắng mọi
dòng cũ ở trên.

**Chung cho 2 kênh**
1. Viết như bản tin NHK: câu kể bình thường, ít câu cảm thán, không câu hỏi tu từ (「では、その穴を埋めたのは誰なの
   か」 đã bị bỏ); câu nào cũng là một thông tin, không câu nào nói lại ý câu trước.
2. Câu đầu là tin chính trong một câu (ai, ở đâu, chuyện gì, con số lớn nhất); câu thứ hai nói nguồn (「〜によりますと」).
3. Sau đó: diễn biến theo thứ tự, vì sao, so với trước đây, rồi điều đang chờ hoặc điều đụng tới người xem.
4. Con số: số tròn khi đọc lên dễ nhớ (およそ390万人); số chính xác chỉ khi chính con số là tin.
5. Chỉ tin mới mấy ngày gần nhất; tìm theo danh sách "Cách tìm tin mỗi ngày" ở trên; đề xuất vài tin, chủ kênh chọn.
6. 61–65 giây, đo bằng `tools/readings.py` của `japan-news-video-factory` (tốc độ 1.2, nghỉ 0.1 / 0.2): mấy video ngày
   30/11 ra dài hơn số đo 1–2,5 giây, nên nhắm khoảng 62–63 giây. Tên người, tên đất đọc dễ sai thì viết `say`
   (佐々木朗希 ささきろうき, 大河原町 おおがわらまち, 七ヶ宿町 しちかしゅくまち, 断る ことわる).

**Tin xã hội** (`CLAUDE.md` của repo, đoạn tin-tuc): án mạng, cháy nhà, tai nạn đều là tin xã hội; chỉ nói điều cảnh sát
và báo đã công bố; danh tính chưa xác nhận thì nói là chưa xác nhận; không nêu tên trẻ vị thành niên; ảnh thật người và
hiện trường, che nửa giữa mặt bằng `tools/mask_faces.py`. Tin quá ít thông tin thì thêm số liệu thật cùng chủ đề (ví dụ
số liệu cháy nhà của 消防庁), không thêm chi tiết không có trong tin.
**Che mặt: chỉ một dải nhỏ ngang mắt** (chủ kênh, 2/12/2026, xem ảnh hook nghi phạm bị che nửa mặt: "chỉ che phần nhỏ ở mắt hắn thôi, che thế hết mất rồi"): dải khảm từ 30 % đến 47 % chiều cao khuôn mặt, rộng hết mặt (`stories/bakurocho2`); `tools/mask_faces.py` còn che nửa giữa, dùng tay cho dải mắt. **Hook có thể là hung thủ tách nền ghép lên ảnh hiện trường** (chủ kênh: "dùng ảnh hung thủ và ảnh ga tàu làm hook, kiểu tách nền đưa hình hung thủ lên"): rembg `isnet-general-use`, viền trắng mảnh, bóng mềm, chân mờ dần; chữ trên nền (biển ga) phải đọc được. **Khung "cảnh quay ở trên, tiêu đề dưới"**: `src/clipframe.tsx` (`bakurocho`, `bakurocho2`). **Video làm từ video chủ kênh gửi: không ghi tên kênh nguồn hay chữ 元動画 ở bất cứ đâu** (caption, credits, ghi chú, phiếu; chủ kênh, 1/12/2026).

**Tin thể thao**: kết quả, kỷ lục, chuyển nhượng, khoảnh khắc mới nhất (大谷翔平, bóng chày, sumo, trượt băng, đội tuyển
Nhật); chuyện tình, chuyện riêng của vận động viên là của kênh người nổi tiếng. Có con số so sánh (hợp đồng cũ, kỷ lục
cũ) và nối với cầu thủ Nhật người xem biết (大谷). Tin còn chờ công bố chính thức thì nói rõ, và kiểm tra lại trước khi
dựng.

**Chọn tin thể thao** (chủ kênh, 2/12/2026, sau ba kịch bản bị bỏ trong một ngày):
- **Tin trong nước Nhật trước** ("k có tin gì của nhật à, toàn lấy tin mỹ v"): bóng chày Nhật, sumo, quyền anh, trượt băng,
  bóng đá Nhật… Tin MLB chỉ khi thật lớn; không đề xuất liền mấy tin Mỹ.
- **Không làm tin chung chung** ("tin kiểu chung chung thế này nta sẽ bỏ đi", về bản tin tổng hợp ロックアウト của MLB):
  một tin = một người (hay hai bên) và một chuyện cụ thể vừa xảy ra, có lời nói thật và một con số.
- **Không dài dòng** ("dài dòng lắm", về kịch bản 高橋遥人 nhiều ngày tháng và số liệu nối nhau): câu ngắn, ít số, không
  kể lý lịch từng năm; nếu tin không đủ chuyện cho 61 giây thì đổi tin, đừng nhồi số liệu.
- Đề xuất 3–4 tin trong nước một dòng mỗi tin, chủ kênh chọn, rồi mới viết kịch bản. Tin được chọn ngày 2/12: 井上尚弥 và
  phía バム・ロドリゲス đáp trả nhau về tiền (`inouebam`). Tin bị bỏ: tổng hợp ロックアウト, 高橋遥人 lương gấp 6 (hai bản),
  今永昇太 mũ cao bồi (tin Mỹ).

**Hook của tin thể thao: luôn là ảnh nền thể thao + người được nói tới đã tách nền** (chủ kênh, 1/12/2026, xem 3 kiểu
thử của video 佐藤輝明: "kiểu 2 ổn đấy", rồi "luôn mở kiểu này"). Ảnh đầu tiên, từ khung hình đầu, trong khung mẩu báo:
- **nền**: nơi của tin, nhìn là biết môn gì (sân bóng chày về đêm sáng đèn, sân băng, võ đài sumo…), đúng đội đúng
  sân (tin Cubs → sân Wrigley của Cubs). Kiểu được chọn: sân về đêm, khán đài và mặt cỏ sáng đèn;
- **người**: ảnh báo chí lớn, nét, mặt to, nên là lúc cười hay khoảnh khắc của tin (lấy bản 2400 px của bộ ảnh báo khi
  có: ảnh 産経新聞 `…/resizer/v2/<id>.jpg?auth=…&width=2400`), tách nền bằng `python tin-tuc/scripts/hook.py <nền>
  <ảnh người> public/images/<tên>/hook.jpg --crop … --x R` (rembg, `pip install rembg`): viền trắng mỏng, bóng mờ,
  chỗ ảnh gốc cắt ngang người thì mờ dần; mặt ở nửa trên, không chữ hay tem nào đè lên mặt;
- **tem đỏ** con số chính của tin (「6年190億円」) ở chân ảnh từ khung hình đầu, tem thứ hai (đen) khi giọng đọc tới chữ
  của nó; ảnh hook đứng tới khoảng giây thứ 5, rồi tới ảnh thật của sự kiện;
- caption có dòng ※ nói ảnh đầu là ảnh ghép (「※冒頭の画像は、…の写真と…の写真を合成したものです。」).
Video đầu tiên làm theo kiểu này: `satocubs` (phiếu #34). **Khung**: tin thể thao dùng được cả khung mẩu báo (`NewsFrame`, `satocubs`) và khung hình trên – tiêu đề dưới
của tin xã hội (`ClipFrame` với `tag="スポーツ"`, `ryukogo`; chủ kênh, 2/12/2026: "dùng khung mới của kênh tin xã hội ấy");
ảnh hook cho `ClipFrame` làm ngang: `hook.py … --size 1620x1143`, chừa khoảng trên đầu (`--top 0.12`). Ảnh dọc (một người
nâng người kia) để trong khung ngang thì mất mặt: lấy ảnh ngang.

**Ba kịch bản mẫu ngày 30/11/2026** (chưa dựng; danh tính và công bố chính thức phải kiểm tra lại trước khi dựng):
- 宮城の山林で2遺体 (xã hội, khoảng 64 giây): 横浜市の高校1年の女子生徒が行方不明になっている事件で、誘拐の疑いで逮捕
  された男の車が向かった宮城県の山林から、2人の遺体が見つかりました。女子生徒は16歳。10月25日に自宅を出て、電車で
  千葉県の柏駅に向かい、南口で男と落ち合ったとみられています。翌日、家族が行方不明の届けを出し、柏市の防犯カメラに
  は、2人が乗ったとみられる車が写っていました。神奈川県警は今月18日、宮城県大河原町の33歳の男を、未成年者誘拐の疑い
  で逮捕しました。男は、女子生徒のSNSの投稿に反応したのをきっかけに、周りからは見えないメッセージ機能でやり取りして
  いたということです。女子生徒がいなくなった翌日も、男はいつも通り出勤していました。2人で、宮城県内の男の自宅に立ち
  寄った可能性もあるとされています。遺体は27日、男の車が向かっていた七ヶ宿町の山林で見つかり、いずれも性別が分から
  ない状態でした。警察は30日、司法解剖を行い、身元と死因の特定を進めています。このうち1人は、女子生徒の可能性がある
  とみられています。もう1人が誰なのかは、まだ分かっていません。
- 八潮市の住宅火災 (xã hội, khoảng 62 giây): 30日朝、埼玉県八潮市で木造2階建ての住宅が全焼し、焼け跡から2人の遺体が
  見つかりました。八潮市は、東京の足立区と隣り合う街です。午前6時前、日の出前のまだ暗い時間に、近所の人から「1階から
  火が噴き出している」と119番通報がありました。消防車10台が出て、火はおよそ1時間後に、ほぼ消し止められました。この家
  には、50代の母親と20代の姉妹が暮らしていました。母親は逃げて無事でしたが、2階にいたとみられる姉妹と、連絡が取れて
  いません。警察は、遺体は姉妹の可能性があるとみて身元の確認を急ぎ、出火の原因を調べています。消防庁によりますと、住宅
  火災で亡くなる人は、全国で年間およそ1000人。そのおよそ半数が、逃げ遅れです。住宅用火災警報器は、2011年までに、すべ
  ての住宅の寝室と階段への設置が義務づけられました。それでも、およそ6軒に1軒には、まだ付いていません。設置から10年が
  たった警報器は、本体ごとの交換が勧められています。空気が乾燥するこれからの季節は、火の元に、いっそうの注意が必要です。
- 鈴木誠也、パドレスと合意 (thể thao, khoảng 63 giây): カブスからフリーエージェントになっていた鈴木誠也選手が、パドレス
  と5年総額およそ175億円の契約で合意したと、アメリカのメディアが伝えました。大リーグの公式サイトによりますと、契約は
  5年1億1000万ドルで、球団はまだ正式に発表していません。鈴木選手は、カブスが示した1年契約を断り、今月、フリーエー
  ジェントになっていました。2022年に広島からカブスに移った時の契約は、5年8500万ドル。今回は、それをおよそ2500万ドル
  上回ります。去年は、ホームラン32本、103打点と、どちらもメジャーでの自己最多でした。この32本は、松井秀喜さんの31本を
  上回る、日本選手では大谷翔平選手に次ぐ記録です。パドレスは4年前、鈴木選手が大リーグに挑戦した時にも、獲得を目指した
  球団です。チームには、ダルビッシュ有投手と松井裕樹投手がいて、鈴木選手が加わると、日本選手は3人になります。そしてパ
  ドレスは、大谷選手、山本由伸投手、佐々木朗希投手のいるドジャースと、同じ地区のライバルです。同じ地区のチームとは、1
  シーズンに13試合を戦います。
