// 東関東道でトレーラー横転相次ぐ ドラレコが捉えた瞬間 — kênh 11 Tin xã hội, phiếu #43.
// Vụ 14/11 ở 四街道市 (camera hành trình, phát ngày 2/12) và vụ 30/11 ở 佐倉市 (ống sắt rơi, xe buýt). Khung chung
// `ClipFrame`. Cảnh quay chủ kênh cung cấp, cắt bỏ hết logo, dải tiêu đề, phụ đề, nhãn của đài và quảng cáo; màu đậm hơn:
// public/clips/trailer/foot.mp4. Không ghi tên đài nào trên màn hình.
import React from 'react';
import { makeTime } from '../time';
import timing from './trailer.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';

const time = makeTime(timing);
const { s, at } = time;

const CLIP = {
  crash: [0.05, 6.1],    // camera hành trình: xe đầu kéo nghiêng, lật
  drive: [6.25, 11.2],   // camera hành trình: chạy trên cao tốc
  crash2: [11.35, 18.13],
  tip: [18.28, 24.87],
  smoke: [25.02, 29.8],  // bụi khói sau khi lật
  over: [29.95, 34.8],   // nhìn từ trên cao
  van: [34.95, 37.83],   // xe 7 chỗ hư hỏng
  jam: [37.98, 39.6],    // 佐倉: kẹt xe
  wide: [39.75, 42.8],   // 佐倉: xe đầu kéo lật, cảnh sát, xe buýt
  rescue: [42.95, 48.3],
  bus: [48.45, 54.33],
} as const;

const DASH = 'ドラレコ映像 千葉・四街道市';
const YOTSU = '東関東道 千葉・四街道市';
const SAKURA = '東関東道 千葉・佐倉市';

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, '後ろを'), clip: 'crash', badge: DASH },
  { from: at(0, '後ろを'), to: s(1), clip: 'smoke', badge: DASH },
  { from: s(1), to: at(1, '千葉県'), clip: 'drive', badge: '先月14日 正午ごろ' },
  { from: at(1, '千葉県'), to: s(2), clip: 'over', badge: YOTSU },
  { from: s(2), to: s(3), clip: 'crash2', badge: DASH },
  { from: s(3), to: s(4), clip: 'tip', badge: DASH },
  { from: s(4), to: s(5), clip: 'van', badge: YOTSU },
  { from: s(5), to: s(6), clip: 'over', badge: YOTSU },
  { from: s(6), to: s(7), clip: 'drive', badge: DASH },
  { from: s(7), to: at(7, '佐倉市'), clip: 'jam', badge: '先月30日 ' + SAKURA },
  { from: at(7, '佐倉市'), to: s(8), clip: 'wide', badge: SAKURA },
  { from: s(8), to: at(8, '成田空港'), clip: 'rescue', badge: SAKURA },
  { from: at(8, '成田空港'), to: s(9), clip: 'bus', badge: SAKURA },
  { from: s(9), to: 999, clip: 'wide', badge: SAKURA },
];

const HEADLINE = [
  '{東関東道}でトレーラー{横転}相次ぐ',
  'ドラレコが捉えた{横転の瞬間}',
  '{佐倉市}では鉄パイプが落下',
  '{高速バス}とぶつかり{4人けが}',
];
const SOURCES = '出典：報道各社（2026年11月14日〜12月2日）';
const HOT = ['トレーラー', '横転', 'ドライブレコーダー', '四街道市', '東関東道', 'ガードレール', '白いミニバン', '病院', '通報しなきゃ', '助けなきゃ', '佐倉市', '10メートル', '鉄パイプ', '18人', '成田空港', '4人', '原因'];

export const Trailer: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="clips/trailer/foot.mp4" clips={CLIP} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" />
);
