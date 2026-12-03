// 「月面宙返り」の塚原光男さん死去 78歳 五輪金5個（2026年12月3日）— kênh 10. Tin thể thao, phiếu #51.
// Khung `ClipFrame`. Hook theo luật kênh 10: nhà thi đấu + 塚原光男 (ảnh スポニチ) tách nền. Ảnh xác định theo chú thích
// của 産経 (ミュンヘン月面宙返り, 2018福井国体) và 時事 (モントリオール表彰式, 1971年NHK杯).
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './tsukahara.timing.json';
import { ClipFrame, ClipShot, V } from '../clipframe';
import { F } from '../frame';
import { Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `tsukahara/${n}`;

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, '78歳'), still: P('hook'), focus: [0.6, 0.3], zoom: [1.0, 1.08], badge: '塚原光男さん', side: 'left' },
  { from: at(0, '78歳'), to: s(1), still: P('portrait'), focus: [0.5, 0.25], badge: '塚原光男さん（78）' },
  { from: s(1), to: s(2), still: P('nhk'), focus: [0.55, 0.3], badge: '塚原光男さん（資料写真）' },
  { from: s(2), to: s(3), still: P('young'), focus: [0.5, 0.25], badge: '1971年 NHK杯（資料写真）' },
  { from: s(3), to: s(4), still: P('bar'), focus: [0.5, 0.3], badge: '現役時代の塚原さん（資料写真）' },
  { from: s(4), to: s(5), still: P('munich'), focus: [0.45, 0.35], badge: '1972年 ミュンヘン五輪 鉄棒' },
  { from: s(5), to: s(6), still: P('moonsault'), focus: [0.5, 0.35], badge: '月面宙返り（ムーンサルト）' },
  { from: s(6), to: s(7), still: P('montreal'), focus: [0.45, 0.3], badge: '1976年 モントリオール五輪 鉄棒' },
  { from: s(7), to: s(8), still: P('club'), focus: [0.5, 0.3], badge: '朝日生命体操クラブ（資料写真）' },
  { from: s(8), to: at(8, '日本初'), still: P('athens'), focus: [0.5, 0.35], badge: '2004年 アテネ五輪 団体総合' },
  { from: at(8, '日本初'), to: s(9), still: P('oyako'), focus: [0.5, 0.3], badge: '直也さん（左）と光男さん（資料写真）' },
  { from: s(9), to: 999, still: P('fukui'), focus: [0.5, 0.15], badge: '2018年 福井国体（資料写真）' },
];

const HEADLINE = [
  '「{月面宙返り}」の',
  '{塚原光男}さん死去 78歳',
  '五輪で{金メダル5個}',
  '日本初の{親子金メダリスト}',
];
const SOURCES = '出典：日刊スポーツ・スポーツ報知・スポニチ・時事通信（2026年12月3日）';
const HOT = ['月面宙返り', '5つの金メダル', '塚原光男', '78歳', 'がん', '1968年', '金メダル', 'ツカハラ跳び', '世界に衝撃', 'ムーンサルト', '9個', '千恵子さん', '直也さん', '親子金メダリスト', '体操ニッポン'];

export const Tsukahara: React.FC = () => (
  <>
    <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" tag="スポーツ" />
    <Sequence from={0} durationInFrames={F(at(0, '78歳'))} layout="none">
      <Stamp text="五輪金メダル5個" x={30} y={V.y + 430} size={60} angle={-6} />
    </Sequence>
    <Sequence from={F(at(4, '「月面'))} durationInFrames={F(s(5) - at(4, '「月面'))} layout="none">
      <Stamp text="月面宙返り" x={40} y={V.y + 180} size={80} angle={-6} />
    </Sequence>
    <Sequence from={F(at(8, '日本初'))} durationInFrames={F(s(9) - at(8, '日本初'))} layout="none">
      <Stamp text="日本初の親子金" x={40} y={V.y + 450} size={66} angle={-5} />
    </Sequence>
  </>
);
