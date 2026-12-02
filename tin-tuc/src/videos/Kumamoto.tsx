// 大の里、豊昇龍らが熊本城で献花 被災の義ノ富士「早い復旧復興を」（2026年12月2日）— kênh 10. Tin thể thao, phiếu #46.
// Khung `ClipFrame`. Hook theo luật kênh 10: thành Kumamoto + 横綱大の里 ôm hoa đã tách nền (ảnh 産経: 「熊本城天守閣前広場で献花する大の里」).
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './kumamoto.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `kumamoto/${n}`;

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, '花を手向け'), still: P('hook'), focus: [0.6, 0.3], zoom: [1.0, 1.08], badge: '熊本城（熊本市）', side: 'left' },
  { from: at(0, '花を手向け'), to: s(1), still: P('bow'), focus: [0.5, 0.3], badge: '献花する横綱 大の里' },
  { from: s(1), to: s(2), still: P('line'), focus: [0.5, 0.45], badge: '熊本城天守閣前広場' },
  { from: s(2), to: s(3), still: P('yoshitalk'), focus: [0.5, 0.3], badge: '小結 義ノ富士（宇土市出身）' },
  { from: s(3), to: s(4), still: P('uto'), focus: [0.5, 0.5], badge: '宇土市（2026年7月の地震）' },
  { from: s(4), to: s(5), still: P('uto2'), focus: [0.5, 0.5], badge: '宇土市' },
  { from: s(5), to: s(6), still: P('shelter'), focus: [0.55, 0.3], badge: '宇土市の避難所（11月24日）' },
  { from: s(6), to: s(7), still: P('shikishi'), focus: [0.5, 0.3], badge: '即席の色紙にサイン' },
  { from: s(7), to: s(8), still: P('gekirei'), focus: [0.5, 0.0], badge: '義ノ富士（資料写真）' },
  { from: s(8), to: s(9), still: P('dohyoiri'), focus: [0.6, 0.35], badge: '冬巡業 熊本場所' },
  { from: s(9), to: s(10), still: P('castle'), focus: [0.5, 0.4], badge: '熊本城' },
  { from: s(10), to: 999, still: P('onosato'), focus: [0.5, 0.2], badge: '横綱 大の里' },
];

const HEADLINE = [
  '{大の里}・{豊昇龍}らが',
  '熊本城で献花',
  '被災した{義ノ富士}',
  '「早い{復旧復興}を」',
];
const SOURCES = '出典：共同通信・KAB熊本朝日放送・RKK熊本放送・デイリースポーツ・産経新聞（2026年11月24日〜12月2日）';
const HOT = ['大の里', '豊昇龍', '熊本城', '8人', '義ノ富士', '宇土市', '7月の地震', '震度6強', '10年前', '34人', '一緒に頑張っていきましょう', '即席の色紙', 'きょうの今聞いたもんだけん', '早い復旧復興', '語り継いでいく', '1000万円', '熊本城が似合います'];

export const Kumamoto: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" tag="スポーツ" />
    <Sequence from={0} durationInFrames={F(at(0, '花を手向け'))} layout="none">
      <Stamp text="熊本城で献花" x={40} y={V.y + 180} size={76} angle={-6} />
    </Sequence>
    <Sequence from={F(at(4, '震度6強'))} durationInFrames={F(s(5) - at(4, '震度6強'))} layout="none">
      <Stamp text="震度6強" x={40} y={V.y + 180} size={90} angle={-6} />
    </Sequence>
  </>
);
