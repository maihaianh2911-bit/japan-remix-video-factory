// 佐藤輝明がカブス入団会見、背番号はまだ空欄（2026年12月1日、日本時間）— kênh 10. Tin thể thao, issue #34
// Hook (chủ kênh, 1/12/2026: "kiểu 2 ổn đấy", "luôn mở kiểu này"): ảnh nền sân hợp với tin + người được nói tới đã tách nền.
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './satocubs.timing.json';
import { F, NewsFrame, Shot } from '../frame';
import { Card, Clipping, K, Stamp, VSBars } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const I = (n: string) => `satocubs/${n}.jpg`;
const SANKEI = '産経新聞（2026年12月1日）';

const SHOTS: Shot[] = [
  // ── Hook: sân Wrigley về đêm + 佐藤輝明 tách nền, tem 「6年190億円」 từ khung hình đầu ──
  {
    from: 0, to: at(0, '本拠地'), src: `${SANKEI}、背景：MLB.com`,
    draw: (d) => (
      <Sequence from={-10} layout="none">
        <Clipping src={I('hook')} dur={d + 10} angle={-2} zoom={[1.0, 1.1]} focus={[0.6, 0.3]} />
        <Stamp text="6年190億円" x={70} y={K.y + 600} size={92} angle={-6} />
        <Sequence from={F(at(0, 'カブス')) + 10} layout="none">
          <Stamp text="カブス入団" x={60} y={K.y + 60} size={70} angle={-5} tone="ink" />
        </Sequence>
      </Sequence>
    ),
  },
  {
    from: at(0, '本拠地'), to: s(1), src: SANKEI,
    draw: (d) => <Clipping src={I('kaiken')} dur={d} caption="本拠地リグリー・フィールドで会見" angle={1.5} focus={[0.3, 0.3]} />,
  },
  // ── Áo không số ──
  {
    from: s(1), to: at(1, 'SATO'), src: SANKEI,
    draw: (d) => <Clipping src={I('tewatashi')} dur={d} caption="手渡されたユニホーム" angle={-1.5} focus={[0.4, 0.3]} />,
  },
  {
    from: at(1, 'SATO'), to: s(2), src: SANKEI,
    draw: (d) => (
      <>
        <Clipping src={I('back')} dur={d} angle={1.5} focus={[0.3, 0.4]} />
        <Sequence from={F(at(1, '背番号') - at(1, 'SATO'))} layout="none">
          <Stamp text="背番号なし" x={90} y={K.y + 600} size={84} angle={-6} />
        </Sequence>
      </>
    ),
  },
  // ── Số 8: Hanshin → Ian Happ ──
  {
    from: s(2), to: at(2, 'カブスでは'), src: '中日スポーツ（資料写真）',
    draw: (d) => <Clipping src={I('hanshin8')} dur={d} caption="阪神時代の背番号「8」" angle={-1.5} focus={[0.5, 0.3]} />,
  },
  {
    from: at(2, 'カブスでは'), to: at(2, 'ハップ選手は今'), src: 'Chicago Tribune（資料写真）',
    draw: (d) => <Clipping src={I('happ')} dur={d} caption="カブスの8番 イアン・ハップ" angle={1.5} focus={[0.45, 0.35]} />,
  },
  {
    from: at(2, 'ハップ選手は今'), to: s(3), src: 'Yahoo!ニュース エキスパート（資料写真）',
    draw: (d) => (
      <>
        <Clipping src={I('happ-suzuki')} dur={d} caption="ハップは今オフ フリーエージェント" angle={-1.5} focus={[0.55, 0.4]} />
        <Sequence from={F(at(2, 'フリーエージェント') - at(2, 'ハップ選手は今'))} layout="none">
          <Stamp text="FA" x={640} y={K.y + 560} size={96} angle={6} tone="ink" />
        </Sequence>
      </>
    ),
  },
  // ── Lời Sato ──
  {
    from: s(3), to: s(4), src: SANKEI,
    draw: (d) => <Clipping src={I('talk')} dur={d} caption="「リスペクトを持ちながら」" angle={1.5} focus={[0.4, 0.35]} />,
  },
  {
    from: s(4), to: s(5), src: SANKEI,
    draw: (d) => <Clipping src={I('handshake')} dur={d} caption="「一番僕を必要としてくれている」" angle={-1.5} focus={[0.45, 0.35]} />,
  },
  // ── Hợp đồng: 吉田正尚 vs 佐藤輝明 ──
  {
    from: s(5), to: s(6), src: '中日スポーツ・スポーツニッポン（2026年11月）、吉田正尚は2022年の契約',
    draw: (d) => (
      <Card>
        <VSBars a={{ label: '吉田正尚（5年）', value: 9000, text: '9000万' }} b={{ label: '佐藤輝明（6年）', value: 12000, text: '1億2000万' }} dur={d} unit="ドル" />
        <Sequence from={F(at(5, '1億ドル') - s(5))}>
          <Stamp text="日本人野手 初の1億ドル超え" x={60} y={640} size={52} angle={-5} tone="ink" />
        </Sequence>
      </Card>
    ),
  },
  // ── 三冠王 ──
  {
    from: s(6), to: at(6, '阪神では'), src: 'スポーツニッポン（2026年4月）',
    draw: (d) => <Clipping src={I('crown-bat')} dur={d} caption="今季 39本・106打点" angle={1.5} focus={[0.6, 0.3]} />,
  },
  {
    from: at(6, '阪神では'), to: s(7), src: 'スポーツニッポン（2026年6月）',
    draw: (d) => (
      <>
        <Clipping src={I('crown')} dur={d} caption="阪神では40年ぶりの三冠王" angle={-1.5} focus={[0.5, 0.35]} />
        <Sequence from={F(at(6, '三冠王') - at(6, '阪神では'))} layout="none">
          <Stamp text="三冠王" x={80} y={K.y + 520} size={100} angle={-6} />
        </Sequence>
      </>
    ),
  },
  // ── Đồng đội PCA ──
  {
    from: s(7), to: at(7, 'クローアームストロング'), src: 'Sports Illustrated（資料写真）',
    draw: (d) => <Clipping src={I('pca-back')} dur={d} caption="大谷翔平を抑えてナ・リーグMVP" angle={1.5} focus={[0.5, 0.35]} />,
  },
  {
    from: at(7, 'クローアームストロング'), to: s(8), src: 'スポーツ報知（資料写真）',
    draw: (d) => (
      <>
        <Clipping src={I('pca')} dur={d} caption="クローアームストロング" angle={-1.5} focus={[0.4, 0.3]} />
        <Stamp text="2026年MVP" x={560} y={K.y + 560} size={70} angle={6} />
      </>
    ),
  },
  // ── Lockout, số áo chờ tới xuân ──
  {
    from: s(8), to: at(8, 'そうなれば'), src: 'Reddit r/chicago（資料写真）',
    draw: (d) => <Clipping src={I('snow')} dur={d} caption="日本時間2日にも ロックアウトへ" angle={1.5} focus={[0.5, 0.4]} />,
  },
  {
    from: at(8, 'そうなれば'), to: 999, src: SANKEI,
    draw: (d) => (
      <>
        <Clipping src={I('back2')} dur={d} caption="背番号の発表 春まで持ち越しも" angle={-1.5} focus={[0.3, 0.4]} />
        <Sequence from={F(at(8, '春まで') - at(8, 'そうなれば'))} layout="none">
          <Stamp text="背番号 未定" x={80} y={K.y + 560} size={76} angle={-6} />
        </Sequence>
      </>
    ),
  },
];

