// 「死刑になれば母親に会える」馬喰町駅突き落とし、20歳中国人容疑者の供述 — kênh 11 Tin xã hội, phiếu #35.
// Kịch bản chủ kênh chốt (2/12/2026: "chốt cái này, k sửa, chỉ cần trên 60s"), hook theo câu chủ kênh đưa. Khung chung
// `ClipFrame` (cảnh quay ở trên, tiêu đề dưới). Ảnh hook: nghi phạm tách nền (rembg isnet-general-use) ghép lên biển ga
// 馬喰町駅 của khung hình NHK; người thật chỉ che một dải nhỏ ngang mắt (chủ kênh, 2/12/2026: "chỉ che phần nhỏ ở mắt
// hắn thôi, che thế hết mất rồi"). Không nêu tên nạn nhân và nghi phạm.
import React from 'react';
import { makeTime } from '../time';
import timing from './bakurocho2.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';
import { CLIP } from './Bakurocho';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `bakurocho2/${n}`;

const SHOTS: ClipShot[] = [
  // ── Hook: nghi phạm trên nền biển ga ──
  { from: 0, to: at(0, 'ぞっとする'), still: P('hook'), focus: [0.6, 0.35], zoom: [1.0, 1.08], badge: '逮捕された中国人の男（20）', side: 'left' },
  { from: at(0, 'ぞっとする'), to: s(2), still: P('suspect2'), focus: [0.5, 0.3], badge: '容疑者の供述' },
  // ── Nạn nhân ──
  { from: s(2), to: at(2, '電車に'), clip: 'police2', badge: '警視庁が捜査' },
  { from: at(2, '電車に'), to: s(3), clip: 'pass', badge: '東京・中央区 JR馬喰町駅' },
  // ── Người đàn ông ──
  { from: s(3), to: s(4), still: 'bakurocho/school', focus: [0.5, 0.6], badge: 'イメージ' },
  { from: s(4), to: at(4, '男は'), clip: 'stairs', badge: 'JR馬喰町駅' },
  { from: at(4, '男は'), to: s(5), still: P('suspect'), focus: [0.62, 0.3], badge: '逮捕された男' },
  // ── Cuộc gọi với mẹ ──
  { from: s(5), to: at(5, '「行けない」'), still: 'bakurocho/phone', focus: [0.6, 0.6], badge: 'イメージ' },
  { from: at(5, '「行けない」'), to: s(6), still: P('suspect2'), focus: [0.5, 0.3], zoom: [1.2, 1.05], badge: '逮捕された男' },
  { from: s(6), to: s(7), still: P('balcony'), focus: [0.6, 0.45], badge: 'イメージ' },
  // ── Sân ga ──
  { from: s(7), to: at(7, '馬喰町駅'), clip: 'tunnel', badge: '総武快速線' },
  { from: at(7, '馬喰町駅'), to: s(8), clip: 'crowd', badge: 'JR馬喰町駅 ホーム' },
  { from: s(8), to: at(8, '簡単に'), clip: 'arrive', badge: 'JR馬喰町駅 ホーム' },
  { from: at(8, '簡単に'), to: s(9), clip: 'pass3', badge: 'JR馬喰町駅 ホーム' },
  // ── Sau đó ──
  { from: s(9), to: s(10), still: 'bakurocho/flowers', focus: [0.55, 0.45], badge: '駅に手向けられた花' },
  { from: s(10), to: s(11), still: P('sns'), focus: [0.6, 0.5], badge: 'イメージ' },
  { from: s(11), to: at(11, '刑事'), still: 'bakurocho/keishicho', focus: [0.45, 0.5], badge: '警視庁' },
  { from: at(11, '刑事'), to: 999, clip: 'police', badge: '警視庁が捜査' },
];

const HEADLINE = [
  '{馬喰町駅}で女子大学生を',
  '突き落とした{20歳の中国人}の男',
  '「{人を殺して死刑になれば}、',
  '{母親に会えると思った}」',
  'と供述しています。',
];
const SOURCES = '出典：産経・読売・FNN・集英社オンライン・NEWSポストセブン（2026年12月1日）';
const HOT = ['馬喰町駅', '女子大学生', '突き落とした', '20歳の中国人', 'ぞっとする', '人を殺して死刑になれば', '母親に会えると思った', '19歳', '死亡', '10月', '情緒不安定', '日本に来てほしい', '行けない', '飛び降りる', '勝手にやれば', 'ホームドアのない駅', '15分', '背の低い女性', '簡単に線路に落とせる', '謝罪の言葉', '帰ってくるな', '刑事責任能力'];

export const Bakurocho2: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="clips/bakurocho/foot.mp4" clips={CLIP} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月2日" />
);
