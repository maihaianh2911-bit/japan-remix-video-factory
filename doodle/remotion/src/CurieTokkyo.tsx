// マリー・キュリー — channel 8, Chuyện người nổi tiếng thế giới, issue #59 (11/12/2026): why the woman who won the
// Nobel prize twice took no patent on radium. The script is the script side's (doodle/stories/curie-tokkyo/story.json),
// built as written. Built again on 13/12/2026 (owner: "dựng lại") by the five picture rules of 12/12/2026 (CLAUDE.md,
// "What each picture must be"): every line about her shows her, a thing is the thing of that country and year (a French
// radium case, the casket of the gram of 1921, a newspaper of 1921), colour where a colourised copy exists (the first
// and the last picture in colour), and a move that fits each picture. The first six pictures are those of the trial
// Kenh8Thu15. The pictures were found by the find story stories/k10-2026-12-11-thu-curie.json and at the Library of
// Congress, cut to the frame (two kept wide for a pan) and sharpened (tools/upscale.py) into
// public/curie-tokkyo/01.jpg…29.jpg, in the order of the video; every one, with its site and page, is in the credits
// of ve-curie-tokkyo on the renders branch.
import React from 'react';
import {PersonVideo, Shot, Phrase} from './PersonFrame';
import {makeT, Timing} from './kit';
import timing from './timings/curie-tokkyo.json';
import rows from './timings/curie-tokkyo.rows.json';

const T = makeT(timing as Timing);
export const CURIE_TOKKYO_SECONDS = T.total;
const P = (n: number) => `curie-tokkyo/${String(n).padStart(2, '0')}.jpg`;

// a picture cut to 9:16 beforehand: `focus` is the point the zoom keeps still; 02 and 22 are kept wide for `travel`
const SHOTS: Shot[] = [
  {a: 0, src: P(1), focus: [0.5, 0.2], zoom: [1.03, 1.1]},                                   // in her laboratory, a flask in hand (colourised): a slow push-in under the title
  {a: T.at(0, '自分が発見した'), src: P(2), travel: [[0.62, 0.3], [0.8, 0.3]], zoom: [1.05, 1.05]}, // along the bench, from the instrument to her face (colourised)
  {a: T.s(1), src: P(3), focus: [0.5, 0.4], zoom: [1.03, 1.12]},                             // her portrait, a slow close-in (けれど、その決断の裏には)
  {a: T.at(1, 'あまりにも'), src: P(4), focus: [0.5, 0.27], zoom: [1.04, 1.07]},             // seated, hands folded, barely moving (切ない理由)
  {a: T.s(2), src: P(5), focus: [0.5, 0.22], zoom: [1.0, 1.2], flash: true},                // her own Nobel diploma of 1911
  {a: T.at(2, '科学者'), src: P(6), focus: [0.45, 0.17], zoom: [1.22, 1.03]},                // standing, a pull-back (キュリー夫人; colourised)
  {a: T.s(3), src: P(7), focus: [0.5, 0.3], zoom: [1.08, 1.08], pan: [-30, 30]},             // Pierre and Marie in their laboratory (colourised print): from him to her
  {a: T.at(3, 'その抽出方法'), src: P(8), focus: [0.3, 0.3], zoom: [1.03, 1.1]},             // holding up a flask: toward the flask
  {a: T.at(3, '一生'), src: P(9), focus: [0.5, 0.3], zoom: [1.0, 1.05]},                     // her portrait of 1903, barely moving (莫大な富を得られるはずでした)
  {a: T.s(4), src: P(10), focus: [0.5, 0.37], zoom: [1.0, 1.12]},                            // a case lettered RADIUM, its price on a label
  {a: T.at(4, 'わずか'), src: P(11), focus: [0.54, 0.45], zoom: [1.03, 1.12]},               // a French radium capsule in its case: toward the capsule
  {a: T.s(5), src: P(12), focus: [0.5, 0.36], zoom: [1.22, 1.03]},                           // standing in her laboratory, 1912: a pull-back (しかし彼女は)
  {a: T.s(6), src: P(13), focus: [0.5, 0.3], zoom: [1.03, 1.2]},                             // at her instrument: closing in on her face (her own words)
  {a: T.s(7), src: P(14), focus: [0.5, 0.32], zoom: [1.08, 1.08], pan: [30, -30]},           // at the Radium Institute, 1921 (colourised): along the bench to her
  {a: T.at(7, '世界中の人が'), src: P(15), focus: [0.7, 0.22], zoom: [1.15, 1.03]},          // with Irène at an X-ray post of the war: a pull-back from her
  {a: T.s(8), src: P(16), focus: [0.55, 0.24], zoom: [1.0, 1.16], flash: true},              // on the deck of the Olympic, 1921 (その結果、どうなったか): the turn
  {a: T.at(9, '後の彼女は'), src: P(17), focus: [0.5, 0.33], zoom: [1.03, 1.07]},            // in later years, seated, barely moving
  {a: T.at(9, '「たった1グラム'), src: P(18), focus: [0.45, 0.3], zoom: [1.18, 1.03]},       // bent over her bench: a pull-back
  {a: T.at(9, '困窮'), src: P(19), focus: [0.45, 0.25], zoom: [1.04, 1.08]},                 // seated, her cheek on her hand (困窮)
  {a: T.s(10), src: P(20), focus: [0.5, 0.18], zoom: [1.03, 1.22]},                          // Marie Meloney, the journalist: closing in
  {a: T.at(10, '全米の'), src: P(21), focus: [0.5, 0.5], zoom: [1.0, 1.05]},                 // a newspaper of 1921: the gram «to be presented to her by American women»
  {a: T.s(11), src: P(22), travel: [[0.2, 0.5], [0.5, 0.5]], zoom: [1.04, 1.04]},            // the casket of the gram of radium, 1921: along the table to the casket
  {a: T.at(11, '翌年'), src: P(23), focus: [0.55, 0.2], zoom: [1.15, 1.03]},                 // on President Harding's arm down the steps of the White House
  {a: T.at(11, '1グラムのラジウムが'), src: P(24), focus: [0.3, 0.26], zoom: [1.03, 1.1]},   // beside the President, the deed of gift in her hand
  {a: T.s(12), src: P(25), focus: [0.45, 0.36], zoom: [1.04, 1.09]},                         // standing in her laboratory (colourised)
  {a: T.at(12, '最期まで'), src: P(26), focus: [0.5, 0.35], zoom: [1.08, 1.08], pan: [-30, 30]}, // at work among her instruments: from them to her
  {a: T.at(12, 'マリー・キュリー'), src: P(27), focus: [0.42, 0.3], zoom: [1.0, 1.18], flash: true}, // the portrait of 1903 (colourised): the name
  {a: T.at(13, '彼女の名は'), src: P(28), focus: [0.5, 0.12], zoom: [1.03, 1.1]},            // her monument in Warsaw, her name on the stone
  {a: T.at(13, '世界中'), src: P(29), focus: [0.55, 0.3], zoom: [1.2, 1.03]},                // the monument in the sunlight: a pull-back
];

const TITLE = {a: 0, b: T.e(0) + 0.1, rows: ['ノーベル賞{を}2度{も}', '受賞{した}天才{が}', '特許{を}取らなかった', '深くて切ない理由']};
const KEYS = ['ノーベル賞を2度', 'マリー・キュリー', '数億円', 'すべての人のためのもの', '1グラムのラジウム', '10万ドル'];

export const CurieTokkyoVideo: React.FC = () => (
  <PersonVideo shots={SHOTS} phrases={rows as Phrase[]} title={TITLE} total={T.total} keys={KEYS} />
);
