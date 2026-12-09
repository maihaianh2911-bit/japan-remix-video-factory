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

const PHOTOS: Photo[] = [
  {a: 0, src: P('_test.jpg')},
];

const KEYS = ['孤独死', '関わりたくない', '2万人以上', '誰にも気づかれません', '臭い', '郵便物', '家族写真', '何百万円', '託す相手',
  '一度も足を運ばない', 'いくらかかるんですか', '謝れなかった', '電話をしなかった', '思い出されなくなった日', '本当に終わる', '誰かです',
  '今日、電話してください', '明日でいい'];

export const KodokushiVideo: React.FC = () => (
  <PhotoVideo photos={PHOTOS} phrases={rows as Phrase[]} total={T.total} keys={KEYS} />
);
