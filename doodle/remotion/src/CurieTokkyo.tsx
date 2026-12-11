// マリー・キュリー — channel 8, Chuyện người nổi tiếng thế giới, issue #59 (11/12/2026): why the woman who won the
// Nobel prize twice took no patent on radium. The script is the script side's (doodle/stories/curie-tokkyo/story.json),
// built as written. The pictures were found by the find story stories/k10-2026-12-11-thu-curie.json, cut to the frame
// and sharpened (tools/upscale.py) into public/curie-tokkyo/01.jpg…27.jpg, in the order of the video; every one, with
// its site and page, is in the credits of ve-curie-tokkyo on the renders branch.
import React from 'react';
import {PersonVideo, Shot, Phrase} from './PersonFrame';
import {makeT, Timing} from './kit';
import timing from './timings/curie-tokkyo.json';
import rows from './timings/curie-tokkyo.rows.json';

const T = makeT(timing as Timing);
export const CURIE_TOKKYO_SECONDS = T.total;
const P = (n: number) => `curie-tokkyo/${String(n).padStart(2, '0')}.jpg`;

// every picture is cut to 9:16 beforehand, so `focus` is only the point the slow zoom keeps still (the face)
const SHOTS: Shot[] = [
  {a: 0, src: P(1), focus: [0.5, 0.15], zoom: [1.0, 1.06]},                      // Curie, half-length (the title)
  {a: T.at(0, '自分が発見した'), src: P(2), focus: [0.5, 0.15]},                 // in her laboratory, a flask in hand
  {a: T.s(1), src: P(3), focus: [0.5, 0.3], zoom: [1.0, 1.06]},                  // her cheek on her hand (けれど)
  {a: T.at(1, 'あまりにも'), src: P(4), focus: [0.5, 0.28], zoom: [1.0, 1.08]},  // seated, hands folded (切ない理由)
  {a: T.s(2), src: P(5), focus: [0.5, 0.45], flash: true},                       // a Nobel medal
  {a: T.at(2, '2度手にした'), src: P(6), focus: [0.5, 0.3], zoom: [1.0, 1.06]},  // her Nobel diploma of 1911
  {a: T.s(3), src: P(7), focus: [0.5, 0.3]},                                     // Pierre and Marie at work
  {a: T.at(3, 'その抽出方法'), src: P(8), focus: [0.45, 0.15]},                  // holding up a flask
  {a: T.at(3, '一生'), src: P(9), zoom: [1.0, 1.1]},                             // gold coins (莫大な富)
  {a: T.s(4), src: P(10), focus: [0.5, 0.5], zoom: [1.0, 1.1]},                  // a radium source in its jar
  {a: T.s(5), src: P(11), focus: [0.5, 0.22]},                                   // standing in her laboratory
  {a: T.s(6), src: P(12), focus: [0.5, 0.42], zoom: [1.0, 1.05]},                // at her instrument (the quote)
  {a: T.s(7), src: P(13), focus: [0.5, 0.3]},                                    // a radiotherapy treatment
  {a: T.s(8), src: P(14), focus: [0.5, 0.3], zoom: [1.0, 1.03], flash: true},    // Curie in later years (その結果)
  {a: T.at(9, '後の彼女は'), src: P(15), focus: [0.5, 0.2]},                     // at her bench
  {a: T.at(9, '「たった1グラム'), src: P(16), zoom: [1.0, 1.12]},               // glowing radium
  {a: T.at(9, '困窮'), src: P(17), focus: [0.5, 0.2], zoom: [1.0, 1.06]},        // seated, cheek on hand (困窮)
  {a: T.s(10), src: P(18), focus: [0.5, 0.17]},                                  // Missy Meloney, the journalist
  {a: T.at(10, '全米の'), src: P(19), focus: [0.3, 0.3], zoom: [1.0, 1.02]},     // American women of the 1920s
  {a: T.s(11), src: P(20), zoom: [1.0, 1.08]},                                   // dollar notes of the 1920s
  {a: T.at(11, '翌年'), src: P(21), focus: [0.5, 0.12]},                         // with President Harding, 1921
  {a: T.at(11, '1グラムのラジウムが'), src: P(22), focus: [0.5, 0.28], zoom: [1.0, 1.05]}, // at the White House
  {a: T.s(12), src: P(23), focus: [0.5, 0.3]},                                   // standing in her laboratory
  {a: T.at(12, '最期まで'), src: P(24), focus: [0.5, 0.32]},                     // at work in the laboratory
  {a: T.at(12, 'マリー・キュリー'), src: P(25), focus: [0.5, 0.3], zoom: [1.0, 1.04], flash: true}, // her face (the name)
  {a: T.at(13, '彼女の名は'), src: P(26), focus: [0.5, 0.3]},                    // her monument in Warsaw
  {a: T.at(13, '世界中'), src: P(27), focus: [0.5, 0.25], zoom: [1.0, 1.08]},   // the monument in the sunlight
];

const TITLE = {a: 0, b: T.e(0) + 0.1, rows: ['ノーベル賞{を}2度{も}', '受賞{した}天才{が}', '特許{を}取らなかった', '深くて切ない理由']};
const KEYS = ['ノーベル賞を2度', 'マリー・キュリー', '数億円', 'すべての人のためのもの', '1グラムのラジウム', '10万ドル'];

export const CurieTokkyoVideo: React.FC = () => (
  <PersonVideo shots={SHOTS} phrases={rows as Phrase[]} title={TITLE} total={T.total} keys={KEYS} />
);
