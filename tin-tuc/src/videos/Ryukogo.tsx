// りくりゅうが流行語年間大賞、フィギュア界から20年ぶり（2026年12月1日）— kênh 10. Tin thể thao, phiếu #37.
// Khung `ClipFrame` (hình ở trên, tiêu đề to ở dưới; chủ kênh, 2/12/2026: "dùng khung mới của kênh tin xã hội ấy").
// Hook theo luật kênh 10: sân băng Olympic Milano + hai người ở lễ trao giải đã tách nền (`scripts/hook.py --size 1620x1143`).
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './ryukogo.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `ryukogo/${n}`;

const SHOTS: ClipShot[] = [
  // ── Hook: sân Olympic Milano + りくりゅう tách nền ──
  { from: 0, to: at(0, '年間大賞'), still: P('hook'), focus: [0.55, 0.3], zoom: [1.0, 1.08], badge: '新語・流行語大賞 2026', side: 'left' },
  { from: at(0, '年間大賞'), to: s(1), still: P('kaijo'), focus: [0.55, 0.3], badge: '東京・表彰式' },
  // ── 20 năm sau イナバウアー ──
  { from: s(1), to: s(2), still: P('inabauer'), focus: [0.5, 0.45], badge: '2006年 トリノ五輪 荒川静香さん' },
  { from: s(2), to: s(3), still: P('pose'), focus: [0.5, 0.06], badge: '三浦璃来さん（24）・木原龍一さん（34）' },
  // ── Olympic ──
  { from: s(3), to: at(3, 'フリー'), still: P('free'), focus: [0.5, 0.35], badge: 'ミラノ・コルティナ五輪' },
  { from: at(3, 'フリー'), to: at(3, '金メダル'), still: P('kisscry'), focus: [0.5, 0.35], badge: 'フリー 世界歴代最高得点' },
  { from: at(3, '金メダル'), to: s(4), still: P('medal'), focus: [0.5, 0.35], badge: '日本のペア初の金メダル' },
  { from: s(4), to: s(5), still: P('intai'), focus: [0.6, 0.35], badge: '4月 引退会見' },
  // ── Lễ trao giải ──
  { from: s(5), to: s(6), still: P('speech'), focus: [0.6, 0.28], badge: '12月1日 表彰式' },
  { from: s(6), to: at(6, '「璃来ちゃん'), still: P('early'), focus: [0.5, 0.35], badge: 'ペアを組んだころ（資料写真）' },
  { from: at(6, '「璃来ちゃん'), to: s(7), still: P('hug'), focus: [0.5, 0.35], badge: 'ミラノ・コルティナ五輪' },
  { from: s(7), to: s(8), still: P('laugh'), focus: [0.5, 0.3], badge: '表彰式' },
  { from: s(8), to: s(9), still: P('top10'), focus: [0.5, 0.55], zoom: [1.0, 1.12], badge: 'トップテンの受賞者' },
  { from: s(9), to: 999, still: P('spiral'), focus: [0.5, 0.45], badge: 'ペア競技' },
];

const HEADLINE = [
  '{りくりゅう}が',
  '2026年の{流行語年間大賞}に',
  'フィギュア界から',
  '「イナバウアー」以来{20年ぶり}',
];
const SOURCES = '出典：スポーツ報知・スポニチ・テレ朝ANN・東スポ・時事通信（2026年12月1日）';
const HOT = ['りくりゅう', '年間大賞', 'イナバウアー', '20年ぶり', '三浦璃来', '木原龍一', '5位から逆転', '世界歴代最高得点', '初めての金メダル', '現役引退', '今年1番の驚き', '引退していた', '金メダルは絶対になかった', 'おめでとう', '笑い', 'AI暴走', '酷暑日', 'ペア競技を広めていきたい'];

export const Ryukogo: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" tag="スポーツ" />
    {/* tem: con số chính từ khung hình đầu, rồi theo giọng đọc */}
    <Sequence from={0} durationInFrames={F(at(0, '年間大賞'))} layout="none">
      <Stamp text="年間大賞" x={40} y={V.y + 180} size={92} angle={-6} />
    </Sequence>
    <Sequence from={F(at(1, '20年ぶり'))} durationInFrames={F(s(2) - at(1, '20年ぶり'))} layout="none">
      <Stamp text="20年ぶり" x={600} y={V.y + 470} size={92} angle={6} />
    </Sequence>
    <Sequence from={F(at(3, '金メダル'))} durationInFrames={F(s(4) - at(3, '金メダル'))} layout="none">
      <Stamp text="日本ペア初の金" x={40} y={V.y + 470} size={70} angle={-5} tone="ink" />
    </Sequence>
    <Sequence from={F(at(7, '「おめでとう」'))} durationInFrames={F(s(8) - at(7, '「おめでとう」'))} layout="none">
      <Stamp text="「おめでとう」" x={40} y={V.y + 470} size={70} angle={-5} />
    </Sequence>
  </>
);
