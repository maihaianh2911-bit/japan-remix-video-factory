// 博多・明治通りで車5台の多重事故 1台が歩道に、歩行者3人巻き込まれ（2026年12月3日夕方）— kênh 11, phiếu #50.
// Dựng bằng ảnh (chủ kênh: "dựng bằng hình ảnh nhé, tự làm đi"). Khung chung `ClipFrame`, chỉ ảnh tĩnh. Ảnh hiện trường của
// báo (cắt bỏ chữ, logo); ảnh xe cảnh sát, xe cấp cứu là ảnh minh họa. Ảnh đường 明治通り: Wikimedia Commons.
import React from 'react';
import { makeTime } from '../time';
import timing from './hakata.timing.json';
import { ClipFrame, ClipShot } from '../clipframe';

const time = makeTime(timing);
const { s, at } = time;
const P = (n: string) => `hakata/${n}`;
const SCENE = '福岡市博多区 明治通り';

const SHOTS: ClipShot[] = [
  { from: 0, to: at(0, 'そのうち'), still: P('crash'), focus: [0.65, 0.55], zoom: [1.0, 1.15], badge: '3日夕方 ' + SCENE },
  { from: at(0, 'そのうち'), to: s(1), still: P('crash2'), focus: [0.6, 0.6], badge: SCENE },
  { from: s(1), to: s(2), still: P('gofuku'), focus: [0.55, 0.5], badge: '明治通り（博多区呉服町付近）' },
  { from: s(2), to: at(2, '110'), still: P('police'), focus: [0.6, 0.6], badge: 'イメージ' },
  { from: at(2, '110'), to: s(3), still: P('crash3'), focus: [0.6, 0.5], badge: SCENE },
  { from: s(3), to: s(4), still: P('crash'), focus: [0.35, 0.5], zoom: [1.18, 1.03], badge: SCENE },
  { from: s(4), to: s(5), still: P('booth'), focus: [0.5, 0.5], badge: '壊れた電話ボックス' },
  { from: s(5), to: at(5, 'このうち'), still: P('crash2'), focus: [0.4, 0.7], zoom: [1.15, 1.02], badge: SCENE },
  { from: at(5, 'このうち'), to: s(6), still: P('ambulance'), focus: [0.5, 0.45], badge: 'イメージ' },
  { from: s(6), to: s(7), still: P('crash3'), focus: [0.25, 0.6], zoom: [1.18, 1.03], badge: SCENE },
  { from: s(7), to: at(7, 'ガシャーン'), still: P('booth'), focus: [0.6, 0.55], zoom: [1.15, 1.02], badge: SCENE },
  { from: at(7, 'ガシャーン'), to: s(8), still: P('crash'), focus: [0.7, 0.6], badge: SCENE },
  { from: s(8), to: at(8, '警察'), still: P('hakataza'), focus: [0.5, 0.5], badge: '福岡市の明治通り' },
  { from: at(8, '警察'), to: s(9), still: P('police'), focus: [0.65, 0.65], zoom: [1.12, 1.0], badge: 'イメージ' },
  { from: s(9), to: at(9, '2547'), still: P('meiji'), focus: [0.5, 0.6], badge: '福岡市の明治通り' },
  { from: at(9, '2547'), to: 999, still: P('gofuku'), focus: [0.4, 0.6], zoom: [1.15, 1.02], badge: '明治通り（博多区呉服町付近）' },
];

const HEADLINE = [
  '博多・{明治通り}で多重事故',
  '{車5台}が絡み{1台が歩道に}',
  '{歩行者3人}巻き込まれ',
  '20代女性が病院へ 軽傷か',
];
const SOURCES = '出典：報道各社（2026年12月3日）／警察庁';
const HOT = ['明治通り', '車5台', '歩道に乗り上げ', '歩行者3人', '巻き込まれ', '午後6時すぎ', '上呉服町', '110番', '8人', '電話ボックス', '20代の女性', '軽いけが', '体の痛み', 'グレーの車', '急スピード', 'ガシャーン', '人が倒れていた', '規制', '2547人', '3人に1人以上', '歩いている人'];

export const Hakata: React.FC = () => (
  <ClipFrame time={time} shots={SHOTS} foot="" clips={{}} headline={HEADLINE} sources={SOURCES} hot={HOT} date="2026年12月3日" />
);
