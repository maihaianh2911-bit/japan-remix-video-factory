/**
 * ─────────────────────────────────────────────────────────────
 *  KỊCH BẢN VIDEO — đổi chủ đề thì CHỈ sửa file này + thay ảnh.
 * ─────────────────────────────────────────────────────────────
 *
 * Quy ước viết chữ trên màn hình:
 *   {từ khóa}  → tô vàng
 *   \n         → xuống dòng (tiếng Nhật nên tự ngắt dòng cho đẹp)
 *
 * Mọi mốc thời gian tính bằng GIÂY, tính từ đầu video.
 * File này là dữ liệu thuần (không import React/Remotion).
 *
 * TỪ 30/11/2026: mốc thời gian KHÔNG cần ghi tay nữa. Mỗi cảnh ghi `lines` = số thứ tự các câu của nó trong
 * stories/<tên>/story.json (câu đầu là 0); src/timeline.ts lấy giờ thật từ src/timing.json (do giọng đọc sinh ra):
 * cảnh bắt đầu khi câu đầu của nó được đọc, chữ chính / dòng phụ / từng cụm giải thích / từng mục ✔ hiện đúng lúc
 * chữ đó được đọc (chữ trên màn hình phải có trong câu đọc). Ghi tay `start`, `end`, `at`… chỉ khi muốn ép giờ.
 */

export type Picture = {
  /** Đường dẫn ảnh trong public/ */
  src: string;
  position?: string;
  zoom?: number;
};

export type SceneBase = {
  /** Tên ngắn, cũng là tên file ảnh: public/images/<id>.jpg */
  id: string;
  /** Giây bắt đầu / kết thúc cảnh */
  start: number;
  end: number;
  /** Các câu của giọng đọc thuộc cảnh này (số thứ tự trong story.json, câu đầu là 0) */
  lines?: number[];
  /** Đường dẫn ảnh trong public/ */
  image: string;
  /** Ảnh thêm của cảnh, lần lượt hiện sau `image`, chia đều thời gian của cảnh (mỗi ảnh khoảng 2–3 giây) */
  images?: Picture[];
  /** Câu tìm ảnh hoặc lời nhắc tạo ảnh đã dùng (để ghi lại; không bắt buộc) */
  imageQuery?: string[];
  /** Điểm giữ lại khi cắt dọc + tâm zoom (CSS object-position), mặc định "50% 40%" */
  imagePosition?: string;
  /**
   * Phóng to ảnh sẵn từ đầu (mặc định 1). Dùng cùng imagePosition để đẩy người trong ảnh
   * lên nửa trên màn hình: vd imagePosition "50% 100%" + imageZoom 1.3 = giữ mép dưới, cắt bớt phía trên.
   */
  imageZoom?: number;
  /** Lời đọc (để thu giọng / đưa vào TTS). Không hiển thị trên màn hình. */
  narration: string;
};

export type HookScene = SceneBase & {
  type: 'hook';
  headline: string;
};

export type TitleScene = SceneBase & {
  type: 'title';
  headline: string;
  /** Dòng phụ trên nền vàng */
  sub: string;
  /** Giây dòng phụ bật vào */
  subAt: number;
};

export type ExplainPhrase = {
  /** Một cụm trong hộp giải thích; kết thúc bằng \n nếu muốn xuống dòng sau cụm */
  text: string;
  /** Giây cụm này bắt đầu được đọc → sáng lên */
  at: number;
};

export type SignScene = SceneBase & {
  type: 'sign';
  /** Số thứ tự hiện trên huy hiệu 「サイン1」 */
  number: number;
  headline: string;
  /** Giây chữ chính bật vào (mặc định: start + 0.35) */
  headlineAt?: number;
  explain: ExplainPhrase[];
};

export type CheckItem = {
  /** Một dòng của bảng ✔ (tên ngắn của một dấu hiệu) */
  text: string;
  /** Giây dấu ✔ bật vào */
  at: number;
};

/** Bảng đánh dấu ✔: nhắc lại các dấu hiệu, mỗi mục bật vào khi được đọc. */
export type CheckScene = SceneBase & {
  type: 'check';
  headline: string;
  items: CheckItem[];
};

