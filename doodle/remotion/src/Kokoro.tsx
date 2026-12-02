// 人の目が気になる人に起きている3つの錯覚 — the first video (2/12/2026, issue #143 of japan-news-video-factory) of the
// psychology channel (channel 14 of that repo), drawn with Remotion. Second form of its pictures (the owner, of the
// first: "A, cải thiện cẩn thận vào"): adult people, rooms with light and shade, the camera at many places, the ideas
// drawn as things in the room (src/KokoroArt.tsx). The lay-out is the model videos': a big two-row title at the top, a
// 16:9 picture in the middle with the chapter at its corner and the words at its foot, the rest dark. Timed on the
// voice (src/timings/hitonome-sakkaku.json).
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {useEffect, useState} from 'react';
import '@fontsource/klee-one/600.css';
import {W, H, makeT, Timing} from './kit';
import {
  ArtDefs, SW, SH, OUT, RED, SKIN, PEN, SANSF, clamp, prog, lerp, ease, easeOut, pop, tw,
  Glow, Vignette, Tint, Fig, YOU, SATO, KATO, MIKI, handAt, LyingHead, BigFace, Tag, Bubble, City, RoomBack, RoomFront,
  Sheet, Bedroom, Futon, Desk, Chair, Memory, Mood,
} from './KokoroArt';
import timing from './timings/hitonome-sakkaku.json';

const T = makeT(timing as Timing);
export const KOKORO_SECONDS = T.total;
const TM = timing as Timing;

