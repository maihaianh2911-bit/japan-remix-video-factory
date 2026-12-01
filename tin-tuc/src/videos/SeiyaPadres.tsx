// 鈴木誠也、パドレスと5年総額約175億円で合意（米メディア報道 2026年11月29日、日本時間30日）。スポーツのニュース。
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './seiya-padres.timing.json';
import { F, NewsFrame, Shot } from '../frame';
import { BigNumber, C, Card, Clipping, Headline, K, Label, Reporter, SERIF, Stamp, VSBars } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const I = (n: string) => `seiya-padres/${n}.jpg`;
const US = 'NHK・デイリースポーツ・中日スポーツ（2026年11月30日）';

const SHOTS: Shot[] = [
  // ── Hook: ảnh 鈴木誠也 + tem 「5年175億円」 từ khung hình đầu ──
  {
    from: 0, to: s(1), src: 'SRC_HOOK',
    draw: (d) => (
      <Sequence from={-10} layout="none">
        <Clipping src={I('hook')} dur={d + 10} caption="鈴木誠也 パドレスと合意" angle={-2} zoom={[1.0, 1.1]} focus={[0.5, 0.3]} />
        <Stamp text="5年175億円" x={360} y={K.y + 40} size={100} angle={6} />
        <Sequence from={F(at(0, '合意')) + 4} layout="none">
          <Stamp text="米メディア" x={60} y={K.y + 600} size={76} angle={-6} />
        </Sequence>
      </Sequence>
    ),
  },
  // ── Hợp đồng ──
  {
    from: s(1), to: s(2), src: US,
    draw: () => (
      <Card>
        <Label text="契約の内容（米メディア）" top={100} />
        <Headline text={'5年\n{1億1000万ドル}'} size={110} top={230} />
        <Sequence from={F(at(1, '身体検査') - s(1))}>
          <Stamp text="正式発表はまだ" x={170} y={620} size={70} angle={-5} />
        </Sequence>
      </Card>
    ),
  },
  {
    from: s(2), to: s(3), src: 'SRC_CUBS',
    draw: (d) => (
      <>
        <Clipping src={I('cubs')} dur={d} caption="カブスの1年約37億円を断る" angle={1.5} focus={[0.5, 0.3]} />
        <Sequence from={F(at(2, 'フリーエージェント') - s(2))}>
          <Stamp text="FA" x={640} y={K.y + 60} size={110} angle={8} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(3), to: at(3, '今回'), src: 'SRC_2022',
    draw: (d) => <Clipping src={I('y2022')} dur={d} caption="2022年 広島からカブスへ" angle={-1.5} focus={[0.5, 0.3]} />,
  },
  {
    from: at(3, '今回'), to: s(4), src: US,
    draw: (d) => (
      <Card>
        <VSBars a={{ label: '2022年 カブス', value: 8500 }} b={{ label: '今回 パドレス', value: 11000 }} dur={d} unit="万ドル" />
      </Card>
    ),
  },
  // ── Thành tích mùa này ──
  {
    from: s(4), to: s(5), src: 'SRC_BAT',
    draw: (d) => (
      <>
        <Clipping src={I('bat')} dur={d} caption="今シーズン（2026年）" angle={1.5} focus={[0.5, 0.35]} />
        <Sequence from={F(at(4, '26') - s(4))}>
          <Stamp text="26本塁打" x={430} y={K.y + 40} size={84} angle={6} />
        </Sequence>
        <Sequence from={F(at(4, '86') - s(4))}>
          <Stamp text="86打点" x={80} y={K.y + 560} size={84} angle={-6} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(5), to: s(6), src: 'SRC_PETCO',
    draw: (d) => (
      <>
        <Clipping src={I('petco')} dur={d} caption="パドレスの本拠地 ペトコ・パーク" angle={-1.5} />
        <Sequence from={F(at(5, '2022') - s(5))}>
          <Stamp text="2022年にも獲得狙う" x={110} y={K.y + 50} size={66} angle={-5} />
        </Sequence>
      </>
    ),
  },
  // ── Lockout ──
  {
    from: s(6), to: s(7), src: US,
    draw: () => (
      <Card>
        <Label text="大リーグの労使協定" top={90} />
        <Headline text={'12月1日に期限\n{ロックアウト}なら\n契約できず'} size={92} top={210} />
        <Reporter x={620} y={500} mood="point" scale={0.8} />
      </Card>
    ),
  },
  {
    from: s(7), to: s(8), src: US,
    draw: () => (
      <Card>
        <Label text="パドレスがその直前に合意" top={110} />
        <BigNumber to={5} unit="人" sub="鈴木選手を含めて次々に" top={290} size={260} dur={16} />
      </Card>
    ),
  },
  // ── Cầu thủ Nhật ở Padres ──
  {
    from: s(8), to: at(8, 'ダルビッシュ'), src: 'SRC_MATSUI',
    draw: (d) => <Clipping src={I('matsui')} dur={d} caption="パドレス 松井裕樹投手" angle={1.5} focus={[0.5, 0.3]} />,
  },
  {
    from: at(8, 'ダルビッシュ'), to: s(9), src: 'SRC_DARVISH',
    draw: (d) => <Clipping src={I('darvish')} dur={d} caption="ダルビッシュ有投手 ひじの手術から復帰めざす" angle={-1.5} focus={[0.5, 0.3]} />,
  },
  // ── Dodgers ──
  {
    from: s(9), to: s(10), src: 'SRC_DODGERS',
    draw: (d) => (
      <>
        <Clipping src={I('dodgers')} dur={d} caption="ドジャース 大谷・山本・佐々木" angle={1.5} focus={[0.5, 0.3]} />
        <Sequence from={F(at(9, 'ライバル') - s(9))}>
          <Stamp text="同じ地区" x={500} y={K.y + 40} size={96} angle={6} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(10), to: 999, src: 'MLB（2023年からの日程）',
    draw: () => (
      <Card>
        <Label text="同じ地区のチームとは1シーズンに" top={110} />
        <BigNumber to={13} unit="試合" sub="パドレス 対 ドジャース" top={290} size={260} dur={16} />
      </Card>
    ),
  },
];

const HOT = ['鈴木誠也', 'パドレス', '175億円', '1億1000万ドル', '37億円', '8500万ドル', '2500万ドル', '26本', '86打点', '2022年', '12月1日', 'ロックアウト', '5人', '松井裕樹', 'ダルビッシュ有', '大谷翔平', '山本由伸', '佐々木朗希', 'ドジャース', '13試合'];

export const SeiyaPadres: React.FC = () => (
  <NewsFrame
    title={'鈴木誠也 パドレスと\n{5年175億円}で合意'}
    tag="野球"
    date="2026年11月30日"
    time={time}
    shots={SHOTS}
    hot={HOT}
    glyphs="鈴木誠也パドレスと年億円で合意米メディア契約の内容万ドル正式発表はまだカブスの約を断るFA広島からへ今回今シーズン本塁打打点本拠地ペトコ・パーク獲得狙う大リーグ労使協定月日に期限ロックアウトなら契約できずがその直前人選手を含めて次々松井裕樹投手ダルビッシュ有ひじ手術復帰めざすドジャース大谷山本佐々木同じ地区チームとは1シーズンに試合対日程からのNHKデイリースポーツ中日（）・"
  />
);
