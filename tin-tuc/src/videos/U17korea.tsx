// 「31位のくせに」と皮肉られたU-17日本代表、韓国に3-0（2026年12月1日）— kênh 10. Tin thể thao, phiếu #45.
// Khung `ClipFrame`. Hook theo luật kênh 10: sân vận động ở Qatar + ba cầu thủ U-17 Nhật ăn mừng đã tách nền.
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './u17korea.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `u17korea/${n}`;

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, 'ワールドカップ'), still: P('hook'), focus: [0.55, 0.35], zoom: [1.0, 1.08], badge: 'U-17日本代表', side: 'left' },
  { from: at(0, 'ワールドカップ'), to: s(1), still: P('team'), focus: [0.5, 0.6], badge: '試合後の日本代表' },
  { from: s(1), to: s(2), still: P('match'), focus: [0.5, 0.4], badge: 'U-17ワールドカップ 日本対韓国' },
  { from: s(2), to: s(3), still: P('honduras'), focus: [0.5, 0.35], badge: 'グループリーグ最終戦' },
  { from: s(3), to: s(4), still: P('korea'), focus: [0.5, 0.4], badge: 'U-17韓国代表' },
  { from: s(4), to: s(5), still: P('teams'), focus: [0.5, 0.5], badge: '試合前の韓国メディア' },
  { from: s(5), to: s(6), still: P('goal'), focus: [0.5, 0.35], badge: '前半25分 先制' },
  { from: s(6), to: s(7), still: P('action'), focus: [0.5, 0.35], badge: '後半に2点を追加' },
  { from: s(7), to: s(8), still: P('korea2'), focus: [0.5, 0.35], badge: 'スポーツ朝鮮' },
  { from: s(8), to: s(9), still: P('korea3'), focus: [0.5, 0.4], badge: '敗れた韓国' },
  { from: s(9), to: s(10), still: P('match'), focus: [0.6, 0.45], zoom: [1.2, 1.05], badge: '日本対韓国' },
  { from: s(10), to: 999, still: P('lineup'), focus: [0.5, 0.4], badge: '次戦 コロンビア（5日午前1時）' },
];

const HEADLINE = [
  '韓国メディアに「{31位のくせに}」',
  'U-17日本代表が',
  '日韓戦で{3対0}の完勝',
  '次は{コロンビア}と再戦',
];
const SOURCES = '出典：フットボールチャンネル・高校サッカードットコム・サッカーキング・超WORLDサッカー（2026年12月1〜2日）';
const HOT = ['31位のくせに', '3対0', '2連敗', '7点', '31位', '3戦全勝', '2位', '勢いでは韓国が優勢だ', 'ヘディング', '日本は強かった', '答えのない韓国サッカー', '無意味なパス', 'コロンビア'];

export const U17korea: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" tag="スポーツ" />
    <Sequence from={0} durationInFrames={F(at(0, 'ワールドカップ'))} layout="none">
      <Stamp text="「31位のくせに」" x={560} y={V.y + 24} size={54} angle={4} tone="ink" />
    </Sequence>
    <Sequence from={F(at(0, '3対0'))} durationInFrames={F(s(1) - at(0, '3対0'))} layout="none">
      <Stamp text="3対0" x={40} y={V.y + 180} size={100} angle={-6} />
    </Sequence>
  </>
);