const BG = '#111319';
const SANS = '"Noto Sans CJK JP", "Zen Maru Gothic", sans-serif';
const SERIF = '"Noto Serif CJK JP", serif';
const SY = 700;   // the picture: 1080 × 608 from y 700
const ln = (w: number, c = OUT) => ({stroke: c, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

// ---------- small things ----------
const Heart: React.FC<{x: number; y: number; k: number; o?: number}> = ({x, y, k, o = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${k})`} opacity={o} d="M 0 26 C -40 -2 -40 -34 -16 -36 C -6 -36 0 -28 0 -22 C 0 -28 6 -36 16 -36 C 40 -34 40 -2 0 26 Z" fill={RED} {...ln(3)} />
);
const beat = (t: number) => 1 + 0.14 * Math.pow(Math.max(0, Math.sin(t * 8.5)), 6);
// a line drawn from its start to its end as p goes from 0 to 1
const Line: React.FC<{d: string; c: string; w: number; p: number}> = ({d, c, w, p}) => (
  <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(p)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);
// a stage lamp, its mouth at (0, 0), shining towards +x
const Lamp: React.FC<{lit: number}> = ({lit}) => (
  <g>
    <path d="M -70 -24 L -10 -34 L 0 -40 L 0 40 L -10 34 L -70 24 Z" fill="#33333b" {...ln(2.5)} />
    <rect x={-92} y={-12} width={24} height={24} rx={4} fill="#25252b" {...ln(2)} />
    <ellipse cx={0} cy={0} rx={9} ry={40} fill={lit > 0.3 ? '#fff4d2' : '#77777f'} {...ln(2)} />
  </g>
);
// a beam from (x0, y0) towards (x1, y1), w0 wide at its mouth and w1 at its end
const BeamTo: React.FC<{x0: number; y0: number; x1: number; y1: number; w0: number; w1: number; o: number}> = ({x0, y0, x1, y1, w0, w1, o}) => {
  if (o <= 0) return null;
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a);
  return <path d={`M ${x0 + nx * w0 / 2} ${y0 + ny * w0 / 2} L ${x1 + nx * w1 / 2} ${y1 + ny * w1 / 2} L ${x1 - nx * w1 / 2} ${y1 - ny * w1 / 2} L ${x0 - nx * w0 / 2} ${y0 - ny * w0 / 2} Z`} fill="#fff1c8" opacity={0.42 * o} style={{mixBlendMode: 'screen'}} />;
};
// the stage light falling from above onto the speaker at the front of the room (RoomBack)
const TopBeam: React.FC<{o: number; x?: number; y?: number}> = ({o, x = 330, y = 380}) => (o <= 0 ? null : (
  <g opacity={o}>
    <path d={`M ${x - 26} -10 L ${x + 26} -10 L ${x + 92} ${y} L ${x - 92} ${y} Z`} fill="url(#aBeam)" style={{mixBlendMode: 'screen'}} />
    <ellipse cx={x} cy={y} rx={96} ry={16} fill="#fff1c8" opacity={0.5} style={{mixBlendMode: 'screen'}} />
  </g>
));
// the graph on the screen of the meeting room (its own space: 330 × 190)
const ScreenGraph: React.FC = () => (
  <g>
    <text x={22} y={34} fontFamily={SANSF} fontWeight={700} fontSize={20} fill="#33415e">来期の売上計画</text>
    <path d="M 30 160 H 300 M 30 160 V 50" stroke="#8a96aa" strokeWidth={3} />
    {[100, 160, 220].map(x => <rect key={x} x={x - 12} y={160 - (x - 40) * 0.5} width={24} height={(x - 40) * 0.5} fill="#9fb3d6" opacity={0.6} />)}
    <path d="M 40 150 L 100 128 L 160 134 L 220 96 L 290 70" fill="none" stroke="#2f5189" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Backs: React.FC<{down?: boolean}> = ({down}) => (
  <g>
    <Fig x={130} y={990} s={1.3} look={KATO} view="back" legs={false} tilt={down ? -4 : 0} />
    <Fig x={960} y={1000} s={1.3} look={MIKI} view="back" legs={false} tilt={down ? 4 : 0} />
  </g>
);
const Speaker: React.FC<{mood?: Mood; glass?: boolean; point?: boolean}> = ({mood = 'calm', glass, point = true}) => (
  <Fig x={330} y={378} s={0.55} look={YOU} mood={mood} glass={glass} armR={point ? [70, 52] : [8, 4]} lx={point ? 0.6 : 0} />
);
const Seated: React.FC<{mood: Mood; t: number}> = ({mood, t}) => (
  <g>
    {([[220, KATO], [540, MIKI], [860, SATO]] as const).map(([x, l], i) => (
      <g key={i}>
        <Chair x={x} y={640} />
        <Fig x={x} y={640} look={l} legs={false} mood={mood} ly={mood === 'down' ? 1 : 0} lx={mood === 'stern' ? (i - 1) * -0.6 : 0}
          armL={mood === 'down' ? [20, -70] : [8, 4]} armR={mood === 'down' ? [20, -70] : [8, 4]} tilt={mood === 'down' ? Math.sin(t * 0.8 + i) * 1.5 : 0} />
      </g>
    ))}
  </g>
);
const Papers: React.FC = () => <g><Sheet x={220} y={500} /><Sheet x={540} y={500} r={4} /><Sheet x={860} y={500} r={-4} /></g>;
// the memory of the meeting, as it comes back at night
const MeetingMemory: React.FC = () => (
  <RoomBack screen={<ScreenGraph />} fore={<Backs />}><Speaker mood="shock" point={false} /><Bubble x={470} y={110} text="え、えっと…" size={32} tx={350} ty={170} color={RED} /></RoomBack>
);
// the low tray by the colleague's pillow: his glasses folded, an empty cup of noodles
const Tray: React.FC = () => (
  <g transform="translate(70 436)">
    <rect x={-40} y={-10} width={110} height={36} rx={6} fill="#3a2c26" {...ln(2)} />
    <g transform="translate(-14 -2)" fill="none" {...ln(3, '#222')}><circle cx={-8} cy={0} r={8} /><circle cx={12} cy={0} r={8} /><path d="M 0 0 H 4" /></g>
    <path d="M 26 -30 L 58 -30 L 54 6 L 30 6 Z" fill="#f4efe4" {...ln(2)} /><rect x={26} y={-34} width={32} height={8} fill={RED} />
  </g>
);
const Zs: React.FC<{t: number}> = ({t}) => (
  <g>{[0, 1, 2].map(i => { const ph = (t * 0.45 + i / 3) % 1; return <text key={i} x={300 + ph * 60} y={340 - ph * 90} fontFamily={SANS} fontWeight={700} fontSize={26 + i * 6} fill="#f5e6c8" opacity={0.7 * Math.sin(ph * Math.PI)}>z</text>; })}</g>
);

// the office at night, a desk with a monitor; the person is drawn by the caller
const OfficeNight: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect width={SW} height={SH} fill="#141a2b" />
    <City x={40} y={40} w={420} h={250} seed={11} />
    <path d="M 40 40 H 460 V 290 H 40 Z M 250 40 V 290" fill="none" stroke="#0b0f1c" strokeWidth={10} />
    <rect y={400} width={SW} height={SH - 400} fill="#10141f" />
    <path d="M 0 410 L 1080 410 L 1080 440 L 0 440 Z" fill="#2c2620" />
    <g transform="translate(760 240)">
      <rect x={-130} y={-100} width={260} height={160} rx={8} fill="#0d1422" {...ln(4, '#05070c')} />
      <rect x={-118} y={-88} width={236} height={136} rx={4} fill="#9fc3ef" opacity={0.85} />
      <rect x={-12} y={60} width={24} height={60} fill="#1a1d26" /><rect x={-60} y={118} width={120} height={14} rx={4} fill="#1a1d26" />
    </g>
    <Glow x={760} y={240} r={360} ry={260} c="aCool" o={0.55} />
    {children}
    <Vignette />
  </g>
);

// the three things of the three illusions, drawn as objects (each about 160 high)
const ObjLamp: React.FC<{lit?: number}> = ({lit = 1}) => (
  <g>
    <path d="M 30 70 L 130 40 L 130 110 Z" fill="#fff1c8" opacity={0.35 * lit} />
    <g transform="translate(30 70) rotate(-10)"><Lamp lit={lit} /></g>
    <path d="M -40 74 L -60 150 M -40 74 L -20 150 M -50 120 H -30" fill="none" {...ln(5, '#3a3a40')} />
  </g>
);
const ObjGlass: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-60} y={-10} width={120} height={160} rx={10} fill="#cfeaf8" opacity={0.5} {...ln(3, '#e9f7ff')} />
    <path d="M -40 20 L -10 -2 M -40 50 L 10 12" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    <Heart x={0} y={80} k={1.1 * beat(t)} />
  </g>
);
const ObjSheet: React.FC<{p?: number}> = ({p = 1}) => (
  <g>
    <rect x={-70} y={-10} width={140} height={170} rx={4} fill="#f2eee4" {...ln(2.5)} />
    <text x={0} y={22} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={20} fill="#33415e">評価</text>
    <path d="M -50 140 H 54 M -50 140 V 40" stroke="#9a958c" strokeWidth={3} />
    <Line d="M -44 56 L -12 66 L 10 104 L 46 132" c={RED} w={6} p={p} />
  </g>
);
// a sheet of the ratings, on the desk (shot of 本人が恐れるより)
const RatingSheet: React.FC<{x: number; r: number; title: string; d: string; c: string; p: number; k: number}> = ({x, r, title, d, c, p, k}) => (k <= 0 ? null : (
  <g transform={`translate(${x} 330) rotate(${r}) scale(${k})`} filter="url(#aShadow)">
    <rect x={-190} y={-200} width={380} height={300} rx={4} fill="#f3efe5" {...ln(2.5)} />
    <text x={0} y={-150} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={32} fill="#2a2f3a">{title}</text>
    <path d="M -150 60 H 160 M -150 60 V -110" stroke="#9a958c" strokeWidth={3} />
    <path d="M -140 -80 L -40 -84" fill="none" stroke="#5a6478" strokeWidth={7} strokeLinecap="round" />
    <Line d={d} c={c} w={8} p={p} />
  </g>
));
const Gauge: React.FC<{x: number; v: number; t: number}> = ({x, v, t}) => (
  <g transform={`translate(${x} 250)`}>
    <path d="M -150 0 A 150 150 0 0 1 150 0" fill="none" stroke="#3a4260" strokeWidth={26} />
    <path d="M -150 0 A 150 150 0 0 1 -75 -130" fill="none" stroke="#5fae7a" strokeWidth={26} />
    <path d="M -75 -130 A 150 150 0 0 1 75 -130" fill="none" stroke="#e6b94e" strokeWidth={26} />
    <path d="M 75 -130 A 150 150 0 0 1 150 0" fill="none" stroke={RED} strokeWidth={26} />
    <g transform={`rotate(${-90 + 180 * v + Math.sin(t * 20) * 2 * v})`}><path d="M -7 0 L 0 -130 L 7 0 Z" fill="#f2ead6" {...ln(2)} /></g>
    <circle r={14} fill="#1c2236" {...ln(3, '#f2ead6')} />
  </g>
);

// ---------- the pictures, one after the other ----------
type V3 = [number, number, number];
type Shot = {a: number; chapter: string; cam?: [V3, V3]; draw: (t: number) => React.ReactNode};
const C0 = 'はじめに', C1 = '錯覚①　全員が見ている', C1b = '錯覚①　スポットライト効果', C2 = '錯覚②　全部ばれている', C2b = '錯覚②　透明性の錯覚', C3 = '錯覚③　評価が下がった', CE = 'むすび', CQ = 'あなたは？';
const shots: Shot[] = [
  // 会議で、一言だけ、言葉に詰まった。
  {a: 0, chapter: C0, cam: [[540, 304, 1.0], [430, 250, 1.32]], draw: (t) => {
    const stuck = t >= T.at(0, '詰まった') - 0.3;
    return (
      <RoomBack screen={<ScreenGraph />} fore={<Backs />}>
        <Speaker mood={stuck ? 'shock' : 'calm'} point={!stuck} />
        {!stuck && <Bubble x={470} y={110} text="来期の売上は…" size={28} tx={350} ty={170} k={pop(t, 0.15)} />}
        {stuck && <Bubble x={470} y={110} text="え、えっと…" size={32} tx={350} ty={170} color={RED} shake={Math.sin(t * 50) * 2.5} />}
      </RoomBack>
    );
  }},
  // その夜、布団に入っても、そのときの沈黙が、頭の中で何度もよみがえる。
  {a: T.s(1), chapter: C0, cam: [[540, 304, 1.0], [470, 260, 1.18]], draw: (t) => {
    const m = prog(t, T.at(1, 'そのときの') - 0.2, 0.5), again = t >= T.at(1, '何度も');
    const n = again ? Math.min(3, 1 + Math.floor((t - T.at(1, '何度も')) / 0.55)) : 1;
    return (
      <Bedroom ceiling={<g>{Array.from({length: n}).map((_, k) => (
        <Memory key={k} id={`mem1-${k}`} x={250 + k * 34} y={24 + k * 20} w={520} h={292} o={m * (k === n - 1 ? 0.78 : 0.3)}>
          <g transform={`translate(${250 + k * 34} ${24 + k * 20}) scale(${520 / SW})`}><MeetingMemory /></g>
        </Memory>
      ))}</g>}>
        <Futon c="#33467a"><LyingHead x={236} y={414} s={1.1} look={YOU} mood="worried" /></Futon>
        <Vignette />
      </Bedroom>
    );
  }},
  // ところが、隣の席の同僚は、そんなことをもう覚えていない。
  {a: T.s(2), chapter: C0, cam: [[540, 304, 1.0], [400, 330, 1.25]], draw: (t) => (
    <Bedroom warm>
      <Tray />
      <Futon c="#8c6a3c"><LyingHead x={236} y={414} s={1.1} look={SATO} mood="sleep" /></Futon>
      <Zs t={t} />
      <Glow x={300} y={400} r={260} o={0.25} />
      <Vignette />
    </Bedroom>
  )},
  // 同じ会議室にいたのに、二人には、まったく違う世界が見えていたのだ。
  {a: T.s(3), chapter: C0, draw: (t) => {
    const split = easeOut(prog(t, T.at(3, '二人には') - 0.1, 0.5));
    const left = lerp(SW, 540, split);
    return (
      <g>
        <svg x={0} y={0} width={left} height={SH} viewBox={`${(SW - left) / 2} 0 ${left} ${SH}`} preserveAspectRatio="xMidYMid slice">
          <RoomFront dim={0.15} table={<Papers />}><Seated mood="stern" t={t} /></RoomFront>
          <Tint c="#d0584a" o={0.35} />
        </svg>
        {split > 0 && <g transform={`translate(${left} 0)`}>
          <svg x={0} y={0} width={540} height={SH} viewBox="270 0 540 608" preserveAspectRatio="xMidYMid slice">
            <RoomFront table={<Papers />}><Seated mood="down" t={t} /></RoomFront>
          </svg>
          <path d="M 0 0 V 608" stroke="#f2ead6" strokeWidth={6} />
        </g>}
        <Tag x={170} y={118} text="あなたの世界" size={30} color={RED} k={pop(t, T.at(3, '二人には') + 0.2)} rot={-3} />
        <Tag x={720} y={118} text="同僚の世界" size={30} color="#2f5189" k={pop(t, T.at(3, '二人には') + 0.45)} rot={2} />
      </g>
    );
  }},
  // 人の目が気になってしまうのは、気が弱いからではない。
  {a: T.s(4), chapter: C0, cam: [[540, 304, 1.0], [480, 330, 1.12]], draw: (t) => {
    const note = pop(t, T.at(4, '気が弱い') - 0.1), x = T.at(4, 'ではない') - 0.15, fall = easeOut(prog(t, x + 0.45, 0.8));
    return (
      <OfficeNight>
        <Chair x={460} y={830} s={1.25} />
        <Fig x={460} y={830} s={1.25} look={YOU} view="back" legs={false} tilt={-3} armL={[22, 40]} armR={[22, 40]} />
        {note > 0 && <g transform={`translate(${460 + fall * 60} ${452 + fall * 300}) rotate(${-5 + fall * 70})`} opacity={1 - fall}>
          <g transform={`scale(${note})`}>
            <rect x={-96} y={-40} width={192} height={80} fill="#f7e27c" filter="url(#aShadow)" />
            <text x={0} y={14} textAnchor="middle" fontFamily={PEN} fontWeight={600} fontSize={40} fill="#2a2420">気が弱い</text>
            <Line d="M -80 -26 L 80 26" c={RED} w={9} p={prog(t, x, 0.18)} /><Line d="M 80 -26 L -80 26" c={RED} w={9} p={prog(t, x + 0.16, 0.18)} />
          </g>
        </g>}
      </OfficeNight>
    );
  }},
  // あの会議室で、あなたの頭の中には、3つの錯覚が起きていた。
  {a: T.s(5), chapter: C0, cam: [[540, 304, 1.0], [520, 280, 1.08]], draw: (t) => {
    const a0 = T.at(5, '3つの') - 0.1, mem = prog(t, T.s(5), 0.4) * (1 - prog(t, a0, 0.3));
    return (
      <g>
        <rect width={SW} height={SH} fill="#121728" />
        <Glow x={520} y={260} r={460} c="aCool" o={0.35} />
        <path d="M 230 640 L 232 520 C 180 470 160 400 170 330 C 180 180 300 50 470 40 C 640 32 760 140 772 270 C 776 310 792 336 822 384 C 832 400 822 408 800 410 L 800 446 C 800 476 780 486 750 482 L 730 480 C 734 526 716 548 670 548 L 620 552 L 620 640 Z" fill="#232b45" {...ln(4, '#7d93c8')} />
        <Memory id="mem5" x={270} y={90} w={420} h={240} o={mem * 0.7}>
          <g transform={`translate(270 90) scale(${420 / SW})`}><MeetingMemory /></g>
        </Memory>
        {[0, 1, 2].map(k => {
          const kk = pop(t, a0 + k * 0.3);
          if (!kk) return null;
          const ox = 300 + k * 172, oy = 140;
          return (<g key={k}>
            <Glow x={ox} y={oy + 70} r={120} o={0.5 * kk} c={k === 1 ? 'aCool' : 'aAmber'} />
            <g transform={`translate(${ox} ${oy}) scale(${0.8 * kk})`}>{k === 0 ? <g transform="translate(-30 -10)"><ObjLamp /></g> : k === 1 ? <ObjGlass t={t} /> : <ObjSheet />}</g>
            <g transform={`translate(${ox - 58} ${oy - 22}) scale(${kk})`}><circle r={19} fill={RED} {...ln(2.5)} /><text y={8} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={22} fill="#fff">{['①', '②', '③'][k]}</text></g>
          </g>);
        })}
        <Vignette />
      </g>
    );
  }},
  // 一つ目は、あの瞬間、全員が自分を見ていた、という錯覚。
  {a: T.s(6), chapter: C1, cam: [[540, 304, 1.0], [540, 260, 1.25]], draw: (t) => (
    <g>
      <RoomFront dim={0.2} table={<Papers />}><Seated mood="stern" t={t} /></RoomFront>
      <Tint c="#d0584a" o={0.18 + 0.22 * prog(t, T.at(6, '全員が') - 0.1, 0.6)} />
      <Vignette o={1.2} />
    </g>
  )},
  // だが実際には、ほとんどの人は、手元の資料か、次の自分の発言のことを考えていた。
  {a: T.s(7), chapter: C1, cam: [[560, 300, 1.12], [540, 304, 1.0]], draw: (t) => (
    <g>
      <RoomFront table={<Papers />}><Seated mood="down" t={t} /></RoomFront>
      <Tag x={220} y={110} text="この数字、合ってる？" size={26} k={pop(t, T.at(7, '手元の資料') - 0.1)} rot={-3} />
      <Tag x={570} y={92} text="資料、どこだっけ" size={26} k={pop(t, T.at(7, '手元の資料') + 0.25)} rot={2} />
      <Tag x={870} y={118} text="次、何を言おう…" size={26} k={pop(t, T.at(7, '次の自分') - 0.1)} rot={-2} />
    </g>
  )},
  // 心理学では、これをスポットライト効果と呼ぶ。
  {a: T.s(8), chapter: C1b, cam: [[540, 304, 1.0], [400, 230, 1.3]], draw: (t) => (
    <RoomBack screen={<ScreenGraph />} dim={0.75 * prog(t, T.s(8), 0.3)} fore={<Backs />}>
      <Speaker mood="shock" point={false} />
      <TopBeam o={prog(t, T.s(8) + 0.2, 0.3)} />
      <Tag x={620} y={86} text="スポットライト効果" size={32} color={RED} k={pop(t, T.at(8, 'スポットライト') - 0.1)} rot={-2} />
    </RoomBack>
  )},
  // 人は、自分が見られている量を、実際のおよそ2倍に感じてしまう。
  {a: T.s(9), chapter: C1b, cam: [[540, 300, 1.05], [560, 290, 1.12]], draw: (t) => {
    const g1 = easeOut(prog(t, T.at(9, '見られている') - 0.1, 0.8)), g2 = easeOut(prog(t, T.at(9, '実際の') - 0.1, 0.6));
    return (
      <g>
        <rect width={SW} height={SH} fill="#1c2338" />
        <rect x={140} y={34} width={800} height={470} fill="url(#aScreen)" {...ln(4, '#0c101c')} />
        <Glow x={540} y={270} r={620} ry={380} c="aCool" o={0.3} />
        <text x={560} y={108} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={34} fill="#33415e">自分が見られている量</text>
        <path d="M 240 430 H 840" stroke="#5a6478" strokeWidth={4} />
        <rect x={320} y={430 - 280 * g1} width={150} height={280 * g1} fill={RED} {...ln(2.5)} />
        <rect x={610} y={430 - 140 * g2} width={150} height={140 * g2} fill="#3d6fb6" {...ln(2.5)} />
        <text x={395} y={474} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={30} fill="#2a2f3a">感じた量</text>
        <text x={685} y={474} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={30} fill="#2a2f3a">実際</text>
        {t >= T.at(9, '2倍') - 0.1 && <g>
          <Line d="M 486 158 C 560 160 600 200 640 272" c={RED} w={6} p={prog(t, T.at(9, '2倍') - 0.1, 0.3)} />
          <text x={640} y={222} fontFamily={PEN} fontWeight={600} fontSize={54} fill={RED} opacity={prog(t, T.at(9, '2倍'), 0.2)}>約2倍</text>
        </g>}
        <Fig x={150} y={720} s={1.05} look={YOU} view="back" legs={false} tilt={5} />
        <Vignette o={0.7} />
      </g>
    );
  }},
  // スポットライトは、周りがあなたに当てていたのではない。
  {a: T.s(10), chapter: C1b, cam: [[400, 220, 1.4], [540, 304, 1.0]], draw: (t) => (
    <RoomBack screen={<ScreenGraph />} dim={0.75} fore={<g>
      <Fig x={150} y={930} s={1.3} look={KATO} view="back" legs={false} tilt={-4} />
      <Fig x={940} y={940} s={1.3} look={MIKI} view="back" legs={false} tilt={4} />
      <Tag x={190} y={330} text="見ていない" size={28} k={pop(t, T.at(10, '周りが') - 0.1)} rot={-4} color="#4a4f5e" />
      <Tag x={900} y={336} text="見ていない" size={28} k={pop(t, T.at(10, '周りが') + 0.2)} rot={3} color="#4a4f5e" /></g>}>
      <Speaker mood="worried" point={false} />
      <TopBeam o={1} />
    </RoomBack>
  )},
  // あなたが、自分に当てていたのだ。
  {a: T.s(11), chapter: C1b, cam: [[540, 300, 1.0], [560, 280, 1.08]], draw: (t) => {
    const up = ease(prog(t, T.s(11), 0.7)), lit = prog(t, T.at(11, '自分に') - 0.2, 0.3), top = 1 - prog(t, T.s(11), 0.35);
    const a: [number, number] = [lerp(8, 135, up), lerp(4, 160, up)];
    const h = handAt(1, a), s = 1.05, hx = 540 + s * h.hx, hy = 700 + s * h.hy, fx = 540, fy = 700 - s * 392;
    const ang = Math.atan2(fy - hy, fx - hx) * 180 / Math.PI;
    return (
      <g>
        <rect width={SW} height={SH} fill="#0f1322" />
        <path d={`M 514 -10 L 566 -10 L 680 ${SH} L 400 ${SH} Z`} fill="url(#aBeam)" opacity={top} style={{mixBlendMode: 'screen'}} />
        <Fig x={540} y={700} s={s} look={YOU} mood={lit > 0.5 ? 'calm' : 'worried'} armR={a} />
        <BeamTo x0={hx} y0={hy} x1={fx - 70} y1={fy + 40} w0={60} w1={230} o={lit} />
        <Glow x={fx} y={fy} r={150} c="aWhite" o={0.45 * lit} />
        <g transform={`translate(${hx} ${hy}) rotate(${ang}) scale(0.8)`}><Lamp lit={lit} /></g>
        <Vignette o={1.1} />
      </g>
    );
  }},
  // 二つ目は、顔が熱くなったのも、声が上ずったのも、全部ばれていた、という錯覚。
  {a: T.s(12), chapter: C2, cam: [[540, 300, 1.0], [540, 280, 1.08]], draw: (t) => {
    const heat = prog(t, T.at(12, '顔が熱く') - 0.1, 0.8), voice = t >= T.at(12, '声が') - 0.1;
    return (
      <g>
        <rect width={SW} height={SH} fill="#26304c" />
        <Glow x={300} y={120} r={500} c="aCool" o={0.3} />
        <g transform="translate(540 248)"><BigFace look={YOU} heat={heat} sweat={heat} t={t} /></g>
        {voice && <g>
          <path d={`M 600 352 ${Array.from({length: 9}).map((_, k) => `L ${620 + k * 22} ${352 + (k % 2 ? -1 : 1) * (8 + 6 * Math.sin(t * 34 + k))}`).join(' ')}`} fill="none" stroke="#f2ead6" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <Bubble x={880} y={250} text="そ、その…" size={34} tx={810} ty={340} color={RED} shake={Math.sin(t * 46) * 2} k={pop(t, T.at(12, '声が') - 0.1)} />
        </g>}
        <Vignette o={0.9} />
      </g>
    );
  }},
  {a: T.at(12, '全部ばれて') - 0.15, chapter: C2, cam: [[360, 230, 1.75], [370, 240, 1.9]], draw: (t) => (
    <RoomBack screen={<ScreenGraph />} fore={<Backs />}>
      <Speaker mood="worried" glass point={false} />
      <Glow x={330} y={228} r={50} c="aRed" o={0.8} />
      <Heart x={330} y={230} k={0.4 * beat(t)} />
      <Tag x={200} y={156} text="全部ばれてる…" size={24} color={RED} k={pop(t, T.at(12, '全部ばれて'))} rot={-3} />
    </RoomBack>
  )},
  // これは、透明性の錯覚と呼ばれる。
  {a: T.s(13), chapter: C2b, cam: [[370, 240, 1.9], [360, 220, 1.55]], draw: (t) => (
    <RoomBack screen={<ScreenGraph />} fore={<Backs />}>
      <Speaker mood="worried" glass point={false} />
      <Glow x={330} y={228} r={50} c="aRed" o={0.8} />
      <Heart x={330} y={230} k={0.4 * beat(t)} />
      <Tag x={370} y={92} text="透明性の錯覚" size={30} color="#2f5189" k={pop(t, T.at(13, '透明性') - 0.1)} rot={-2} />
    </RoomBack>
  )},
  // 話し手が思うほど、聞き手は、緊張に気づいていない。
  {a: T.s(14), chapter: C2b, draw: (t) => {
    const g1 = easeOut(prog(t, T.at(14, '話し手') - 0.1, 0.7)), g2 = easeOut(prog(t, T.at(14, '聞き手') - 0.1, 0.7));
    return (
      <g>
        <rect width={540} height={SH} fill="#2d2232" /><rect x={540} width={540} height={SH} fill="#1f2a3e" />
        <g transform="translate(372 70) scale(0.72) translate(0 250)"><Gauge x={0} v={0.92 * g1} t={t} /></g>
        <g transform="translate(912 70) scale(0.72) translate(0 250)"><Gauge x={0} v={0.24 * g2} t={t} /></g>
        <Fig x={120} y={650} s={0.95} look={YOU} mood="worried" legs={false} />
        <Fig x={660} y={650} s={0.95} look={SATO} mood="calm" legs={false} lx={-1} />
        <path d="M 540 0 V 608" stroke="#f2ead6" strokeWidth={5} />
        <Tag x={300} y={98} text="話し手「ばれてる！」" size={26} color={RED} k={pop(t, T.at(14, '話し手') - 0.1)} rot={-2} />
        <Tag x={830} y={98} text="聞き手「ふつうだな」" size={26} color="#2f5189" k={pop(t, T.at(14, '聞き手') - 0.1)} rot={2} />
        <Vignette o={0.7} />
      </g>
    );
  }},
  // あなたの焦りは、会議室の誰にも、ほとんど見えていなかった。
  {a: T.s(15), chapter: C2b, cam: [[540, 304, 1.0], [500, 280, 1.1]], draw: (t) => (
    <RoomBack screen={<ScreenGraph />} fore={<g>
      <Fig x={190} y={950} s={1.55} look={SATO} view="back" legs={false} />
      <Tag x={170} y={196} text="いつも通りだな" size={28} k={pop(t, T.at(15, '会議室の') - 0.1)} rot={-3} />
    </g>}>
      <Speaker mood="calm" />
    </RoomBack>
  )},
  // 三つ目は、あの一言で、自分の評価が下がった、という錯覚。
  {a: T.s(16), chapter: C3, cam: [[540, 304, 1.0], [560, 290, 1.08]], draw: (t) => {
    const fall = prog(t, T.at(16, '下がった') - 0.25, 0.7);
    return (
      <g>
        <rect width={SW} height={SH} fill="#1d1218" />
        <rect x={250} y={40} width={620} height={380} fill="#f1e9e4" {...ln(4, '#0c0a0c')} />
        <Glow x={560} y={230} r={520} c="aRed" o={0.35} />
        <text x={560} y={100} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={36} fill="#3a2a2a">あなたの評価</text>
        <path d="M 300 380 H 830 M 300 380 V 130" stroke="#8a7a7a" strokeWidth={4} />
        <path d="M 310 170 L 420 160 L 520 172" fill="none" stroke="#3d6fb6" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <Line d="M 520 172 L 590 260 L 640 300 L 800 370" c={RED} w={10} p={fall} />
        {fall > 0.6 && <path d="M 790 330 L 812 376 L 762 380" fill="none" {...ln(10, RED)} opacity={prog(t, T.at(16, '下がった') + 0.2, 0.2)} />}
        <Fig x={560} y={800} s={1.1} look={YOU} view="back" legs={false} tilt={-2} armL={[4, 2]} armR={[4, 2]} />
        <Vignette o={1.1} />
      </g>
    );
  }},
  // だが、失敗を見ていた人は、…
  {a: T.s(17), chapter: C3, cam: [[540, 290, 1.08], [540, 304, 1.0]], draw: (t) => (
    <g>
      <RoomFront table={<Papers />}><Seated mood="soft" t={t} /></RoomFront>
      <Glow x={540} y={200} r={600} o={0.25} />
    </g>
  )},
  // …本人が恐れるより、ずっと甘く評価することがわかっている。
  {a: T.at(17, '本人が') - 0.15, chapter: C3, cam: [[540, 320, 1.08], [540, 304, 1.0]], draw: (t) => {
    const p1 = prog(t, T.at(17, '本人が'), 0.8), p2 = prog(t, T.at(17, 'ずっと甘く') - 0.1, 0.7), ring = prog(t, T.at(17, '評価する') - 0.1, 0.5);
    return (
      <Desk>
        <RatingSheet x={300} r={-3} title="本人が恐れた評価" d="M -40 -84 L 10 -10 L 60 30 L 140 50" c={RED} p={p1} k={pop(t, T.at(17, '本人が') - 0.15)} />
        <RatingSheet x={780} r={2} title="見ていた人の評価" d="M -40 -84 L 20 -76 L 70 -80 L 140 -84" c="#3d6fb6" p={p2} k={pop(t, T.at(17, 'ずっと甘く') - 0.2)} />
        {ring > 0 && <g>
          <ellipse cx={780} cy={330} rx={230} ry={196} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} fill="none" stroke={RED} strokeWidth={7} transform="rotate(-4 780 330)" opacity={0.85} />
          <text x={800} y={84} textAnchor="middle" fontFamily={PEN} fontWeight={600} fontSize={46} fill={RED} opacity={prog(t, T.at(17, '評価する') + 0.2, 0.3)} transform="rotate(-4 800 84)">ずっと甘い</text>
        </g>}
      </Desk>
    );
  }},
  // 同僚が見ているのは、あの一言ではなく、毎日のあなただからだ。
  {a: T.s(18), chapter: C3, cam: [[330, 300, 1.7], [540, 304, 1.0]], draw: (t) => {
    const days = [['月', '資料が見やすい'], ['火', '電話を代わってくれた'], ['水', '会議で少し詰まった'], ['木', '締め切りに間に合った'], ['金', '差し入れ、ありがとう']];
    const more = [['月', '朝がいつも早い'], ['火', '新人にていねい'], ['水', '説明がわかりやすい'], ['木', '片づけを手伝ってくれた'], ['金', 'よく笑う']];
    const hl = prog(t, T.at(18, '毎日の') - 0.2, 0.9);
    const page = (x: number, rows: string[][], off: number) => rows.map(([d, s], i) => {
      const bad = off === 0 && i === 2, y = 150 + i * 64;
      return (
        <g key={i}>
          {!bad && <rect x={x - 6} y={y - 30} width={(tw(s, 30) + 70) * clamp(hl * 10 - (off + i) * 0.9)} height={38} fill="#f6e06a" opacity={0.75} />}
          <text x={x} y={y} fontFamily={PEN} fontWeight={600} fontSize={bad ? 24 : 30} fill={bad ? '#8a8578' : '#2a2a32'}>{d}　{s}</text>
        </g>
      );
    });
    return (
      <Desk lamp={0.9}>
        <path d="M 120 80 L 540 70 L 540 560 L 110 572 Z" fill="#f4f0e6" {...ln(3)} />
        <path d="M 540 70 L 960 80 L 970 572 L 540 560 Z" fill="#f1ede2" {...ln(3)} />
        <path d="M 540 70 V 560" stroke="#c9c1b0" strokeWidth={6} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M 150 ${158 + i * 64} H 510 M 570 ${158 + i * 64} H 930`} stroke="#c8d3e2" strokeWidth={2} />)}
        {page(170, days, 0)}{page(590, more, 5)}
        {t >= T.at(18, 'あの一言') - 0.1 && t < T.at(18, '毎日の') && <ellipse cx={330} cy={270} rx={200} ry={30} fill="none" stroke="#8a8578" strokeWidth={3} strokeDasharray="8 8" />}
      </Desk>
    );
  }},
  // 3つの錯覚に共通しているのは、あなたが自分を、周りよりずっと厳しい目で見ている、ということだ。
  {a: T.s(19), chapter: CE, cam: [[540, 304, 1.0], [600, 260, 1.15]], draw: (t) => {
    const me = prog(t, T.at(19, 'あなたが') - 0.2, 0.6), others = prog(t, T.at(19, '周りより') - 0.2, 0.6);
    return (
      <g>
        <rect width={SW} height={SH} fill="#0e1324" />
        <City x={0} y={20} w={SW} h={470} seed={21} />
        {[0, 360, 720, 1080].map(x => <rect key={x} x={x - 8} y={16} width={16} height={480} fill="#0a0d18" />)}
        <rect x={0} y={14} width={SW} height={12} fill="#0a0d18" /><rect x={0} y={486} width={SW} height={122} fill="#151a2a" />
        <g opacity={0.62 * others} style={{mixBlendMode: 'screen'}}>
          <Fig x={890} y={620} s={0.86} look={MIKI} mood="soft" legs={false} lx={-1} />
          <Fig x={1015} y={628} s={0.86} look={KATO} mood="soft" legs={false} lx={-1} />
        </g>
        <g opacity={0.72 * me} style={{mixBlendMode: 'screen'}}><Fig x={690} y={700} s={1.12} look={YOU} mood="stern" legs={false} /></g>
        <Fig x={330} y={720} s={1.18} look={YOU} view="back" legs={false} />
        <Tag x={690} y={86} text="自分の目" size={30} color={RED} k={pop(t, T.at(19, '自分を') - 0.1)} rot={-2} />
        <Tag x={950} y={236} text="周りの目" size={28} color="#2f5189" k={pop(t, T.at(19, '周りより'))} rot={2} />
        <Vignette />
      </g>
    );
  }},
  // 人の目が気になるのは、それだけ、周りの人を大切にしている証拠でもある。
  {a: T.s(20), chapter: CE, cam: [[540, 304, 1.0], [520, 280, 1.12]], draw: (t) => {
    const warm = prog(t, T.at(20, '大切に') - 0.3, 0.8);
    const cup = <g transform="translate(6 -4)"><path d="M -14 -20 L 14 -20 L 11 14 L -11 14 Z" fill="#f4efe4" {...ln(2)} /><rect x={-14} y={-10} width={28} height={9} fill="#8a5a3a" /></g>;
    return (
      <g>
        <rect width={SW} height={SH} fill="#5a4436" />
        <City x={0} y={20} w={SW} h={300} seed={31} warm />
        {[0, 360, 720, 1080].map(x => <rect key={x} x={x - 7} y={16} width={14} height={310} fill="#3a2a22" />)}
        <rect y={320} width={SW} height={SH - 320} fill="#6a5040" />
        <Fig x={930} y={640} s={0.9} look={MIKI} mood="smile" legs={false} lx={-1} />
        <path d="M 520 470 L 1100 470 L 1100 608 L 520 608 Z" fill="#7a5a44" {...ln(3)} />
        <Chair x={730} y={700} s={1.05} />
        <Fig x={730} y={700} s={1.05} look={SATO} mood="smile" legs={false} lx={-1} />
        <Fig x={330} y={700} s={1.05} look={YOU} mood={warm > 0.3 ? 'smile' : 'soft'} lx={1} armR={[62, 70]} holdR={cup} />
        <Glow x={480} y={250} r={620} o={0.25 + 0.45 * warm} />
        <Vignette o={0.6} />
      </g>
    );
  }},
  // だから今夜、布団の中で、あの一言がまたよみがえったら、…
  {a: T.s(21), chapter: CE, cam: [[540, 304, 1.0], [470, 270, 1.15]], draw: (t) => (
    <Bedroom ceiling={
      <Memory id="mem21" x={250} y={24} w={520} h={292} o={0.78 * prog(t, T.at(21, 'あの一言') - 0.2, 0.5)}>
        <g transform={`translate(250 24) scale(${520 / SW})`}><MeetingMemory /></g>
      </Memory>}>
      <Futon c="#33467a"><LyingHead x={236} y={414} s={1.1} look={YOU} mood="worried" /></Futon>
      <Vignette />
    </Bedroom>
  )},
  // …隣の席の同僚の顔を思い出してほしい。
  {a: T.at(21, '隣の席') - 0.15, chapter: CE, cam: [[470, 270, 1.15], [470, 250, 1.22]], draw: (t) => (
    <Bedroom ceiling={
      <Memory id="mem21b" x={330} y={30} w={380} h={280} o={0.75 * prog(t, T.at(21, '隣の席') - 0.15, 0.5)}>
        <rect x={330} y={30} width={380} height={280} fill="#3b2f3a" />
        <Glow x={520} y={170} r={220} o={0.5} />
        <Fig x={520} y={760} s={1.45} look={SATO} mood="smile" legs={false} />
      </Memory>}>
      <Futon c="#33467a"><LyingHead x={236} y={414} s={1.1} look={YOU} mood="calm" /></Futon>
      <Vignette />
    </Bedroom>
  )},
  // あの人は、もう、覚えていない。
  {a: T.s(22), chapter: CE, cam: [[420, 360, 1.3], [400, 380, 1.45]], draw: (t) => (
    <Bedroom warm>
      <Tray />
      <Futon c="#8c6a3c"><LyingHead x={236} y={414} s={1.1} look={SATO} mood="sleep" /></Futon>
      <Zs t={t} />
      <Glow x={300} y={400} r={260} o={0.25} />
      <Vignette />
    </Bedroom>
  )},
  // コメント欄で聞かせてほしい。
  {a: T.s(23), chapter: CQ, cam: [[540, 304, 1.0], [540, 290, 1.1]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#0d1120" />
      <Glow x={540} y={300} r={460} c="aCool" o={0.45} />
      <g transform="translate(540 285) rotate(-5) scale(0.78)">
        <rect x={-170} y={-300} width={340} height={600} rx={40} fill="#15171e" {...ln(4, '#05060a')} />
        <rect x={-150} y={-270} width={300} height={540} rx={20} fill="#f3f4f7" />
        <text x={-128} y={-226} fontFamily={SANSF} fontWeight={700} fontSize={26} fill="#22252e">コメント</text>
        {[0, 1, 2].map(i => <g key={i} transform={`translate(-128 ${-180 + i * 92})`}><circle cx={18} cy={18} r={18} fill={['#c9b8a6', '#a6b9c9', '#b9c9a6'][i]} /><rect x={48} y={4} width={170 - i * 30} height={12} rx={6} fill="#c9ccd4" /><rect x={48} y={26} width={120} height={12} rx={6} fill="#dcdee4" /></g>)}
        <rect x={-130} y={150} width={260} height={50} rx={25} fill="#fff" {...ln(2, '#c9ccd4')} />
        <text x={-110} y={184} fontFamily={SANSF} fontSize={22} fill="#9a9ea8">コメントを追加…</text>
        {(t * 2) % 1 < 0.5 && <rect x={66} y={162} width={3} height={28} fill="#2f5189" />}
      </g>
    </g>
  )},
  // 3つの錯覚のうち、あなたに一番当てはまったのは、どれだったか。
  {a: T.s(24), chapter: CQ, cam: [[540, 304, 1.0], [540, 290, 1.06]], draw: (t) => {
    const names = ['スポットライト効果', '透明性の錯覚', '評価が下がった'];
    const lit = t < T.e(24) ? Math.floor((t - T.s(24)) * 1.3) % 3 : -1;
    return (
      <Desk lamp={0.5}>
        {[0, 1, 2].map(k => {
          const kk = pop(t, T.s(24) + k * 0.25), x = 220 + k * 320;
          if (!kk) return null;
          return (<g key={k}>
            <Glow x={x} y={300} r={170} o={lit === k ? 0.7 : 0.15} c={k === 1 ? 'aCool' : 'aAmber'} />
            <g transform={`translate(${x} ${k === 0 ? 210 : 190}) scale(${0.85 * kk})`}>{k === 0 ? <g transform="translate(-40 -10)"><ObjLamp lit={lit === 0 ? 1 : 0.4} /></g> : k === 1 ? <ObjGlass t={t} /> : <ObjSheet />}</g>
            <Tag x={x} y={440} text={`${['①', '②', '③'][k]} ${names[k]}`} size={26} k={kk} rot={k === 1 ? 1 : -2} color={lit === k ? RED : '#2a2420'} />
          </g>);
        })}
      </Desk>
    );
  }},
];

