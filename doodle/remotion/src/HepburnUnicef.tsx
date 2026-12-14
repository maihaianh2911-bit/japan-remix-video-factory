// オードリー・ヘプバーン — channel 8, Chuyện người nổi tiếng thế giới, issue #60 (14/12/2026): why the woman called the
// most beautiful actress in the world gave her last years to hungry children. The script is the one the owner approved
// in the chat (doodle/stories/hepburn-unicef/story.json), built as written, by the five picture rules of 12/12/2026
// (CLAUDE.md, "What each picture must be"): every line about her shows her (the two lines of the UN aid of 1945 too: no
// photograph of that aid in the Netherlands was found, and one of another country would break rule 3), colour where
// a colour copy exists (the first and the last picture in colour), and a move that fits each picture. The close-ups of
// her childhood are laid whole on a dark desk as old prints, so that her face stays in the upper half. The pictures
// were found by the find story stories/k10-2026-12-14-thu-hepburn.json, cut to the frame and sharpened
// (tools/upscale.py) into public/hepburn-unicef/01.jpg…33.jpg, in the order of the video; every one, with its site and
// page, is in the credits of ve-hepburn-unicef on the renders branch.
import React from 'react';
import {PersonVideo, Shot, Phrase} from './PersonFrame';
import {makeT, Timing} from './kit';
import timing from './timings/hepburn-unicef.json';
import rows from './timings/hepburn-unicef.rows.json';

const T = makeT(timing as Timing);
export const HEPBURN_UNICEF_SECONDS = T.total;
const P = (n: number) => `hepburn-unicef/${String(n).padStart(2, '0')}.jpg`;