export type Scene = HookScene | TitleScene | SignScene | CheckScene;

type Opt<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type Loose<T extends SceneBase> = Opt<T, 'start' | 'end' | 'narration'>;
/** Cảnh như viết trong file này: các mốc thời gian được phép bỏ trống (src/timeline.ts điền). */
export type SceneInput =
  | Loose<HookScene>
  | Opt<Loose<TitleScene>, 'subAt'>
  | (Omit<Loose<SignScene>, 'explain'> & { explain: Opt<ExplainPhrase, 'at'>[] })
  | (Omit<Loose<CheckScene>, 'items'> & { items: Opt<CheckItem, 'at'>[] });

export type VideoScript = {
  /** Số dấu hiệu của cả video (số chấm tiến độ) */
  totalSigns: number;
  /** Dòng nguồn nhỏ dưới mỗi cảnh */
  source: string;
  /**
   * File giọng đọc trong public/ (vd 'voice.mp3'). Để null khi chưa có.
   * Xem README mục "Thêm giọng đọc".
   */
  voiceFile: string | null;
  /** Âm lượng giọng đọc và hiệu ứng (0–1) */
  voiceVolume: number;
  sfxVolume: number;
  scenes: Scene[];
};

export type ScriptInput = Omit<VideoScript, 'scenes'> & { scenes: SceneInput[] };

export const script: ScriptInput = {
  totalSigns: 2,
  source: '出典:厚生労働省「健康づくりのための睡眠ガイド2023」',
  voiceFile: null,
  voiceVolume: 1,
  sfxVolume: 0.55,

  scenes: [
    {
      type: 'hook',
      id: 'hook',
      lines: [0],
      image: 'images/hook.jpg',
      imageQuery: ['web:pexels asian woman tired rubbing eyes => an Asian woman rubbing her tired eyes, photograph'],
      imagePosition: '50% 100%',
      imageZoom: 1.15,
      headline: 'その眠気、\n{ただの疲れ}\nじゃないかも…?',
    },
    {
      type: 'title',
      id: 'title',
      lines: [1, 2],
      image: 'images/title.jpg',
      imageQuery: ['web:眠れない 夜 ベッド 女性 フリー写真素材 => an Asian woman lying awake in bed at night, photograph'],
      imagePosition: '50% 100%',
      imageZoom: 1.18,
      headline: '{睡眠不足}の\nサイン',
      sub: 'あなたはいくつ当てはまる?',
    },
    {
      type: 'sign',
      id: 'sign1',
      number: 1,
      lines: [3, 4, 5],
      image: 'images/sign1.jpg',
      images: [{ src: 'images/title.jpg', position: '50% 100%', zoom: 1.18 }],
      imageQuery: ['web:pexels asian woman sleeping in bed morning sunlight => an Asian person sleeping in bed in a bright sunlit bedroom, photograph'],
      imagePosition: '50% 30%',
      headline: '休日に{長く}\n{寝て}しまう',
      explain: [{ text: 'この“寝だめ”は、\n' }, { text: '慢性的な睡眠不足の' }, { text: 'サイン' }],
    },
    {
      type: 'sign',
      id: 'sign2',
      number: 2,
      lines: [6, 7, 8],
      image: 'images/sign2.jpg',
      imageQuery: ['web:pexels asian office worker sleepy at desk laptop => an Asian office worker dozing at a desk with a laptop, photograph'],
      imagePosition: '50% 35%',
      headline: '日中に{強い}\n{眠気}がある',
      explain: [{ text: '強い眠気が続くときは\n' }, { text: '医療機関に相談を' }],
    },
    {
      type: 'check',
      id: 'check',
      lines: [9, 10],
      image: 'images/hook.jpg',
      imagePosition: '50% 100%',
      imageZoom: 1.15,
      headline: 'あなたは{いくつ}?',
      items: [{ text: '休日の寝だめ' }, { text: '日中の強い眠気' }],
    },
    {
      type: 'title',
      id: 'ending',
      lines: [11],
      image: 'images/sign1.jpg',
      imagePosition: '50% 30%',
      headline: '続くときは\n{早めに相談}を',
      sub: '医療機関に相談してください',
    },
  ],
};

