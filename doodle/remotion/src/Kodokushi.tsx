// 孤独死の現場を片付ける私 — channel 8, issue #58 (9/12/2026): the first channel-8 trial with searched pictures in place
// of drawings (the owner: "m tìm ảnh phù hợp dc ko?"), in the photo frame of src/PhotoFrame.tsx. The pictures were found
// by the search of stories/k10-2026-12-09-thu-kodokushi.json (run on GitHub) and are kept in public/kodokushi-genba/;
// each comes in at a moment of the voice (src/timings/kodokushi-genba.json, from doodle/voice.py).
import React from 'react';
import {PhotoVideo, Photo, Phrase} from './PhotoFrame';
import {makeT, Timing} from './kit';
import timing from './timings/kodokushi-genba.json';
import rows from './timings/kodokushi-genba.rows.json';

const T = makeT(timing as Timing);
export const KODOKUSHI_SECONDS = T.total;
const P = (n: string) => `kodokushi-genba/${n}`;

// [file, its search pick in the find of k10-2026-12-09-thu-kodokushi]: what it shows
const PHOTOS: Photo[] = [
  {a: 0, src: P('01.jpg'), focus: [0.42, 0.45], zoom: [1.0, 1.12]},              // 2-6: a cleaner in a white suit sprays a soiled room (the hook)
  {a: T.s(1), src: P('02.jpg'), focus: [0.62, 0.4]},                            // 12-1: a woman on the phone, in profile, unsmiling
  {a: T.s(2), src: P('03.jpg'), focus: [0.45, 0.5]},                            // 13-1: an old man with a cane walks alone at dusk
  {a: T.at(2, '亡くなって'), src: P('04.jpg'), focus: [0.53, 0.42], zoom: [1.45, 1.65]},              // 5-4: newspapers piling up inside a front door
  {a: T.s(3), src: P('05.jpg'), focus: [0.5, 0.45]},                            // 11-12: an old telephone on a dark table, silent
  {a: T.at(3, '壁を越えて'), src: P('06.jpg'), focus: [0.5, 0.5]},               // 18-1: a dim corridor of an old apartment block
  {a: T.s(4), src: P('07.jpg'), focus: [0.5, 0.35]},                            // 6-3: a letterbox stuffed with unopened mail
  {a: T.at(4, '色あせた'), src: P('08.jpg'), fit: 'contain'},                    // 7-7: a faded family photograph
  {a: T.s(5), src: P('09.jpg'), focus: [0.5, 0.4]},                             // 8-1: a calendar on a bare wall
  {a: T.s(6), src: P('10.jpg'), focus: [0.55, 0.5]},                            // 9-2: bundles of banknotes pulled from a drawer of clothes
  {a: T.at(6, '何百万円'), src: P('11.jpg'), focus: [0.5, 0.5]},                 // 9-6: piles of 10,000-yen notes
  {a: T.s(7), src: P('12.jpg'), focus: [0.68, 0.55]},                           // 13-5: an old man sits alone against a tree
  {a: T.s(8), src: P('13.jpg'), focus: [0.45, 0.6]},                            // 3-3: the room: a futon still laid out among the clutter
  {a: T.s(9), src: P('14.jpg'), focus: [0.6, 0.35]},                            // 14-12: a man on the phone, his back turned
  {a: T.at(9, '「いくら'), src: P('15.jpg'), focus: [0.6, 0.5]},                 // 17-2: an estimate and a calculator
  {a: T.s(10), src: P('16.jpg'), focus: [0.6, 0.5]},                            // 20-1: old hands holding an old family photograph
  {a: T.s(11), src: P('17.jpg'), fit: 'contain'},                            // 20-7: an old man, from behind, holding a framed family photo
  {a: T.at(11, '忙しさ'), src: P('18.jpg'), focus: [0.6, 0.5]},                  // 14-2: busy hands on a smartphone
  {a: T.s(12), src: P('19.jpg'), focus: [0.45, 0.5]},                           // 15-1: an old photo album lying open
  {a: T.at(12, '誰からも'), src: P('20.jpg'), fit: 'contain'},                   // 20-4: old hands holding photographs (whole: framed it cut a face in half)
  {a: T.s(13), src: P('21.jpg'), focus: [0.5, 0.5]},                            // 10-3: an emptied tatami room
  {a: T.at(13, '会いに'), src: P('22.jpg'), fit: 'contain'},                 // 16-1: a young hand on an old hand
  {a: T.s(14), src: P('23.jpg'), focus: [0.5, 0.55]},                           // 14-10: hands holding a smartphone
  {a: T.at(14, '今日'), src: P('24.jpg'), focus: [0.35, 0.45]},                  // 11-4: a hand lifts the receiver of an old phone
  {a: T.s(15), src: P('25.jpg'), focus: [0.6, 0.4]},                            // 2-2: a cleaner at work in a room full of rubbish (the end)
];

const KEYS = ['孤独死', '関わりたくない', '2万人以上', '誰にも気づかれません', '臭い', '郵便物', '家族写真', '何百万円', '託す相手',
  '一度も足を運ばない', 'いくらかかるんですか', '謝れなかった', '電話をしなかった', '思い出されなくなった日', '本当に終わる', '誰かです',
  '今日、電話してください', '明日でいい'];

export const KodokushiVideo: React.FC = () => (
  <PhotoVideo photos={PHOTOS} phrases={rows as Phrase[]} total={T.total} keys={KEYS} />
);