// every picture is cut to 9:16 beforehand: `focus` is the point the zoom keeps still
const SHOTS: Shot[] = [
  {a: 0, src: P(1), focus: [0.5, 0.2], zoom: [1.03, 1.1]},                                   // her portrait in colour: a slow push-in under the title
  {a: T.s(1), src: P(2), focus: [0.5, 0.3], zoom: [1.2, 1.03]},                              // Ethiopia, 1988: a pull-back (1988年、アフリカのエチオピア)
  {a: T.s(2), src: P(3), focus: [0.5, 0.3], zoom: [1.03, 1.18]},                             // Ethiopia, 1988, greeted by the children: closing in
  {a: T.s(3), src: P(4), focus: [0.43, 0.42], zoom: [1.0, 1.12], flash: true},               // the young star in colour: the name
  {a: T.s(4), src: P(5), focus: [0.5, 0.3], zoom: [1.2, 1.03]},                              // Roman Holiday, 1953: a pull-back
  {a: T.at(4, '世界的'), src: P(6), focus: [0.45, 0.3], zoom: [1.03, 1.06]},                 // with her Oscar, 1954: barely moving
  {a: T.s(5), src: P(7), focus: [0.46, 0.4], zoom: [1.2, 1.03]},                             // by the UN plane on a field trip: a pull-back
  {a: T.at(5, '華やか'), src: P(8), focus: [0.5, 0.3], zoom: [1.03, 1.1]},                   // Breakfast at Tiffany's: the bright world of films
  {a: T.at(5, '飢えと'), src: P(9), focus: [0.97, 0.33], zoom: [1.06, 1.0]},                    // walking through a village (Vietnam, 1990), the whole height: a slow pull-back
  {a: T.s(6), src: P(10), focus: [0.45, 0.3], zoom: [1.02, 1.05]},                           // her portrait in later years: a quiet line (なぜ、そこまでしたのか)
  {a: T.s(7), src: P(11), focus: [0.5, 0.25], zoom: [1.0, 1.12], flash: true},               // a print of 1943, the girl in the war: the turn
  {a: T.s(8), src: P(12), focus: [0.5, 0.4], zoom: [1.08, 1.08], pan: [30, -30]},            // German soldiers in Arnhem: along the column
  {a: T.at(8, '少女時代'), src: P(13), focus: [0.4, 0.3], zoom: [1.03, 1.1]},                // the girl dancing (少女時代)
  {a: T.s(9), src: P(14), focus: [0.45, 0.25], zoom: [1.03, 1.18]},                          // a ration of the Hunger Winter: closing in on the bread
  {a: T.at(9, 'チューリップ'), src: P(15), focus: [0.5, 0.45], zoom: [1.15, 1.03]},          // tulip bulbs: a pull-back
  {a: T.s(10), src: P(16), focus: [0.3, 0.3], zoom: [1.03, 1.06]},                           // the thin girl on a ledge: barely moving
  {a: T.s(11), src: P(17), travel: [[0.5, 0.3], [0.5, 0.65]], zoom: [1.12, 1.12]},           // the liberation of 1945, the flags (colour): down the street
  {a: T.at(11, '彼女を救'), src: P(18), focus: [0.5, 0.2], zoom: [1.0, 1.12]},               // her smile after the war (a print): closing in
  {a: T.s(12), src: P(19), focus: [0.32, 0.26], zoom: [1.15, 1.03]},                         // speaking for UNICEF, 1989: a pull-back
  {a: T.s(13), src: P(20), focus: [0.36, 0.18], zoom: [1.03, 1.18]},                         // handing out school kits (Vietnam, 1990): closing in on her face
  {a: T.at(13, '戦後'), src: P(21), focus: [0.5, 0.2], zoom: [1.02, 1.08]},                  // the child with her mother (a print)
  {a: T.at(13, '子どもの一人'), src: P(22), focus: [0.5, 0.2], zoom: [1.0, 1.15], flash: true}, // the child of 1938 (a print): その子どもの一人が、私だった
  {a: T.s(14), src: P(23), focus: [0.62, 0.22], zoom: [1.0, 1.12]},                           // Somalia, 1992, among the children (a print): toward her, the print kept whole
  {a: T.s(15), src: P(24), focus: [0.43, 0.23], zoom: [1.03, 1.2]},                          // Somalia, 1992, a starving child in her arms: closing in (her own words)
  {a: T.s(16), src: P(25), focus: [0.45, 0.25], zoom: [1.03, 1.06]},                         // her last evening out, 1992: barely moving
  {a: T.s(17), src: P(26), focus: [0.5, 0.4], zoom: [1.0, 1.12]},                             // said to be her last photograph (a print): closing in, the print kept whole
  {a: T.at(17, '63歳'), src: P(27), focus: [0.5, 0.15], zoom: [1.2, 1.03]},                  // her grave at Tolochenaz: a pull-back from the name
  {a: T.s(18), src: P(28), focus: [0.5, 0.25], zoom: [1.03, 1.07]},                          // with her son: barely moving (最期のクリスマス)
  {a: T.s(19), src: P(29), focus: [0.5, 0.2], zoom: [1.03, 1.12]},                           // with roses: closing in slowly (the poem)
  {a: T.at(19, '1つは'), src: P(30), focus: [0.4, 0.25], zoom: [1.0, 1.07]},                 // a child in her arms, barely moving (誰かを助けるために)
  {a: T.s(20), src: P(31), focus: [0.5, 0.22], zoom: [1.0, 1.12], flash: true},              // the girl of Arnhem (a print): back to the hungry girl
  {a: T.at(20, '彼女は一生'), src: P(32), focus: [0.5, 0.2], zoom: [1.02, 1.07]},            // September 1992 (a print): barely moving
  {a: T.s(21), src: P(33), focus: [0.45, 0.38], zoom: [1.2, 1.0]},                           // Ethiopia, 1988, her arm round a child (colour): a pull-back to the end
];

const TITLE = {a: 0, b: T.e(0) + 0.1, rows: ['世界一{の}美女{が}', '飢えた子ども{に}', '晩年{を}捧げた', '「深すぎる」理由']};
const KEYS = ['オードリー・ヘプバーン', 'チューリップの球根', '子どもの一人が、私だった', '2つの手'];

export const HepburnUnicefVideo: React.FC = () => (
  <PersonVideo shots={SHOTS} phrases={rows as Phrase[]} title={TITLE} total={T.total} keys={KEYS} />
);
