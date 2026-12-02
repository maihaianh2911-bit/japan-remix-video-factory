/**
 * 「最強の炎症止めは足の下に？アーシングの真相」 (stories/earthing, issue #36, 01/12/2026).
 * 15 tranh vuông có sẵn chữ tiếng Nhật (chủ kênh làm bằng ChatGPT từ tranh của video gốc), mỗi tranh một câu đọc.
 */
import type { ScriptInput } from '../script';

const card = (n: number, keywords: string[]) => ({
  type: 'card' as const,
  id: `card${String(n).padStart(2, '0')}`,
  lines: [n - 1],
  image: `images/earthing/${String(n).padStart(2, '0')}.jpg`,
  keywords,
});

export const script: ScriptInput = {
  totalSigns: 0,
  source: '',
  voiceFile: null,
  voiceVolume: 1,
  sfxVolume: 0.55,
  presenter: 'images/doctor.png',
  scenes: [
    card(1, ['最強の炎症止め', 'アーシング']),
    card(2, ['毎日はく靴']),
    card(3, ['慢性の炎症']),
    card(4, ['フリーラジカル', '電子を奪って']),
    card(5, ['地面からもらえばいい']),
    card(6, ['マイナスの電気']),
    card(7, ['電気を通しません']),
    card(8, ['体は変わるのか']),
    card(9, ['サーモグラフィー']),
    card(10, ['青く落ち着いた']),
    card(11, ['色だけで']),
    card(12, ['赤血球がほどけた']),
    card(13, ['たった10人']),
    card(14, ['答えは、まだ出ていません']),
    card(15, ['裸足を控え', '医療機関に相談']),
  ],
};
