// カメラ仕掛け自宅を監視か 留守を狙った窃盗 愛知・津島市 — kênh 11 Tin xã hội, phiếu #44.
// Khung chung `ClipFrame`. Cảnh quay chủ kênh cung cấp, cắt bỏ hết logo, dải tiêu đề, phụ đề, chữ lớn và nhãn của đài;
// màu đậm hơn: public/clips/tsushima/foot.mp4. Mặt người đã được đài làm mờ / che; chủ nhà chỉ quay từ sau lưng.
// Không ghi tên đài nào trên màn hình.
import React from 'react';
import { makeTime } from '../time';
import timing from './tsushima.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';

const time = makeTime(timing);
const { s, at } = time;

const CLIP = {
  spray: [0.05, 4.53],      // camera an ninh: bị xịt sơn
  dark: [4.68, 6.37],       // hình tối đen
  gate: [6.52, 12.87],      // camera an ninh: cổng nhà
  runbag: [21.0, 26.85],    // camera khác: ôm túi bỏ chạy
  wall: [27.1, 35.4],       // camera trên tường nhà
  camclose: [35.6, 39.4],   // cận cảnh camera an ninh
  window: [48.92, 53.77],   // kính cửa sổ bị đập
  room: [53.92, 62.5],      // phòng bị lục tung
  bushes: [62.7, 70.9],     // bụi cây đối diện nhà
  bushcam: [71.2, 78.9],    // camera an ninh: kẻ trộm ở bụi cây
  son: [79.18, 86.57],      // con trai ra khỏi nhà (đã che mặt)
  dogs: [86.72, 93.57],     // chó trông nhà
  owner: [93.72, 102.6],    // chủ nhà (sau lưng)
  police: [102.75, 113.13], // camera an ninh: kẻ trộm bỏ chạy
} as const;

const PLACE = '愛知・津島市';
const CCTV = '家の防犯カメラ';

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, '住人'), clip: 'camclose', badge: PLACE },
  { from: at(0, '住人'), to: s(1), clip: 'bushes', badge: '家の向かいの木の茂み' },
  { from: s(1), to: s(2), clip: 'gate', badge: '先月30日 ' + PLACE },
  { from: s(2), to: at(2, '映像は'), clip: 'spray', badge: CCTV },
  { from: at(2, '映像は'), to: s(3), clip: 'dark', badge: CCTV },
  { from: s(3), to: s(4), clip: 'runbag', badge: '別の防犯カメラ' },
  { from: s(4), to: at(4, 'ブランド'), clip: 'window', badge: '割られた窓ガラス' },
  { from: at(4, 'ブランド'), to: s(5), clip: 'room', badge: PLACE },
  { from: s(5), to: at(5, 'それが'), clip: 'bushes', badge: '家の向かいの木の茂み' },
  { from: at(5, 'それが'), to: s(6), clip: 'bushcam', badge: CCTV },
  { from: s(6), to: at(6, '家主は'), clip: 'son', badge: '午前8時58分ごろ' },
  { from: at(6, '家主は'), to: s(7), clip: 'wall', badge: PLACE },
  { from: s(7), to: at(7, '番犬'), clip: 'owner', badge: '家主の女性' },
  { from: at(7, '番犬'), to: s(8), clip: 'dogs', badge: '留守番をしていた犬' },
  { from: s(8), to: 999, clip: 'police', badge: CCTV },
];

const HEADLINE = [
  '{留守}を狙った窃盗',
  '家の向かいに{カメラ}を仕掛け',
  '住人の出入りを{見張り}か',
  '被害は{数百万円} 愛知・{津島市}',
];
const SOURCES = '出典：報道各社（2026年12月2日）';
const HOT = ['留守', 'カメラを仕掛け', '見張っていた', '津島市', '黒いスプレー', '真っ暗', '大きな袋', '3人', '窓ガラス', 'ブランド物', '数百万円', '木の茂み', 'カメラだった', '8時58分', 'すぐ後', '甘いな', 'トクリュウ', '3人の行方'];

export const Tsushima: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="clips/tsushima/foot.mp4" clips={CLIP} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" />
);
