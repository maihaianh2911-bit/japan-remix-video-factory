/**
 * 「交通事故より危ない冬のお風呂」 (stories/ofuro, issue #41, 02/12/2026): kịch bản Claude viết theo kiểu video
 * アーシング, 15 tranh vuông có chữ tiếng Nhật chủ kênh làm bằng ChatGPT theo lời nhắc của Claude, bác sĩ của kênh đứng góc dưới.
 */
import type { ScriptInput } from '../script';

const card = (n: number, keywords: string[]) => ({
  type: 'card' as const,
  id: `card${String(n).padStart(2, '0')}`,
  lines: [n - 1],
  image: `images/ofuro/${String(n).padStart(2, '0')}.jpg`,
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
    card(1, ['交通事故の3倍以上', 'お風呂']),
    card(2, ['7000人あまり', '1月']),
    card(3, ['血圧が一気に上がります']),
    card(4, ['血圧が急に下がります']),
    card(5, ['ヒートショック']),
    card(6, ['お風呂の中の、熱中症']),
    card(7, ['体温がどんどん上がって']),
    card(8, ['湯船から出られなくなる']),
    card(9, ['拍子抜けするほど簡単']),
    card(10, ['脱衣所と浴室を暖めて']),
    card(11, ['41度以下', '10分まで']),
    card(12, ['ゆっくり立ち上がる']),
    card(13, ['食事のすぐ後', 'お酒を飲んだ後']),
    card(14, ['家族に一声']),
    card(15, ['かかりつけ医に相談']),
  ],
};