const HOT = ['190億円', 'カブス', 'SATO', '背番号', '8番', 'イアン・ハップ', 'フリーエージェント', 'リスペクト', '一番僕を必要', '1億2000万ドル', '9000万ドル', '1億ドル', '39本', '106打点', '40年ぶり', '三冠王', '大谷翔平', 'MVP', 'ロックアウト', '春まで'];

export const Satocubs: React.FC = () => (
  <NewsFrame
    time={time}
    shots={SHOTS}
    hot={HOT}
    glyphs={'6年190億円カブス入団背番号なし未定FA三冠王日本人野手初の1億ドル超え2026年MVP吉田正尚佐藤輝明（5年）（6年）9000万1億2000万ドル' + SHOTS.map((x) => x.src ?? '').join('') + '本拠地リグリー・フィールドで会見手渡されたユニホーム阪神時代の背番号「8」カブスの8番イアン・ハップハップは今オフフリーエージェント「リスペクトを持ちながら」「一番僕を必要としてくれている」今季39本・106打点阪神では40年ぶりの三冠王大谷翔平を抑えてナ・リーグMVPクローアームストロング日本時間2日にもロックアウトへ背番号の発表春まで持ち越しも'}
    title={'佐藤輝明 カブス入団会見\n背番号は{まだ空欄}'}
    tag="野球"
    date="2026年12月1日"
  />
);
