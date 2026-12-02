// 堺市のアパート全焼、2人死亡3人けが 茨木市でも1人死亡（2026年12月2日未明）— kênh 11 Tin xã hội, phiếu #38.
// Khung chung `ClipFrame` (cảnh quay ở trên, tiêu đề dưới). Cảnh quay do chủ kênh cung cấp (3 video), cắt né chữ và logo
// của đài, màu đậm hơn: public/clips/sakai/foot.mp4. Không dùng đoạn thấy rõ mặt người. Không nêu tên người chết.
import React from 'react';
import { makeTime } from '../time';
import timing from './sakai.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';

const time = makeTime(timing);
const { s, at } = time;

/** Các đoạn trong foot.mp4 (giây). */
const CLIP = {
  flames: [7.05, 10.9],    // lửa cháy lúc đêm
  flames2: [10.9, 14.2],
  facade: [1.0, 3.9],      // mặt tiền nhà trọ cháy đen
  facadefar: [0.05, 0.95],
  aerial: [4.05, 6.9],     // nhìn từ trực thăng
  officer: [14.35, 15.6],  // cạnh hiện trường, cảnh sát đứng gác
  inside: [16.25, 18.1],   // bên trong cháy rụi
  facade2: [18.25, 19.8],
  inside2: [20.6, 22.1],
  debris: [23.3, 25.63],
  tape: [25.78, 27.6],     // dây phong tỏa
  tape2: [27.6, 29.67],
  ibaraki: [30.6, 33.2],   // nhà ở 茨木市
  roof: [33.35, 34.5],
  ibaraki2: [34.6, 36.7],  // người điều tra ở cửa sổ (quay lưng)
  rescue: [37.4, 38.23],   // lính cứu hỏa ở 茨木市
  aerial2: [38.38, 40.03],
} as const;

const SAKAI = '大阪・堺市堺区';
const IBARAKI = '大阪・茨木市';

const SHOTS: ClipShot[] = [
  // ── Hook: lửa trong đêm, rồi nhà trọ cháy rụi ──
  { from: 0, to: at(0, '木造'), clip: 'flames', badge: '2日未明 ' + SAKAI },
  { from: at(0, '木造'), to: at(0, '2人'), clip: 'facade', badge: SAKAI },
  { from: at(0, '2人'), to: s(1), clip: 'aerial', badge: SAKAI },
  // ── 119 ──
  { from: s(1), to: at(1, '「'), clip: 'flames2', badge: '2日午前1時前' },
  { from: at(1, '「'), to: at(1, '119'), clip: 'officer', badge: SAKAI },
  { from: at(1, '119'), to: s(2), clip: 'inside', badge: SAKAI },
  { from: s(2), to: at(2, '火は'), clip: 'aerial2', badge: SAKAI },
  { from: at(2, '火は'), to: s(3), clip: 'tape', badge: SAKAI },
  // ── Người chết, bị thương ──
  { from: s(3), to: at(3, '1人'), clip: 'inside2', badge: SAKAI },
  { from: at(3, '1人'), to: s(4), clip: 'debris', badge: SAKAI },
  { from: s(4), to: at(4, '心肺'), clip: 'tape2', badge: SAKAI },
  { from: at(4, '心肺'), to: at(4, '病院'), clip: 'facade2', badge: SAKAI },
  { from: at(4, '病院'), to: s(5), clip: 'aerial2', badge: SAKAI },
  { from: s(5), to: at(5, '命に'), clip: 'tape', badge: SAKAI },
  { from: at(5, '命に'), to: s(6), clip: 'inside', badge: SAKAI },
  { from: s(6), to: at(6, '住人'), clip: 'officer', badge: '警察が捜査' },
  { from: at(6, '住人'), to: at(6, '身元'), clip: 'facade2', badge: SAKAI },
  { from: at(6, '身元'), to: s(7), clip: 'debris', badge: SAKAI },
  // ── 茨木市 ──
  { from: s(7), to: at(7, '焼け跡'), clip: 'ibaraki', badge: IBARAKI },
  { from: at(7, '焼け跡'), to: s(8), clip: 'roof', badge: IBARAKI },
  { from: s(8), to: at(8, '警察'), clip: 'ibaraki2', badge: IBARAKI },
  { from: at(8, '警察'), to: at(8, '女性とみて'), clip: 'rescue', badge: IBARAKI },
  { from: at(8, '女性とみて'), to: s(9), clip: 'ibaraki', badge: IBARAKI },
  // ── Số liệu ──
  { from: s(9), to: at(9, '1030'), clip: 'aerial', badge: SAKAI },
  { from: at(9, '1030'), to: 999, clip: 'facade', badge: SAKAI },
];

const HEADLINE = [
  '{堺市}の木造アパートが{全焼}',
  '{2人死亡}、{3人けが}',
  '大阪で火事相次ぐ',
  '{茨木市}でも住宅焼け{1人死亡}',
];
const SOURCES = '出典：NHK・MBS・読売テレビ・共同通信・ANN・ABC（2026年12月2日）／消防庁';
const HOT = ['堺市', '全焼', '2人が死亡', '3人がけが', '1階から煙', '119番', '26台', '4時間半', '年齢や性別の分からない', '心肺停止', 'やけど', '住人', '茨木市', '1人の遺体', '70代の女性', '1030人', '4割以上', '逃げ遅れ'];

export const Sakai: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="clips/sakai/foot.mp4" clips={CLIP} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" />
);
