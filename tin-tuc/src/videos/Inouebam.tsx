// 井上尚弥vsバム交渉、井上陣営「書面で600万ドル提示」（2026年12月1〜2日）— kênh 10. Tin thể thao, phiếu #40.
// Khung `ClipFrame` (hình ở trên, tiêu đề dưới). Hook theo luật kênh 10: võ đài Tokyo Dome + 井上尚弥 tách nền.
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './inouebam.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `inouebam/${n}`;

const SHOTS: ClipShot[] = [
  // ── Hook: võ đài Tokyo Dome + 井上尚弥 tách nền ──
  { from: 0, to: at(0, '相手の'), still: P('hook'), focus: [0.6, 0.3], zoom: [1.0, 1.08], badge: '井上尚弥（33）', side: 'left' },
  { from: at(0, '相手の'), to: s(1), still: P('belts'), focus: [0.6, 0.3], badge: 'スーパーバンタム級4団体統一王者' },
  { from: s(1), to: s(2), still: P('dome'), focus: [0.5, 0.5], badge: '東京ドーム（資料写真）' },
  // ── Bam ──
  { from: s(2), to: at(2, '井上選手と'), still: P('bam'), focus: [0.5, 0.3], badge: 'バム・ロドリゲス（26）' },
  { from: at(2, '井上選手と'), to: s(3), still: P('bam2'), focus: [0.5, 0.3], badge: '24戦全勝（資料写真）' },
  // ── Hai bên đáp trả ──
  { from: s(3), to: s(4), still: P('hearn'), focus: [0.5, 0.3], badge: 'マッチルーム エディ・ハーン氏' },
  { from: s(4), to: s(5), still: P('crowd'), focus: [0.5, 0.5], badge: '東京ドーム（資料写真）' },
  { from: s(5), to: at(5, '彼のキャリア'), still: P('kaiken'), focus: [0.6, 0.3], badge: '井上陣営' },
  { from: at(5, '彼のキャリア'), to: s(6), still: P('bam'), focus: [0.5, 0.25], zoom: [1.15, 1.02], badge: 'キャリア最高額は300万ドル' },
  { from: s(6), to: s(7), still: P('hearn2'), focus: [0.5, 0.18], badge: 'エディ・ハーン氏' },
  { from: s(7), to: s(8), still: P('ring'), focus: [0.5, 0.5], badge: '東京ドーム（資料写真）' },
  { from: s(8), to: 999, still: P('corner'), focus: [0.5, 0.2], badge: '来年3月にリングへ' },
];

const HEADLINE = [
  '{井上尚弥}vsバム交渉',
  '井上陣営「書面で{600万ドル}」',
  'バム陣営は「{興行収入の10％}」',
  '来年3月 {東京ドーム}で計画',
];
const SOURCES = '出典：RONSPO・スポーティングニュース・サンスポ・東スポ（2026年12月1〜2日）';
const HOT = ['井上尚弥', '9億5000万円', '2倍', '東京ドーム', '24戦全勝', '階級を一つ上げる', 'まったく話にならない', '興行収入の10％', '600万ドル', '300万ドル', '1＋1は2だ', '24時間', '少なくなっている', '3月'];

export const Inouebam: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" tag="スポーツ" />
    <Sequence from={0} durationInFrames={F(at(0, '相手の'))} layout="none">
      <Stamp text="9億5000万円" x={40} y={V.y + 180} size={84} angle={-6} />
    </Sequence>
    <Sequence from={F(at(4, '10％'))} durationInFrames={F(s(5) - at(4, '10％'))} layout="none">
      <Stamp text="興行収入の10％" x={40} y={V.y + 470} size={72} angle={-5} tone="ink" />
    </Sequence>
    <Sequence from={F(at(5, '600万ドル'))} durationInFrames={F(at(5, '彼のキャリア') - at(5, '600万ドル'))} layout="none">
      <Stamp text="600万ドル" x={590} y={V.y + 420} size={80} angle={6} />
    </Sequence>
    <Sequence from={F(at(5, '1＋1'))} durationInFrames={F(s(6) - at(5, '1＋1'))} layout="none">
      <Stamp text="1＋1＝2" x={560} y={V.y + 470} size={84} angle={6} tone="ink" />
    </Sequence>
  </>
);
