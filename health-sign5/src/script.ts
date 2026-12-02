/**
 * ─────────────────────────────────────────────────────────────
 *  CÁC KIỂU CẢNH CỦA KỊCH BẢN. Kịch bản của từng video nằm ở src/videos/<tên>.ts (từ 01/12/2026),
 *  tên trùng thư mục stories/<tên>/, khai trong src/videos/index.ts; scripts/build.sh <tên> chọn video.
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

/** Một câu đọc của cảnh tranh, với giờ thật của từng chữ (src/timing.json). */
export type SubLine = { text: string; start: number; chars: number[][] };

/**
 * Cảnh tranh (từ 01/12/2026, video アーシング): một tranh vuông có sẵn chữ (tiêu đề + chú thích do chủ kênh làm)
 * hiện nguyên vẹn ở giữa, trên nền mờ của chính nó; câu đọc chạy bên dưới làm phụ đề, sáng dần đúng lúc được đọc.
 */
export type CardScene = SceneBase & {
  type: 'card';
  /** Những cụm trong câu đọc tô vàng khi được đọc */
  keywords?: string[];
  subs: SubLine[];
  /** Các tranh của cảnh và giây mỗi tranh hiện ra (tranh đầu là `image`, lúc cảnh bắt đầu); src/timeline.ts điền */
  cards: { image: string; at: number }[];
};

/** Tranh thứ hai (thứ ba…) của một cảnh tranh: hiện ra khi giọng đọc tới cụm chữ `from` (phải có nguyên văn trong câu). */
export type ThenCard = { image: string; from: string };

export type Scene = HookScene | TitleScene | SignScene | CheckScene | CardScene;

type Opt<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type Loose<T extends SceneBase> = Opt<T, 'start' | 'end' | 'narration'>;
/** Cảnh như viết trong file này: các mốc thời gian được phép bỏ trống (src/timeline.ts điền). */
export type SceneInput =
  | Loose<HookScene>
  | Opt<Loose<TitleScene>, 'subAt'>
  | (Omit<Loose<SignScene>, 'explain'> & { explain: Opt<ExplainPhrase, 'at'>[] })
  | (Omit<Loose<CheckScene>, 'items'> & { items: Opt<CheckItem, 'at'>[] })
  | (Omit<Opt<Loose<CardScene>, 'subs'>, 'cards'> & { then?: ThenCard[] });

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
  /**
   * Ảnh người dẫn (nền trong suốt, trong public/) đứng ở góc dưới bên trái suốt video, như ông bác sĩ của video gốc
   * (từ 02/12/2026: bác sĩ của kênh, images/doctor.png). Có người dẫn thì cảnh tranh thu tranh nhỏ lại cho vừa.
   */
  presenter?: string;
  scenes: Scene[];
};

export type ScriptInput = Omit<VideoScript, 'scenes'> & { scenes: SceneInput[] };
