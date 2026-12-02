// 人の目が気になる人に起きている3つの錯覚 — the first video (2/12/2026, issue #143 of japan-news-video-factory) of the
// psychology channel (channel 14 of that repo), drawn with Remotion: the lay-out of the owner's model videos (a big two-row title at the
// top, a 16:9 picture in the middle with the chapter at its corner and the words at its foot, the rest dark), the
// pictures drawn by code on the kit of the drawn videos. Timed on the voice (src/timings/hitonome-sakkaku.json).
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {useEffect, useState} from 'react';
import {W, H, INK, RED, SKIN, clamp, prog, lerp, easeOut, easeInOut, pop, makeT, Timing, Defs, Person, PersonProps, Stamp} from './kit';
import timing from './timings/hitonome-sakkaku.json';

const T = makeT(timing as Timing);
export const KOKORO_SECONDS = T.total;
const TM = timing as Timing;

// ---------- the frame ----------
const BG = '#111319';
const SANS = '"Noto Sans CJK JP", "Zen Maru Gothic", sans-serif';
const SERIF = '"Noto Serif CJK JP", serif';
const SX = 0, SY = 700, SW = 1080, SH = 608;           // the picture: 16:9 across the whole width
const YOU: Partial<PersonProps> = {suit: '#3d74c4', pants: '#2a3350', tie: '#2f5a9a', shirt: '#f3ead2', hairStyle: 'short'};
const MATE: Partial<PersonProps> = {suit: '#6b5a48', pants: '#3e352c', tie: '#8a3b2e', hairStyle: 'part', glasses: true};
const OTHERS: Partial<PersonProps>[] = [
  {suit: '#4a5a4a', pants: '#333d33', tie: '#c9a33a', hairStyle: 'part'},
  {suit: '#5a4660', pants: '#3a3040', tie: '#d9d4cc', hairStyle: 'grey'},
  MATE,
];
const S = (o: Record<string, unknown> = {}) => ({stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, ...o});