// ---------- the words: one phrase at a time, as the voice says it ----------
type Phrase = {a: number; b: number; s: string};
const phrases: Phrase[] = [];
TM.lines.forEach((line) => {
  const chars = [...line.text];
  let from = 0;
  chars.forEach((ch, i) => {
    if (ch === '、' || ch === '。' || i === chars.length - 1) {
      const s = chars.slice(from, i + 1).join('').replace(/[、。]$/, '');
      if (s) phrases.push({a: line.start + line.chars[from][0], b: line.start + line.chars[i][1], s});
      from = i + 1;
    }
  });
});
// short pieces join the next one, so that no word flashes by
for (let i = phrases.length - 2; i >= 0; i--) {
  if ([...phrases[i].s].length <= 4 && phrases[i + 1].a - phrases[i].b < 0.4) { phrases[i + 1] = {a: phrases[i].a, b: phrases[i + 1].b, s: phrases[i].s + '、' + phrases[i + 1].s}; phrases.splice(i, 1); }
}

const Title: React.FC = () => (
  <g>
    <text x={60} y={300} fontFamily={SANS} fontWeight={400} fontSize={34} fill="#9c9ca6">心理のはなし</text>
    <rect x={60} y={322} width={60} height={7} fill={RED} />
    <text x={60} y={455} fontFamily={SANS} fontWeight={700} fontSize={84} fill="#fbfaf4">人の目が気になる人に</text>
    <text x={60} y={568} fontFamily={SANS} fontWeight={700} fontSize={84} fill="#fbfaf4">起きている<tspan fill="#e8383d">3つの錯覚</tspan></text>
  </g>
);

