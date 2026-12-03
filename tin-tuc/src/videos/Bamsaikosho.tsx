// 井上尚弥戦にバム陣営「再交渉する価値がない」（報道 2026年12月3日）— kênh 10. Tin thể thao, phiếu #52.
// Khung `ClipFrame`. Hook theo luật kênh 10: võ đài + バム・ロドリゲス cầm các đai, tách nền.
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './bamsaikosho.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `bamsaikosho/${n}`;

const SHOTS: ClipShot[] = [
  { from: 0, to: s(1), still: P('hook'), focus: [0.6, 0.3], zoom: [1.0, 1.08], badge: 'バム・ロドリゲス（26）', side: 'left' },
  { from: s(1), to: s(2), still: P('garcia'), focus: [0.6, 0.3], badge: 'トレーナー ガルシア氏（右）' },
  { from: s(2), to: s(3), still: P('inoue'), focus: [0.5, 0.25], badge: '井上尚弥（資料写真）' },
  { from: s(3), to: s(4), still: P('garcia2'), focus: [0.35, 0.3], badge: 'ガルシア氏（左）とバム（資料写真）' },
  { from: s(4), to: s(5), still: P('bam'), focus: [0.5, 0.3], badge: 'バム・ロドリゲス（資料写真）' },
  { from: s(5), to: s(6), still: P('bam2'), focus: [0.5, 0.3], badge: 'バンタム級王者' },
  { from: s(6), to: s(7), still: P('inoue2'), focus: [0.5, 0.25], badge: '井上尚弥（資料写真）' },
  { from: s(7), to: s(8), still: P('crowd'), focus: [0.5, 0.5], badge: '東京ドーム（資料写真）' },
  { from: s(8), to: 999, still: P('inoue3'), focus: [0.5, 0.25], badge: '来年3月 東京で' },
];

const HEADLINE = [
  '{井上尚弥}戦の交渉に',
  'バム陣営',
  '「{再交渉する価値がない}」',
  '「{一生やらなくて結構}」',
];
const SOURCES = '出典：東京スポーツ・スポーツニッポン（2026年12月3日）';
const HOT = ['再交渉する価値がない', 'ガルシア', '600万ドル', '2倍', '倍にはならない', '急いではいない', '一生やらなくて結構', 'WBO王者', 'フェザー級', '実現の見込みが立たなくなった', '来年3月'];

export const Bamsaikosho: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" tag="スポーツ" />
    <Sequence from={0} durationInFrames={F(s(1))} layout="none">
      <Stamp text="「再交渉する価値がない」" x={30} y={V.y + 430} size={54} angle={-5} />
    </Sequence>
    <Sequence from={F(at(4, '「向こう'))} durationInFrames={F(s(5) - at(4, '「向こう'))} layout="none">
      <Stamp text="「一生やらなくて結構」" x={40} y={V.y + 450} size={56} angle={-5} tone="ink" />
    </Sequence>
  </>
);
