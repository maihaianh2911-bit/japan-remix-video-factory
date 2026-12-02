/**
 * 「こたつで寝て指を失った 冬の低温やけど」 (stories/teion, issue #42, 03/12/2026): kịch bản Claude viết, 17 tranh vuông có chữ
 * tiếng Nhật chủ kênh làm bằng ChatGPT; ba câu dài hơn 6 giây có hai tranh (`then`), bác sĩ của kênh đứng góc dưới.
 */
import type { ScriptInput } from '../script';

const img = (n: number) => `images/teion/${String(n).padStart(2, '0')}.jpg`;

const card = (line: number, n: number, keywords: string[], then?: { n: number; from: string }) => ({
  type: 'card' as const,
  id: `card${String(n).padStart(2, '0')}`,
  lines: [line],
  image: img(n),
  keywords,
  then: then ? [{ image: img(then.n), from: then.from }] : undefined,
});

export const script: ScriptInput = {
  totalSigns: 0,
  source: '',
  voiceFile: null,
  voiceVolume: 1,
  sfxVolume: 0.55,
  presenter: 'images/doctor.png',
  scenes: [
    card(0, 1, ['足の指を2本、切断']),
    card(1, 2, ['足の指から血が出て']),
    card(2, 3, ['低温やけど']),
    card(3, 4, ['44度', '3時間から4時間', '46度', '30分から1時間'], { n: 5, from: '46度なら' }),
    card(4, 6, ['湯たんぽ', '使い捨てカイロ', '電気毛布', 'こたつ'], { n: 7, from: '電気毛布' }),
    card(5, 8, ['見た目']),
    card(6, 9, ['皮膚の移植']),
    card(7, 10, ['お年寄りと糖尿病の人'], { n: 11, from: '熱さや痛み' }),
    card(8, 12, ['温め続けない']),
    card(9, 13, ['外に出す']),
    card(10, 14, ['スイッチを切る']),
    card(11, 15, ['寝るときには使わない']),
    card(12, 16, ['うたた寝をしない']),
    card(13, 17, ['皮膚科を受診']),
  ],
};
