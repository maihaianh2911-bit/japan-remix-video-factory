// チャック・フィーニー — the first seconds of a real person's story, a trial of the frame src/PersonFrame.tsx
// (9/12/2026: the owner sent a sample video of José Mujica and asked "dựng thử 10s đầu"). The words are a quick
// Japanese of the opening of the owner's Vietnamese script, for the trial only. The pictures: 01, 02, 05 from the site
// of The Atlantic Philanthropies (Feeney's foundation; there is no free photograph of him on Wikimedia), 03 from
// tin-tuc/public/images/bakurocho/train.jpg, 04 from the library of japan-news-video-factory (yen-dollar/10000yen-bundles).
import React from 'react';
import {PersonVideo, Shot, Phrase} from './PersonFrame';
import {makeT, Timing} from './kit';
import timing from './timings/feeney-thu.json';
import rows from './timings/feeney-thu.rows.json';

const T = makeT(timing as Timing);
export const FEENEY_THU_SECONDS = T.total;
const P = (n: string) => `feeney-thu/${n}`;

const SHOTS: Shot[] = [
  {a: 0, src: P('01.jpg'), focus: [0.47, 0.25], zoom: [1.0, 1.08]},          // Feeney under a blue sky (the title)
  {a: T.s(1), src: P('02.jpg'), focus: [0.69, 1.0], zoom: [1.0, 1.06], textY: 1400}, // Feeney at a window, in profile
  {a: T.at(1, '電車'), src: P('03.jpg'), focus: [0.3, 0.5]},                  // a train at a platform
  {a: T.s(2), src: P('04.jpg'), focus: [0.52, 0.5], zoom: [1.0, 1.1]},        // bundles of 10,000-yen notes
  {a: T.s(3), src: P('05.jpg'), focus: [0.6, 1.0], zoom: [1.0, 1.05], flash: true, textY: 1550}, // Feeney, face to the camera (the name)
];

const TITLE = {a: 0, b: T.e(0) + 0.1, rows: ['1兆円{の}大富豪{が}', '家も車も持たない', '「深すぎる」理由']};
const KEYS = ['1兆円を超える資産', 'チャック・フィーニー'];

export const FeeneyThuVideo: React.FC = () => (
  <PersonVideo shots={SHOTS} phrases={rows as Phrase[]} title={TITLE} total={T.total} keys={KEYS} />
);