// ---------- small drawings (in the picture's own space: 0..1080 × 0..608) ----------
const Wall: React.FC<{c?: string; floor?: string; y?: number}> = ({c = '#ddd4c2', floor = '#a88e6c', y = 430}) => (
  <g><rect width={SW} height={y} fill={c} /><rect y={y} width={SW} height={SH - y} fill={floor} /><path d={`M 0 ${y} H ${SW}`} stroke={INK} strokeWidth={4} /></g>
);
const Board: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={380} height={240} rx={8} fill="#fbfaf4" {...S({strokeWidth: 6})} />
    <path d="M 40 190 L 120 140 L 190 160 L 260 90 L 340 60" fill="none" stroke="#3d74c4" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    {[0, 1, 2].map(i => <rect key={i} x={44 + i * 52} y={36} width={36} height={14} rx={4} fill="#c9c3b6" />)}
    <rect x={150} y={238} width={80} height={14} fill="#9a958c" stroke={INK} strokeWidth={3} />
  </g>
);
const Table: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g>
    <rect x={x0 - 10} y={y} width={x1 - x0 + 20} height={22} rx={6} fill="#8a6a4a" {...S()} />
    <rect x={x0} y={y + 22} width={x1 - x0} height={SH - y} fill="#7a5c40" {...S()} />
    <path d={`M ${x0} ${y + 60} H ${x1}`} stroke="#6a4e36" strokeWidth={5} />
  </g>
);
const Paper: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-34} y={-22} width={68} height={44} rx={3} fill="#fbfaf4" {...S({strokeWidth: 3.5})} />
    {[0, 1, 2].map(i => <path key={i} d={`M -24 ${-10 + i * 10} H ${i === 2 ? 4 : 24}`} stroke="#9a958c" strokeWidth={3} />)}
  </g>
);
// a speech bubble whose tail points to (tx, ty)
const Speech: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; text: string; size: number; k?: number; color?: string; shake?: number}> = ({x, y, w, h, tx, ty, text, size, k = 1, color = INK, shake = 0}) => (
  <g transform={`translate(${x + shake} ${y}) scale(${k})`} filter="url(#dropS)">
    <path d={`M ${-w / 2 + 20} ${-h / 2} H ${w / 2 - 20} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 20} V ${h / 2 - 20} Q ${w / 2} ${h / 2} ${w / 2 - 20} ${h / 2} H ${Math.min(30, w / 4)} L ${tx - x} ${ty - y} L ${-Math.min(10, w / 8)} ${h / 2} H ${-w / 2 + 20} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 20} V ${-h / 2 + 20} Q ${-w / 2} ${-h / 2} ${-w / 2 + 20} ${-h / 2} Z`} fill="#fbfaf4" {...S({strokeWidth: 5})} />
    <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={size} fill={color}>{text}</text>
  </g>
);
// a thought cloud with its little puffs going down to (tx, ty)
const Thought: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; k?: number; children?: React.ReactNode; c?: string}> = ({x, y, w, h, tx, ty, k = 1, children, c = '#fbfaf4'}) => {
  const bumps = 10;
  const d = Array.from({length: bumps}).map((_, i) => {
    const a = (i / bumps) * Math.PI * 2, b = ((i + 1) / bumps) * Math.PI * 2;
    const x1 = Math.cos(a) * w / 2, y1 = Math.sin(a) * h / 2, x2 = Math.cos(b) * w / 2, y2 = Math.sin(b) * h / 2;
    const m = (a + b) / 2, cx = Math.cos(m) * w / 2 * 1.16, cy = Math.sin(m) * h / 2 * 1.2;
    return `${i === 0 ? `M ${x1} ${y1}` : ''} Q ${cx} ${cy} ${x2} ${y2}`;
  }).join(' ') + ' Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {[0.25, 0.5].map((f, i) => <circle key={i} cx={lerp(tx - x, 0, f + 0.1) } cy={lerp(ty - y, h / 2, f + 0.1)} r={8 + i * 6} fill={c} {...S({strokeWidth: 4})} />)}
      <path d={d} fill={c} {...S({strokeWidth: 5})} filter="url(#dropS)" />
      {children}
    </g>
  );
};
// a head lying on a pillow (for the futon), looking up or asleep
const LyingHead: React.FC<{x: number; y: number; s: number; asleep?: boolean; hair?: string; glasses?: boolean; t: number}> = ({x, y, s, asleep, hair = '#2b2622', glasses, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-70} cy={6} rx={13} ry={19} fill={SKIN} {...S({strokeWidth: 4})} />
    <ellipse cx={70} cy={6} rx={13} ry={19} fill={SKIN} {...S({strokeWidth: 4})} />
    <ellipse cx={0} cy={0} rx={72} ry={76} fill={SKIN} {...S()} />
    <path d="M -74 -2 C -80 -86, 78 -88, 74 -2 C 58 -40, -58 -40, -74 -2 Z" fill={hair} {...S({strokeWidth: 4.5})} />
    {asleep
      ? <path d="M -40 10 Q -27 20 -14 10 M 14 10 Q 27 20 40 10" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      : <g>{[-27, 27].map(ex => <g key={ex}><ellipse cx={ex} cy={6} rx={12} ry={14} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={ex} cy={0} r={7} fill={INK} /></g>)}</g>}
    {glasses && <g fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={4.5}><circle cx={-27} cy={6} r={23} /><circle cx={27} cy={6} r={23} /></g>}
    {asleep
      ? <path d="M -16 42 Q 0 54 16 42" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      : <path d="M -16 46 L 16 46" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
    {!asleep && <path d={`M -42 -16 L -12 -${10 + Math.sin(t * 3) * 2} M 42 -16 L 12 -10`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
  </g>
);
const Futon: React.FC<{x: number; y: number; w: number; c: string}> = ({x, y, w, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-30} width={w} height={80} rx={16} fill="#f1ece0" {...S()} />
    <ellipse cx={-w / 2 + 120} cy={-38} rx={96} ry={34} fill="#fbfaf4" {...S()} />
    <path d={`M ${-w / 2 + 190} -70 Q ${-w / 2 + 180} -96 ${-w / 2 + 230} -98 H ${w / 2 - 10} Q ${w / 2 + 6} -96 ${w / 2} -60 V 34 H ${-w / 2 + 190} Z`} fill={c} {...S()} />
    {[0, 1, 2, 3].map(i => <circle key={i} cx={-w / 2 + 290 + i * 90} cy={-30 + (i % 2) * 30} r={16} fill="#fbfaf4" opacity={0.5} />)}
  </g>
);
const NightRoom: React.FC<{moon?: boolean}> = ({moon = true}) => (
  <g>
    <rect width={SW} height={SH} fill="#1f2846" />
    <rect y={430} width={SW} height={SH - 430} fill="#2a2f4a" />
    <g transform="translate(800 70)">
      <rect x={0} y={0} width={200} height={170} fill="#2d3c6a" {...S({strokeWidth: 6, stroke: '#0d1020'})} />
      {moon && <circle cx={130} cy={60} r={34} fill="#f5edc4" />}
      {moon && <circle cx={144} cy={50} r={30} fill="#2d3c6a" />}
      <path d="M 100 0 V 170 M 0 85 H 200" stroke="#0d1020" strokeWidth={6} />
    </g>
    <circle cx={930} cy={130} r={200} fill="url(#glow)" opacity={0.10} />
  </g>
);
const Zzz: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>{[0, 1, 2].map(i => { const ph = (t * 0.7 + i / 3) % 1; return <text key={i} x={x + ph * 70} y={y - ph * 110} fontFamily={SANS} fontWeight={700} fontSize={36 + i * 6} fill="#f5edc4" opacity={Math.sin(ph * Math.PI)}>Z</text>; })}</g>
);
const Eye: React.FC<{x: number; y: number; s: number; look?: [number, number]; k?: number; c?: string}> = ({x, y, s, look = [0, 0], k = 1, c = '#fbfaf4'}) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} filter="url(#dropS)">
    <path d="M -60 0 Q 0 -46 60 0 Q 0 46 -60 0 Z" fill={c} {...S({strokeWidth: 5})} />
    <circle cx={look[0] * 18} cy={look[1] * 8} r={20} fill="#5a3a2a" stroke={INK} strokeWidth={3} />
    <circle cx={look[0] * 18} cy={look[1] * 8} r={9} fill={INK} />
    <circle cx={look[0] * 18 + 6} cy={look[1] * 8 - 6} r={4} fill="#fff" />
  </g>
);
const Beam: React.FC<{x: number; top?: number; w0?: number; w1?: number; y1: number; o?: number}> = ({x, top = -20, w0 = 40, w1 = 300, y1, o = 1}) => (
  <g opacity={o}>
    <defs><linearGradient id="kbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cc" stopOpacity="0.85" /><stop offset="1" stopColor="#fff6cc" stopOpacity="0.25" /></linearGradient></defs>
    <path d={`M ${x - w0 / 2} ${top} L ${x + w0 / 2} ${top} L ${x + w1 / 2} ${y1} L ${x - w1 / 2} ${y1} Z`} fill="url(#kbeam)" />
    <ellipse cx={x} cy={y1} rx={w1 / 2} ry={w1 * 0.1} fill="#fff6cc" opacity={0.55} />
  </g>
);
// a stage lamp held in a hand, pointing up-left at the face
const _HandLamp: React.FC = () => (
  <g transform="rotate(-140)">
    <rect x={-16} y={-10} width={32} height={60} rx={6} fill="#3a3a40" {...S({strokeWidth: 4})} />
    <path d="M -30 50 L 30 50 L 22 104 L -22 104 Z" fill="#55555e" {...S({strokeWidth: 4})} />
    <ellipse cx={0} cy={104} rx={22} ry={8} fill="#fff6cc" stroke={INK} strokeWidth={3} />
  </g>
);
const Icon: React.FC<{kind: 'light' | 'glass' | 'down'; x: number; y: number; k: number}> = ({kind, x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={78} fill="#fbfaf4" {...S({strokeWidth: 6})} filter="url(#dropS)" />
    {kind === 'light' && <g><path d="M -22 -50 L 22 -50 L 46 40 L -46 40 Z" fill="#fff2b0" opacity={0.9} /><rect x={-24} y={-62} width={48} height={18} rx={5} fill="#3a3a40" /><circle cx={0} cy={20} r={14} fill={INK} /><path d="M -14 34 Q 0 26 14 34 L 18 52 L -18 52 Z" fill={INK} /></g>}
    {kind === 'glass' && <g><rect x={-40} y={-50} width={80} height={100} rx={10} fill="#cfe6f0" opacity={0.85} {...S({strokeWidth: 4})} /><path d="M 0 22 C -26 4, -26 -22, -10 -24 C -4 -24, 0 -18, 0 -14 C 0 -18, 4 -24, 10 -24 C 26 -22, 26 4, 0 22 Z" fill={RED} /><path d="M -30 -36 L -14 -46" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></g>}
    {kind === 'down' && <g><rect x={-44} y={-40} width={88} height={20} rx={6} fill="#d9d4cc" {...S({strokeWidth: 3})} /><rect x={-44} y={-40} width={34} height={20} rx={6} fill={RED} /><path d="M 0 -6 V 40 M -22 20 L 0 44 L 22 20" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </g>
);
const NumBadge: React.FC<{n: string; x: number; y: number; k: number}> = ({n, x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={26} fill={RED} {...S({strokeWidth: 4})} /><text y={11} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#fff">{n}</text></g>
);
const Bar: React.FC<{x: number; base: number; w: number; h: number; c: string; label: string; k: number}> = ({x, base, w, h, c, label, k}) => (
  <g>
    <rect x={x - w / 2} y={base - h * k} width={w} height={h * k} rx={10} fill={c} {...S()} filter="url(#dropS)" />
    <text x={x} y={base + 52} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} fill={INK}>{label}</text>
  </g>
);


// a five-point star, filled or empty
const Star: React.FC<{x: number; y: number; r: number; on: boolean; o?: number; dy?: number; rot?: number}> = ({x, y, r, on, o = 1, dy = 0, rot = 0}) => {
  const d = Array.from({length: 10}).map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'} ${Math.cos(a) * rr} ${Math.sin(a) * rr}`; }).join(' ') + ' Z';
  return <path transform={`translate(${x} ${y + dy}) rotate(${rot})`} d={d} fill={on ? '#f2b632' : '#d9d4cc'} opacity={o} {...S({strokeWidth: 4})} />;
};
const Heart: React.FC<{x: number; y: number; k: number; c?: string}> = ({x, y, k, c = RED}) => (
  <path transform={`translate(${x} ${y}) scale(${k})`} d="M 0 26 C -40 -2, -40 -34, -16 -36 C -6 -36, 0 -28, 0 -22 C 0 -28, 6 -36, 16 -36 C 40 -34, 40 -2, 0 26 Z" fill={c} {...S({strokeWidth: 4})} />
);
// a pane of glass in front of whatever is drawn before it
const Glass: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => (
  <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx={14} fill="#bfe3f2" opacity={0.42} />
    <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke="#e9f7fd" strokeWidth={8} />
    <path d={`M ${x + 40} ${y + 70} L ${x + 120} ${y + 20} M ${x + 40} ${y + 130} L ${x + 190} ${y + 36}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
  </g>
);
const Card: React.FC<{x: number; y: number; w: number; h: number; title: string; stars: number; c: string; k: number}> = ({x, y, w, h, title, stars, c, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} filter="url(#dropS)">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#fbfaf4" {...S({strokeWidth: 5})} />
    <rect x={-w / 2} y={-h / 2} width={w} height={64} rx={16} fill={c} />
    <rect x={-w / 2} y={-h / 2 + 40} width={w} height={24} fill={c} />
    <text x={0} y={-h / 2 + 44} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#fff">{title}</text>
    {[0, 1, 2, 3, 4].map(n => <Star key={n} x={-w / 2 + w * (n + 0.5) / 5} y={30} r={30} on={n < stars} />)}
  </g>
);

// the meeting room as it is: three colleagues seated behind the table, you standing at the board
const Meeting: React.FC<{t: number; stare?: number; papers?: boolean; youMood?: PersonProps['mood']; mates?: PersonProps['mood']; board?: boolean}> = ({t, stare = 0, papers = false, youMood = 'ok', mates = 'ok', board = true}) => {
  const seats = [110, 300, 490];
  return (
    <g>
      <Wall />
      {board && <Board x={620} y={60} />}
      {seats.map((sx, i) => (
        <Person key={i} x={sx} y={640} s={0.58} t={t} id={'m' + i} {...OTHERS[i]} mood={papers ? 'flat' : mates} look={papers ? -6 : stare ? 12 : 4}
          armL={papers ? [18, 70] : [10, 8]} armR={papers ? [18, 70] : [10, 8]} noShadow />
      ))}
      <Table x0={40} x1={560} y={448} />
      {papers && seats.map((sx, i) => <Paper key={i} x={sx + (i - 1) * 6} y={442} r={(i - 1) * 6} s={1.1} />)}
      <Person x={820} y={660} s={0.66} t={t} id="you" {...YOU} mood={youMood} armR={[60, 40]} pointR look={-6} />
    </g>
  );
};
// the meeting room seen from where you stand: the three faces turned to you
const Facing: React.FC<{t: number; eyes: number; calm?: boolean; heads?: number}> = ({t, eyes, calm, heads = 0}) => (
  <g>
    <Wall c={calm ? '#d8d4c8' : '#e0c9bd'} floor={calm ? '#a39276' : '#a3806c'} />
    {[200, 540, 880].map((fx, i) => (
      <Person key={i} x={fx} y={760} s={0.78} t={t} id={'f' + i} {...OTHERS[i]} mood={calm ? 'flat' : 'wow'} look={calm ? (i - 1) * 6 : 0} bob={calm ? 0 : 0}
        armL={calm ? [18, 75] : [10, 8]} armR={calm ? [18, 75] : [10, 8]} noShadow lean={calm ? (i - 1) * 3 + heads : 0} />
    ))}
    <Table x0={0} x1={SW} y={470} />
    {calm && [200, 540, 880].map((fx, i) => <Paper key={i} x={fx} y={462} r={(i - 1) * 8} s={1.4} />)}
    {!calm && eyes > 0 && [200, 540, 880].map((fx, i) => <g key={i} opacity={clamp(eyes * 3 - i)}>
      <text x={fx + 70} y={160} fontFamily={SANS} fontWeight={700} fontSize={64} fill={RED} stroke="#fbfaf4" strokeWidth={10} paintOrder="stroke">!</text>
    </g>)}
    {!calm && <rect width={SW} height={SH} fill="#c0392b" opacity={0.12 + 0.05 * Math.sin(t * 6)} />}
  </g>
);

// ---------- the pictures, one after the other ----------
type Shot = {a: number; chapter: string; draw: (t: number, v: number) => React.ReactNode};
const shots: Shot[] = [
  // 会議で、一言だけ、言葉に詰まった。
  {a: 0, chapter: 'はじめに', draw: (t) => {
    const stuck = t >= T.at(0, '詰まった') - 0.25;
    return (<g>
      <Meeting t={t} youMood={stuck ? 'wow' : 'ok'} />
      {!stuck && <Speech x={820} y={95} w={300} h={90} tx={810} ty={250} text="来期の売上は…" size={40} k={pop(t, 0.1)} />}
      {stuck && <Speech x={820} y={95} w={300} h={90} tx={810} ty={250} text="え、えっと…" size={44} k={1} color={RED} shake={Math.sin(t * 40) * 3} />}
      {stuck && <g opacity={prog(t, T.at(0, '詰まった'), 0.2)}><path d="M 870 290 q 12 18 0 30 q -12 -12 0 -30 Z" fill="#8fd3f0" stroke={INK} strokeWidth={3} /><path d="M 900 270 q 10 14 0 24 q -10 -10 0 -24 Z" fill="#8fd3f0" stroke={INK} strokeWidth={3} /></g>}
    </g>);
  }},
  // その夜、布団に入っても、そのときの沈黙が、頭の中で何度もよみがえる。
  {a: T.s(1), chapter: 'はじめに', draw: (t) => {
    const rep = t >= T.at(1, '何度も') ? 1 + Math.floor((t - T.at(1, '何度も')) / 0.7) : 0;
    const k = rep ? 1 + 0.06 * Math.max(0, 1 - ((t - T.at(1, '何度も')) % 0.7) / 0.25) : pop(t, T.at(1, 'そのときの') - 0.1);
    return (<g>
      <NightRoom />
      <Futon x={420} y={470} w={620} c="#7a8fc4" />
      <LyingHead x={230} y={418} s={0.62} t={t} />
      {t >= T.at(1, 'そのときの') - 0.2 && <Thought x={560} y={190} w={420} h={250} tx={280} ty={350} k={k}>
        <g transform="translate(-170 -104) scale(0.31)"><Meeting t={t} youMood="wow" /></g>
        <text x={150} y={-70} fontFamily={SANS} fontWeight={700} fontSize={44} fill={RED}>…</text>
      </Thought>}
      {rep > 0 && <text x={790} y={110} fontFamily={SANS} fontWeight={700} fontSize={54} fill="#f5edc4">↻ ×{Math.min(rep, 9)}</text>}
    </g>);
  }},
  // ところが、隣の席の同僚は、そんなことをもう覚えていない。
  {a: T.s(2), chapter: 'はじめに', draw: (t) => (<g>
    <NightRoom />
    <Futon x={480} y={470} w={620} c="#d9a35a" />
    <LyingHead x={290} y={418} s={0.62} t={t} asleep hair="#3a2a22" glasses />
    <Zzz x={380} y={300} t={t} />
    {t >= T.at(2, 'もう覚えて') - 0.1 && <Thought x={720} y={180} w={300} h={170} tx={380} ty={330} k={pop(t, T.at(2, 'もう覚えて') - 0.1)}>
      <g transform="translate(0 6)"><path d="M -70 -10 H 70 Q 66 50 0 56 Q -66 50 -70 -10 Z" fill="#c94a3a" {...S({strokeWidth: 4})} /><path d="M -52 -10 Q -40 -26 -20 -14 Q 0 -30 20 -14 Q 40 -26 52 -10" fill="#f1d27a" {...S({strokeWidth: 3})} /><path d="M 30 -60 L 60 -4 M 46 -66 L 70 -6" stroke={INK} strokeWidth={5} strokeLinecap="round" />{[-30, 0].map(dx => <path key={dx} d={`M ${dx} -36 q 8 -12 0 -24`} fill="none" stroke="#9a958c" strokeWidth={4} strokeLinecap="round" />)}</g>
    </Thought>}
  </g>)},
  // 同じ会議室にいたのに、二人には、まったく違う世界が見えていたのだ。
  {a: T.s(3), chapter: 'はじめに', draw: (t) => {
    const split = prog(t, T.at(3, '二人には'), 0.4);
    return (<g>
      <g><svg x={0} y={0} width={lerp(SW, 540, easeOut(split))} height={SH} viewBox="0 0 1080 608" preserveAspectRatio="xMidYMid slice"><Facing t={t} eyes={1} /></svg></g>
      <g transform={`translate(${lerp(SW, 540, easeOut(split))} 0)`}><svg x={0} y={0} width={540} height={SH} viewBox="270 0 540 608"><Facing t={t} eyes={0} calm /></svg></g>
      <path d={`M ${lerp(SW, 540, easeOut(split))} 0 V ${SH}`} stroke="#fbfaf4" strokeWidth={8} />
      {split > 0.5 && <g>
        <rect x={30} y={70} width={250} height={56} rx={10} fill="#fbfaf4" {...S({strokeWidth: 4})} /><text x={155} y={110} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill={RED}>あなたの世界</text>
        <rect x={570} y={70} width={250} height={56} rx={10} fill="#fbfaf4" {...S({strokeWidth: 4})} /><text x={695} y={110} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill="#2f5a9a">同僚の世界</text>
      </g>}
    </g>);
  }},
  // 人の目が気になってしまうのは、気が弱いからではない。
  {a: T.s(4), chapter: 'はじめに', draw: (t) => {
    const eyes: [number, number, number, number, number][] = [[150, 140, 0.9, 1, 0.2], [330, 80, 0.7, 0.6, 0.6], [760, 90, 0.8, -0.6, 0.6], [930, 170, 0.9, -1, 0.2], [170, 330, 0.7, 1, -0.4], [900, 360, 0.75, -1, -0.4], [520, 60, 0.6, 0, 1]];
    return (<g>
      <rect width={SW} height={SH} fill="#2a2e3e" />
      <circle cx={540} cy={330} r={260} fill="url(#glow)" opacity={0.25} />
      <Person x={540} y={660} s={0.7} t={t} id="you2" {...YOU} mood="sad" armL={[30, 150]} armR={[30, 150]} />
      {eyes.map(([x, y, s, lx, ly], i) => { const k = pop(t, T.s(4) + 0.15 + i * 0.18); return k > 0 ? <Eye key={i} x={x} y={y + Math.sin(t * 2 + i) * 6} s={s} k={k} look={[lx, ly]} /> : null; })}
      {t >= T.at(4, '気が弱い') && <g transform={`translate(540 120) scale(${pop(t, T.at(4, '気が弱い'))})`}><rect x={-150} y={-46} width={300} height={92} rx={12} fill="#fbfaf4" {...S()} /><text x={0} y={20} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={56} fill={INK}>気が弱い</text></g>}
      {t >= T.at(4, 'ではない') - 0.1 && <g transform={`translate(540 120) scale(${lerp(2, 1, easeOut(prog(t, T.at(4, 'ではない') - 0.1, 0.15)))})`} opacity={prog(t, T.at(4, 'ではない') - 0.1, 0.1)}><path d="M -110 -70 L 110 70 M 110 -70 L -110 70" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>}
    </g>);
  }},
  // あの会議室で、あなたの頭の中には、3つの錯覚が起きていた。
  {a: T.s(5), chapter: 'はじめに', draw: (t) => {
    const a0 = T.at(5, '3つの');
    return (<g>
      <rect width={SW} height={SH} fill="#e8dfcc" />
      <g transform="translate(540 330)">
        <ellipse cx={0} cy={20} rx={330} ry={300} fill="#f4c99b" opacity={0.35} />
        <path d="M -250 120 C -330 -60, -240 -250, -20 -270 C 200 -280, 320 -120, 290 40 C 280 100, 300 130, 330 170 L 270 190 C 270 230, 250 260, 200 260 L 200 330 L -170 330 C -160 250, -200 200, -250 120 Z" fill="#fbf2e2" {...S({strokeWidth: 7})} />
      </g>
      {(['light', 'glass', 'down'] as const).map((kind, i) => { const k = pop(t, a0 + i * 0.35); return k > 0 ? <g key={kind}><Icon kind={kind} x={330 + i * 200} y={300} k={k} /><NumBadge n={['①', '②', '③'][i]} x={330 + i * 200 - 56} y={236} k={k} /></g> : null; })}
      {t < a0 && <text x={540} y={330} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={90} fill="#c9b79a">?</text>}
    </g>);
  }},
  // 一つ目は、あの瞬間、全員が自分を見ていた、という錯覚。
  {a: T.s(6), chapter: '錯覚①　全員が見ている', draw: (t) => <Facing t={t} eyes={prog(t, T.at(6, '全員が') - 0.1, 0.6)} />},
  // だが実際には、ほとんどの人は、手元の資料か、次の自分の発言のことを考えていた。
  {a: T.s(7), chapter: '錯覚①　全員が見ている', draw: (t) => (<g>
    <Facing t={t} eyes={0} calm heads={Math.sin(t * 1.5) * 1.5} />
    {t >= T.at(7, '手元の資料') - 0.1 && <Thought x={250} y={110} w={260} h={140} tx={200} ty={260} k={pop(t, T.at(7, '手元の資料') - 0.1)}>
      <Paper x={-40} y={0} s={1.2} r={-8} /><Paper x={40} y={-4} s={1.2} r={6} />
    </Thought>}
    {t >= T.at(7, '次の自分') - 0.1 && <Thought x={820} y={110} w={330} h={140} tx={880} ty={260} k={pop(t, T.at(7, '次の自分') - 0.1)}>
      <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={36} fill={INK}>次、何を言おう…</text>
    </Thought>}
  </g>)},
  // 心理学では、これをスポットライト効果と呼ぶ。
  {a: T.s(8), chapter: '錯覚①　スポットライト効果', draw: (t) => (<g>
    <rect width={SW} height={SH} fill="#161822" />
    <Beam x={540} y1={590} w1={420} o={pop(t, T.s(8))} />
    <Person x={540} y={620} s={0.72} t={t} id="you3" {...YOU} mood="wow" armL={[24, 10]} armR={[24, 10]} />
    {t >= T.at(8, 'スポットライト') - 0.1 && <g transform={`translate(560 120) scale(${pop(t, T.at(8, 'スポットライト') - 0.1)})`}><rect x={-260} y={-46} width={520} height={92} rx={14} fill="#fbfaf4" {...S()} /><text x={0} y={18} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={54} fill={RED}>スポットライト効果</text></g>}
  </g>)},
  // 人は、自分が見られている量を、実際のおよそ2倍に感じてしまう。
  {a: T.s(9), chapter: '錯覚①　スポットライト効果', draw: (t) => {
    const g1 = easeOut(prog(t, T.at(9, '見られている'), 0.8)), g2 = easeOut(prog(t, T.at(9, '実際の'), 0.6));
    return (<g>
      <rect width={SW} height={SH} fill="#efe7d4" />
      <path d="M 220 420 H 860" stroke={INK} strokeWidth={6} />
      <Bar x={380} base={420} w={170} h={340} c={RED} label="感じた量" k={g1} />
      <Bar x={700} base={420} w={170} h={160} c="#3d74c4" label="実際" k={g2} />
      {t >= T.at(9, '2倍') && <Stamp t={t} text="約2倍" x={560} y={130} size={64} a={T.at(9, '2倍')} />}
    </g>);
  }},
  // スポットライトは、周りがあなたに当てていたのではない。
  {a: T.s(10), chapter: '錯覚①　スポットライト効果', draw: (t) => (<g>
    <rect width={SW} height={SH} fill="#161822" />
    <Beam x={540} y1={590} w1={400} />
    <Person x={540} y={620} s={0.66} t={t} id="you4" {...YOU} mood="doubt" />
    {[150, 930].map((px, i) => <Person key={i} x={px} y={660} s={0.6} t={t} id={'w' + i} {...OTHERS[i]} mood="doubt" armL={[60, 120]} armR={[60, 120]} flip={i === 1} />)}
    {t >= T.at(10, '周りが') && [150, 930].map((px, i) => <text key={i} x={px} y={250} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={60} fill="#fbfaf4" opacity={prog(t, T.at(10, '周りが'), 0.3)}>？</text>)}
  </g>)},
  // あなたが、自分に当てていたのだ。
  {a: T.s(11), chapter: '錯覚①　スポットライト効果', draw: (t) => {
    const off = prog(t, T.s(11), 0.4), lit = prog(t, T.at(11, '自分に') - 0.15, 0.25);
    return (<g>
      <rect width={SW} height={SH} fill="#161822" />
      <Beam x={540} y1={590} w1={400} o={1 - off} />
      <Person x={540} y={620} s={0.72} t={t} id="you5" {...YOU} mood={lit > 0.5 ? 'flat' : 'doubt'} armR={[lerp(14, 118, easeOut(off)), lerp(8, 138, easeOut(off))]} />
      {(() => {
        // the hand, worked out as the kit does (shoulder (70, -424), arm 104 + 94, angles from straight down)
        const a1 = lerp(14, 118, easeOut(off)) * Math.PI / 180, a2 = lerp(8, 138, easeOut(off)) * Math.PI / 180;
        const hx = 540 + 0.72 * (70 + Math.sin(a1) * 104 + Math.sin(a2) * 94), hy = 620 + 0.72 * (-424 + Math.cos(a1) * 104 + Math.cos(a2) * 94);
        return (<g>
          <path d={`M ${hx - 30} ${hy - 18} L ${hx - 330} ${hy - 150} L ${hx - 330} ${hy + 120} L ${hx - 30} ${hy + 18} Z`} fill="#fff6cc" opacity={0.5 * lit} />
          <circle cx={540} cy={620 - 0.72 * 520} r={110} fill="url(#glow)" opacity={0.35 * lit} />
          <g transform={`translate(${hx} ${hy}) rotate(-90)`}>
            <rect x={-18} y={-4} width={36} height={56} rx={6} fill="#3a3a40" {...S({strokeWidth: 4})} />
            <path d="M -34 -4 L 34 -4 L 26 -56 L -26 -56 Z" fill="#55555e" {...S({strokeWidth: 4})} />
            <ellipse cx={0} cy={-56} rx={26} ry={8} fill={lit > 0.3 ? '#fff6cc' : '#8a8a90'} stroke={INK} strokeWidth={3} />
          </g>
        </g>);
      })()}
    </g>);
  }},
  // 二つ目は、顔が熱くなったのも、声が上ずったのも、全部ばれていた、という錯覚。
  {a: T.s(12), chapter: '錯覚②　全部ばれている', draw: (t) => {
    const hot = prog(t, T.at(12, '顔が熱く') - 0.1, 0.6), wave = t >= T.at(12, '声が') - 0.1;
    return (<g>
      <rect width={SW} height={SH} fill="#e9d2c4" />
      <Board x={60} y={110} />
      <Person x={600} y={940} s={1.05} t={t} id="you6" {...YOU} mood="wow" />
      <ellipse cx={600} cy={940 - 1.05 * 500} rx={82} ry={70} fill="#e2453a" opacity={0.38 * hot} />
      {hot > 0.4 && [0, 1, 2].map(k => { const ph = (t * 1.2 + k / 3) % 1; return <path key={k} d={`M ${530 + k * 70} ${300 - ph * 120} q 14 -18 0 -36 q -14 -18 0 -36`} fill="none" stroke="#fbfaf4" strokeWidth={7} strokeLinecap="round" opacity={Math.sin(ph * Math.PI)} />; })}
      {wave && <g transform="translate(700 420)">
        <path d={`M 0 0 ${Array.from({length: 10}).map((_, k) => `L ${24 + k * 24} ${(k % 2 ? -1 : 1) * (14 + 10 * Math.sin(t * 30 + k))}`).join(' ')}`} fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <text x={130} y={-50} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={46} fill={RED}>そ、その…</text>
      </g>}
    </g>);
  }},
  {a: T.at(12, '全部ばれて') - 0.1, chapter: '錯覚②　全部ばれている', draw: (t) => {
    const beat = 1 + 0.12 * Math.max(0, Math.sin(t * 9));
    return (<g>
      <Wall c="#e0c9bd" floor="#a3806c" />
      <Person x={540} y={700} s={0.78} t={t} id="you7" {...YOU} mood="wow" />
      <Glass x={380} y={60} w={320} h={520} />
      <Heart x={540} y={455} k={1.2 * beat} />
      {[130, 950].map((ex, k) => <Eye key={k} x={ex} y={200 + k * 40} s={1.1} look={[k ? -1 : 1, 0.3]} k={pop(t, T.at(12, '全部ばれて') + k * 0.15)} />)}
      <text x={790} y={470} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={46} fill={RED} opacity={prog(t, T.at(12, '全部ばれて'), 0.3)}>ドキドキ</text>
    </g>);
  }},
  // これは、透明性の錯覚と呼ばれる。
  {a: T.s(13), chapter: '錯覚②　透明性の錯覚', draw: (t) => (<g>
    <rect width={SW} height={SH} fill="#1c2a36" />
    <circle cx={540} cy={340} r={260} fill="url(#glow)" opacity={0.18} />
    <Person x={540} y={680} s={0.72} t={t} id="you8" {...YOU} mood="flat" />
    <Glass x={370} y={150} w={340} h={430} />
    <Heart x={540} y={410} k={1.1 * (1 + 0.1 * Math.max(0, Math.sin(t * 9)))} />
    {t >= T.at(13, '透明性') - 0.1 && <g transform={`translate(540 90) scale(${pop(t, T.at(13, '透明性') - 0.1)})`}><rect x={-210} y={-46} width={420} height={92} rx={14} fill="#fbfaf4" {...S()} /><text x={0} y={18} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={54} fill="#2f5a9a">透明性の錯覚</text></g>}
  </g>)},
  // 話し手が思うほど、聞き手は、緊張に気づいていない。
  {a: T.s(14), chapter: '錯覚②　透明性の錯覚', draw: (t) => {
    const g1 = easeOut(prog(t, T.at(14, '話し手'), 0.7)), g2 = easeOut(prog(t, T.at(14, '聞き手'), 0.6));
    return (<g>
      <rect width={SW} height={SH} fill="#efe7d4" />
      <Person x={150} y={300} s={0.32} t={t} id="you9" {...YOU} mood="wow" noShadow />
      <Person x={150} y={520} s={0.32} t={t} id="mate9" {...MATE} mood="ok" noShadow />
      <text x={300} y={150} fontFamily={SANS} fontWeight={700} fontSize={36} fill={INK}>話し手が思う「ばれ具合」</text>
      <rect x={300} y={175} width={680} height={70} rx={12} fill="#fbfaf4" {...S({strokeWidth: 4})} />
      <rect x={300} y={175} width={680 * 0.9 * g1} height={70} rx={12} fill={RED} {...S({strokeWidth: 4})} />
      <text x={300} y={350} fontFamily={SANS} fontWeight={700} fontSize={36} fill={INK} opacity={clamp(g2 * 4)}>聞き手が気づいた緊張</text>
      <rect x={300} y={375} width={680} height={70} rx={12} fill="#fbfaf4" {...S({strokeWidth: 4})} opacity={clamp(g2 * 4)} />
      <rect x={300} y={375} width={Math.max(1, 680 * 0.28 * g2)} height={70} rx={12} fill="#3d74c4" {...S({strokeWidth: 4})} opacity={clamp(g2 * 4)} />
    </g>);
  }},
  // あなたの焦りは、会議室の誰にも、ほとんど見えていなかった。
  {a: T.s(15), chapter: '錯覚②　透明性の錯覚', draw: (t) => (<g>
    <Meeting t={t} youMood="ok" board={false} />
    {t >= T.at(15, '会議室の') - 0.1 && <Thought x={330} y={115} w={330} h={170} tx={300} ty={290} k={pop(t, T.at(15, '会議室の') - 0.1)}>
      <g transform="translate(-60 70) scale(0.22)"><Person x={0} y={0} t={t} id="mini1" {...YOU} mood="ok" noShadow /></g>
      <text x={60} y={10} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={34} fill={INK}>ふつう</text>
    </Thought>}
    {t >= T.at(15, 'ほとんど') - 0.1 && <g transform={`translate(820 150) scale(${pop(t, T.at(15, 'ほとんど') - 0.1)})`}><circle r={50} fill="#fbfaf4" {...S({strokeWidth: 5})} /><Heart x={0} y={4} k={0.9} /><path d="M -36 36 L 36 -36" stroke={INK} strokeWidth={9} strokeLinecap="round" /><text x={0} y={92} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill={INK}>見えない</text></g>}
  </g>)},
  // 三つ目は、あの一言で、自分の評価が下がった、という錯覚。
  {a: T.s(16), chapter: '錯覚③　評価が下がった', draw: (t) => {
    const down = t >= T.at(16, '下がった') - 0.1;
    return (<g>
      <rect width={SW} height={SH} fill="#2a2e3e" />
      <Person x={200} y={640} s={0.62} t={t} id="you10" {...YOU} mood={down ? 'sad' : 'doubt'} />
      <g transform="translate(660 250)" filter="url(#dropS)">
        <rect x={-300} y={-150} width={600} height={300} rx={18} fill="#fbfaf4" {...S({strokeWidth: 6})} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} fill={INK}>あなたの評価</text>
        {[0, 1, 2, 3, 4].map(n => { const fall = down && n >= 2 ? prog(t, T.at(16, '下がった') - 0.1 + (4 - n) * 0.12, 0.6) : 0;
          return <Star key={n} x={-220 + n * 110} y={30} r={44} on={!(down && n >= 2 && fall > 0.2)} dy={fall * 260} o={1 - fall * 0.6} rot={fall * 80} />; })}
      </g>
      {down && <path d="M 1000 160 V 330 M 970 300 L 1000 336 L 1030 300" fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={prog(t, T.at(16, '下がった'), 0.3)} />}
    </g>);
  }},
  // だが、失敗を見ていた人は、本人が恐れるより、ずっと甘く評価することがわかっている。
  {a: T.s(17), chapter: '錯覚③　評価が下がった', draw: (t) => (<g>
    <rect width={SW} height={SH} fill="#efe7d4" />
    {t < T.at(17, '本人が') + 0.3 && <g opacity={1 - prog(t, T.at(17, '本人が') - 0.1, 0.3)}>
      {[300, 540, 780].map((px, k) => <Person key={k} x={px} y={660} s={0.6} t={t} id={'o' + k} {...OTHERS[k]} mood="ok" />)}
      <g transform={`translate(540 80) scale(${pop(t, T.s(17) + 0.3)})`}><rect x={-200} y={-42} width={400} height={84} rx={12} fill="#fbfaf4" {...S()} /><text x={0} y={16} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} fill={INK}>見ていた人たち</text></g>
    </g>}
    <Card x={290} y={260} w={440} h={260} title="本人が恐れた評価" stars={2} c={RED} k={pop(t, T.at(17, '本人が') - 0.1)} />
    <Card x={790} y={260} w={440} h={260} title="見ていた人の評価" stars={4} c="#3d74c4" k={pop(t, T.at(17, 'ずっと甘く') - 0.1)} />
    {t >= T.at(17, '評価する') && <Stamp t={t} text="思ったより甘い" x={790} y={470} size={48} a={T.at(17, '評価する')} />}
  </g>)},
  // 同僚が見ているのは、あの一言ではなく、毎日のあなただからだ。
  {a: T.s(18), chapter: '錯覚③　評価が下がった', draw: (t) => {
    const all = prog(t, T.at(18, '毎日の') - 0.1, 0.8);
    const moods: PersonProps['mood'][] = ['smile', 'ok', 'laugh', 'smile', 'ok', 'smile', 'laugh', 'ok', 'smile', 'ok', 'smile', 'laugh'];
    return (<g>
      <rect width={SW} height={SH} fill="#1f2433" />
      {Array.from({length: 12}).map((_, n) => {
        const cx = 120 + (n % 6) * 168, cy = 150 + Math.floor(n / 6) * 220, bad = n === 7;
        const on = bad ? 1 : clamp(all * 12 - (n < 7 ? n : n - 1) * 0.8);
        return (<g key={n} opacity={bad ? 1 : 0.25 + 0.75 * on}>
          <rect x={cx - 74} y={cy - 96} width={148} height={190} rx={10} fill={bad ? '#f3d8d2' : '#fbfaf4'} {...S({strokeWidth: 4, stroke: bad ? RED : INK})} />
          <text x={cx - 62} y={cy - 66} fontFamily={SANS} fontWeight={700} fontSize={22} fill="#9a958c">{n + 1}日</text>
          <g transform={`translate(${cx} ${cy + 86}) scale(0.24)`}><Person x={0} y={0} t={t} id={'d' + n} {...YOU} mood={bad ? 'wow' : moods[n]} noShadow armR={n % 3 === 0 ? [140, 160] : [12, 8]} /></g>
        </g>);
      })}
      {t >= T.at(18, 'あの一言') - 0.1 && t < T.at(18, '毎日の') + 0.4 && <circle cx={120 + 168} cy={150 + 220} r={110} fill="none" stroke={RED} strokeWidth={8} opacity={prog(t, T.at(18, 'あの一言') - 0.1, 0.2)} />}
    </g>);
  }},
  // 3つの錯覚に共通しているのは、あなたが自分を、周りよりずっと厳しい目で見ている、ということだ。
  {a: T.s(19), chapter: 'むすび', draw: (t) => {
    const look = t >= T.at(19, 'あなたが') - 0.1;
    return (<g>
      <rect width={SW} height={SH} fill="#2a2e3e" />
      {!look && (['light', 'glass', 'down'] as const).map((kind, k) => <Icon key={kind} kind={kind} x={300 + k * 240} y={290} k={pop(t, T.s(19) + k * 0.2)} />)}
      {look && <g>
        <Person x={540} y={660} s={0.5} t={t} id="you11" {...YOU} mood="sad" />
        <g transform={`translate(220 200) scale(${pop(t, T.at(19, '自分を') - 0.1)})`}>
          <Eye x={0} y={0} s={2.0} look={[1, 0.8]} />
          <path d="M -120 -78 L 110 -40" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <text x={0} y={160} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={38} fill="#fbfaf4">自分の目</text>
        </g>
        {t >= T.at(19, '周りより') - 0.1 && <g transform={`translate(860 200) scale(${pop(t, T.at(19, '周りより') - 0.1)})`}>
          {[-90, 0, 90].map((dx, k) => <g key={k}><Eye x={dx} y={k === 1 ? -30 : 10} s={0.62} look={[-0.8, 0.6]} /><path d={`M ${dx - 34} ${(k === 1 ? -30 : 10) - 40} Q ${dx} ${(k === 1 ? -30 : 10) - 58} ${dx + 34} ${(k === 1 ? -30 : 10) - 40}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>)}
          <text x={0} y={160} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={38} fill="#fbfaf4">周りの目</text>
        </g>}
      </g>}
    </g>);
  }},
  // 人の目が気になるのは、それだけ、周りの人を大切にしている証拠でもある。
  {a: T.s(20), chapter: 'むすび', draw: (t) => {
    const warm = prog(t, T.at(20, '大切に') - 0.2, 0.6);
    return (<g>
      <rect width={SW} height={SH} fill="#e8d6b8" />
      <circle cx={540} cy={300} r={420} fill="url(#glow)" opacity={0.5 * warm} />
      {[170, 910].map((px, k) => <Person key={k} x={px} y={660} s={0.6} t={t} id={'h' + k} {...OTHERS[k * 2]} mood="smile" flip={k === 1} />)}
      <Person x={540} y={640} s={0.66} t={t} id="you12" {...YOU} mood={warm > 0.5 ? 'smile' : 'ok'} armL={[40, 60]} armR={[40, 60]} />
      {warm > 0 && [[360, 140], [540, 70], [720, 140]].map(([hx, hy], k) => <Heart key={k} x={hx} y={hy - 10 * Math.sin(t * 2 + k)} k={1.1 * pop(t, T.at(20, '大切に') - 0.2 + k * 0.15)} />)}
    </g>);
  }},
  // だから今夜、布団の中で、あの一言がまたよみがえったら、隣の席の同僚の顔を思い出してほしい。
  {a: T.s(21), chapter: 'むすび', draw: (t) => {
    const mate = t >= T.at(21, '隣の席') - 0.1;
    const k = pop(t, T.at(21, 'あの一言') - 0.1);
    return (<g>
      <NightRoom />
      <Futon x={420} y={470} w={620} c="#7a8fc4" />
      <LyingHead x={230} y={418} s={0.62} t={t} />
      {t >= T.at(21, 'あの一言') - 0.1 && <Thought x={600} y={190} w={440} h={260} tx={280} ty={350} k={mate ? 1 : k}>
        {!mate && <g transform="translate(-170 -104) scale(0.31)"><Meeting t={t} youMood="wow" /></g>}
        {mate && <g transform={`scale(${pop(t, T.at(21, '隣の席') - 0.1)})`}>
          <ellipse cx={0} cy={10} rx={84} ry={88} fill={SKIN} {...S()} />
          <path d="M -86 0 C -92 -96, 92 -98, 86 0 C 66 -44, -66 -44, -86 0 Z" fill="#3a2a22" {...S({strokeWidth: 4.5})} />
          <g fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth={5}><circle cx={-30} cy={14} r={24} /><circle cx={30} cy={14} r={24} /></g>
          <path d="M -40 14 Q -30 20 -20 14 M 20 14 Q 30 20 40 14" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M -18 54 Q 0 66 18 54" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>}
      </Thought>}
    </g>);
  }},
  // あの人は、もう、覚えていない。
  {a: T.s(22), chapter: 'むすび', draw: (t) => (<g>
    <NightRoom />
    <Futon x={480} y={470} w={620} c="#d9a35a" />
    <LyingHead x={290} y={418} s={0.62} t={t} asleep hair="#3a2a22" glasses />
    <Zzz x={380} y={300} t={t} />
    <Thought x={720} y={180} w={300} h={170} tx={380} ty={330} k={pop(t, T.s(22) + 0.2)}>
      <g transform="translate(0 6)"><path d="M -70 -10 H 70 Q 66 50 0 56 Q -66 50 -70 -10 Z" fill="#c94a3a" {...S({strokeWidth: 4})} /><path d="M -52 -10 Q -40 -26 -20 -14 Q 0 -30 20 -14 Q 40 -26 52 -10" fill="#f1d27a" {...S({strokeWidth: 3})} /><path d="M 30 -60 L 60 -4 M 46 -66 L 70 -6" stroke={INK} strokeWidth={5} strokeLinecap="round" />{[-30, 0].map(dx => <path key={dx} d={`M ${dx} -36 q 8 -12 0 -24`} fill="none" stroke="#9a958c" strokeWidth={4} strokeLinecap="round" />)}</g>
    </Thought>
  </g>)},
  // コメント欄で聞かせてほしい。 3つの錯覚のうち、あなたに一番当てはまったのは、どれだったか。
  {a: T.s(23), chapter: 'あなたは？', draw: (t) => {
    const ask = t >= T.s(24) - 0.1;
    const names = ['スポットライト効果', '透明性の錯覚', '評価が下がった'];
    return (<g>
      <rect width={SW} height={SH} fill="#1f2433" />
      {!ask && <g transform={`translate(540 290) scale(${pop(t, T.s(23))})`} filter="url(#dropS)">
        <rect x={-330} y={-150} width={660} height={300} rx={26} fill="#fbfaf4" {...S({strokeWidth: 6})} />
        <circle cx={-240} cy={-60} r={44} fill="#c9c3b6" {...S({strokeWidth: 4})} />
        <rect x={-170} y={-90} width={360} height={24} rx={12} fill="#d9d4cc" />
        <rect x={-170} y={-50} width={240} height={24} rx={12} fill="#d9d4cc" />
        <rect x={-280} y={50} width={560} height={64} rx={32} fill="#efe7d4" {...S({strokeWidth: 4})} />
        <text x={-250} y={94} fontFamily={SANS} fontWeight={700} fontSize={32} fill="#9a958c">コメントを書く…</text>
        <rect x={(-250 + ((t * 2) % 1 < 0.5 ? 0 : 0)) + 260} y={62} width={4} height={40} fill={INK} opacity={(t * 2) % 1 < 0.5 ? 1 : 0} />
      </g>}
      {ask && (['light', 'glass', 'down'] as const).map((kind, k) => {
        const kk = pop(t, T.s(24) + k * 0.2), lit = Math.floor(((t - T.s(24)) * 1.4)) % 3 === k && t < T.e(24);
        return (<g key={kind}>
          <Icon kind={kind} x={220 + k * 320} y={250} k={kk * (lit ? 1.12 : 1)} />
          <NumBadge n={['①', '②', '③'][k]} x={220 + k * 320 - 60} y={180} k={kk} />
          <text x={220 + k * 320} y={400} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill={lit ? '#fff2b0' : '#fbfaf4'} opacity={kk}>{names[k]}</text>
        </g>);
      })}
    </g>);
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
  const cur = shots[i], next = i + 1 < shots.length ? shots[i + 1].a : T.total;
  const v = t - cur.a;
  const zoom = (1 + 0.05 * (1 - easeOut(clamp(v / 0.3)))) * (1 + 0.035 * easeInOut(clamp(v / Math.max(1, next - cur.a))));
  const fadeIn = clamp(v / 0.18);
  const ph = phrases.find(p => t >= p.a - 0.05 && t < p.b + 0.35) || null;
  const chapterNo = t >= T.s(19) ? 4 : t >= T.s(16) ? 3 : t >= T.s(12) ? 2 : t >= T.s(6) ? 1 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs />
        <rect width={W} height={H} fill={BG} />
        <Title />
        <defs><clipPath id="stage"><rect x={SX} y={SY} width={SW} height={SH} /></clipPath>
          <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.62" /></linearGradient></defs>
        <g clipPath="url(#stage)">
          <g transform={`translate(${SX} ${SY})`}>
            {fadeIn < 1 && i > 0 && <g>{shots[i - 1].draw(t, t - shots[i - 1].a)}</g>}
            <g opacity={fadeIn} transform={`translate(540 330) scale(${zoom}) translate(-540 -330)`}>{cur.draw(t, v)}</g>
            <rect width={SW} height={SH} fill="url(#foot)" />
            <text x={22} y={42} fontFamily={SERIF} fontWeight={700} fontSize={28} fill="#fbfaf4" stroke="#000" strokeWidth={6} paintOrder="stroke" opacity={0.92}>{cur.chapter}</text>
            {ph && <text x={SW / 2} y={SH - 34} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={Math.min(50, 1010 / [...ph.s].length)} fill="#fbfaf4" stroke="#0b0b0f" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - ph.a + 0.05) / 0.12)}>{ph.s}</text>}
          </g>
        </g>
        <rect x={SX} y={SY} width={SW} height={SH} fill="none" stroke="#2a2d38" strokeWidth={2} />
        {/* the three illusions, the one being told lit */}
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