const camOf = (c: V3) => {
  const z = c[2], x = clamp(c[0], 540 / z, SW - 540 / z), y = clamp(c[1], 304 / z, SH - 304 / z);
  return `translate(540 304) scale(${z}) translate(${-x} ${-y})`;
};
const Picture: React.FC<{i: number; t: number}> = ({i, t}) => {
  const s = shots[i], end = i + 1 < shots.length ? shots[i + 1].a : T.total;
  const p = ease(clamp((t - s.a) / Math.max(0.5, end - s.a)));
  const c: V3 = s.cam ? [lerp(s.cam[0][0], s.cam[1][0], p), lerp(s.cam[0][1], s.cam[1][1], p), lerp(s.cam[0][2], s.cam[1][2], p)] : [540, 304, 1];
  return <g transform={camOf(c)}>{s.draw(t)}</g>;
};

export const KokoroVideo: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const all: Promise<unknown>[] = [];
    document.fonts.forEach(f => { all.push(f.load().catch(() => null)); });
    Promise.all(all).then(() => document.fonts.ready).then(() => continueRender(handle));
  }, [handle]);
  let i = 0;
  shots.forEach((s, k) => { if (t >= s.a) i = k; });
  const cur = shots[i];
  const fadeIn = clamp((t - cur.a) / 0.22);
  const ph = phrases.find(p => t >= p.a - 0.05 && t < p.b + 0.35) || null;
  const chapterNo = t >= T.s(19) ? 4 : t >= T.s(16) ? 3 : t >= T.s(12) ? 2 : t >= T.s(6) ? 1 : 0;
  const chW = tw(cur.chapter, 28) + 34;
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <ArtDefs />
        <rect width={W} height={H} fill={BG} />
        <Title />
        <defs><clipPath id="stage"><rect x={0} y={SY} width={SW} height={SH} /></clipPath>
          <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.66" /></linearGradient></defs>
        <g clipPath="url(#stage)">
          <g transform={`translate(0 ${SY})`}>
            {fadeIn < 1 && i > 0 && <Picture i={i - 1} t={t} />}
            <g opacity={fadeIn}><Picture i={i} t={t} /></g>
            <rect width={SW} height={SH} fill="url(#foot)" />
            <rect x={14} y={14} width={chW} height={44} rx={6} fill="#0b0d14" opacity={0.72} />
            <text x={31} y={45} fontFamily={SERIF} fontWeight={700} fontSize={28} fill="#f4f1ea">{cur.chapter}</text>
            {ph && <text x={SW / 2} y={SH - 34} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={Math.min(50, 1010 / [...ph.s].length)} fill="#fbfaf4" stroke="#0b0b0f" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - ph.a + 0.05) / 0.12)}>{ph.s}</text>}
          </g>
        </g>
        <rect x={0} y={SY} width={SW} height={SH} fill="none" stroke="#2a2d38" strokeWidth={2} />
        {['錯覚①', '錯覚②', '錯覚③'].map((label, k) => (
          <g key={label} transform={`translate(${60 + k * 200} 1376)`}>
            <rect width={180} height={58} rx={29} fill={chapterNo === k + 1 ? RED : 'none'} stroke={chapterNo >= k + 1 ? RED : '#4a4d5a'} strokeWidth={3} />
            <text x={90} y={39} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={chapterNo === k + 1 ? '#fff' : chapterNo > k + 1 ? '#e8686a' : '#6d7080'}>{label}</text>
          </g>
        ))}
        {t > T.e(24) + 0.1 && <text x={W / 2} y={1500} textAnchor="middle" fontFamily={SANS} fontSize={28} fill="#6d7080" opacity={prog(t, T.e(24) + 0.1, 0.5)}>声：VOICEVOX:青山龍星　／　音楽：サティ「グノシエンヌ第1番」</text>}
      </svg>
    </AbsoluteFill>
  );
};
