// Channel 8, a trial of 15 seconds (12/12/2026; owner: "dựng thử 15s kênh 8"): the first three lines of #59 (Marie
// Curie, doodle/stories/curie-tokkyo), its voice and words unchanged, the pictures chosen again by the five picture rules
// of 12/12/2026 (CLAUDE.md, "What each picture must be"): colour photographs of Curie herself (the first and the last in
// colour), her own Nobel diploma of 1911 in place of another man's medal, and a move that fits each picture (a slow
// push-in under the title, a pan along the bench to her face, a close-in on a quiet line, a near hold, a flash and a
// quick close-in on the diploma, a pull-back on her name). The sound is ve-curie-tokkyo up to the pause after キュリー夫人, then its music alone, fading out.
import React from 'react';
import {PersonVideo, Shot, Phrase} from './PersonFrame';
import {makeT, Timing} from './kit';
import timing from './timings/curie-tokkyo.json';
import rows from './timings/curie-tokkyo.rows.json';

const T = makeT(timing as Timing);
export const KENH8_THU15_SECONDS = T.e(2) + 0.55;  // the last picture holds a moment after キュリー夫人
const K = (n: number) => `kenh8-thu15/${String(n).padStart(2, '0')}.jpg`;

const SHOTS: Shot[] = [
  {a: 0, src: K(1), focus: [0.5, 0.2], zoom: [1.03, 1.1]},                                  // in her laboratory, a flask in hand (colourised, Commons)
  {a: T.at(0, '自分が発見した'), src: K(2), travel: [[0.62, 0.3], [0.8, 0.3]], zoom: [1.05, 1.05]}, // along the bench, from the instrument to her face (colourised, Commons)
  {a: T.s(1), src: K(3), focus: [0.5, 0.4], zoom: [1.03, 1.12]},                            // her portrait, a slow close-in (けれど、その決断の裏には)
  {a: T.at(1, 'あまりにも'), src: K(4), focus: [0.5, 0.27], zoom: [1.04, 1.07]},            // seated, hands folded, barely moving (切ない理由)
  {a: T.s(2), src: K(5), focus: [0.5, 0.22], zoom: [1.0, 1.2], flash: true},               // her own Nobel diploma of 1911
  {a: T.at(2, '科学者'), src: K(6), focus: [0.45, 0.17], zoom: [1.22, 1.03]},               // standing, a pull-back (キュリー夫人; colourised)
];

const TITLE = {a: 0, b: T.e(0) + 0.1, rows: ['ノーベル賞{を}2度{も}', '受賞{した}天才{が}', '特許{を}取らなかった', '深くて切ない理由']};
const KEYS = ['ノーベル賞を2度', 'マリー・キュリー', '数億円', 'すべての人のためのもの', '1グラムのラジウム', '10万ドル'];

export const Kenh8Thu15Video: React.FC = () => (
  <PersonVideo shots={SHOTS} phrases={(rows as Phrase[]).filter(p => p.a < T.s(3))} title={TITLE} total={KENH8_THU15_SECONDS} keys={KEYS} />
);
