// 農業高校の実習中に農具が頭に刺さり生徒死亡 県に1億1470万円の賠償命令（青森地裁、2026年12月3日）— kênh 11, phiếu #49.
// Dựng bằng ảnh (chủ kênh: "dựng bằng hình ảnh nhé, tự làm đi"). Khung chung `ClipFrame`, chỉ ảnh tĩnh. Không nêu tên học
// sinh, không dùng ảnh mặt của em (di ảnh); ảnh họp báo cắt chỉ còn tay và micro. Ảnh bò, chĩa, phòng xử là ảnh minh họa.
import React from 'react';
import { makeTime } from '../time';
import timing from './sanbongi.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `sanbongi/${n}`;
const COURT = '青森地方裁判所';
const SCHOOL = '三本木農業高校（青森・十和田市）';

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, '男子生徒'), still: P('barn2'), focus: [0.5, 0.5], zoom: [1.0, 1.12], badge: '事故があった学校の牛舎' },
  { from: at(0, '男子生徒'), to: at(0, '青森地裁'), still: P('cow'), focus: [0.5, 0.4], badge: 'イメージ' },
  { from: at(0, '青森地裁'), to: s(1), still: P('court'), focus: [0.5, 0.5], badge: COURT },
  { from: s(1), to: at(1, '三本木'), still: P('entrance'), focus: [0.5, 0.5], badge: SCHOOL },
  { from: at(1, '三本木'), to: s(2), still: P('school'), focus: [0.6, 0.5], badge: SCHOOL },
  { from: s(2), to: at(2, 'フォーク'), still: P('cow'), focus: [0.45, 0.45], zoom: [1.15, 1.02], badge: 'イメージ' },
  { from: at(2, 'フォーク'), to: at(2, '2年生'), still: P('fork'), focus: [0.6, 0.45], badge: 'イメージ' },
  { from: at(2, '2年生'), to: s(3), still: P('barn'), focus: [0.5, 0.5], badge: '事故があった学校の牛舎' },
  { from: s(3), to: at(3, '意識'), still: P('barn2'), focus: [0.3, 0.5], zoom: [1.12, 1.0], badge: '事故があった学校の牛舎' },
  { from: at(3, '意識'), to: s(4), still: P('entrance'), focus: [0.65, 0.4], zoom: [1.2, 1.05], badge: SCHOOL },
  { from: s(4), to: s(5), still: P('court2'), focus: [0.5, 0.5], badge: COURT },
  { from: s(5), to: at(5, '「'), still: P('courtroom'), focus: [0.5, 0.5], badge: 'イメージ' },
  { from: at(5, '「'), to: s(6), still: P('sign'), focus: [0.65, 0.6], badge: COURT },
  { from: s(6), to: s(7), still: P('court'), focus: [0.45, 0.5], zoom: [1.15, 1.02], badge: COURT },
  { from: s(7), to: s(8), still: P('courtroom'), focus: [0.35, 0.6], zoom: [1.2, 1.05], badge: 'イメージ' },
  { from: s(8), to: s(9), still: P('mother'), focus: [0.5, 0.5], badge: '判決後の会見' },
  { from: s(9), to: 999, still: P('emblem'), focus: [0.6, 0.5], badge: SCHOOL },
];

const HEADLINE = [
  '{農業高校}の実習中に事故',
  '農具が頭に刺さり{生徒死亡}',
  '青森県に{1億1470万円}',
  '{賠償命令} 青森地裁',
];
const SOURCES = '出典：報道各社（2026年12月3日）';
const HOT = ['農業高校', '実習中', '農具', '頭に刺さって', '1億1470万円', '賠償', '十和田市', '三本木農業高校', '牛舎', '威嚇', 'フォーク', '2年生', 'ヘルメット', '19歳', '両親', '危機管理マニュアル', '安全確保義務を怠ったことは明らかだ', '退けました', '出廷しませんでした', '先生はしゃべってくれなかったよ', '重く受け止めている', '未定'];

export const Sanbongi: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" />
);
