// 「百足」なのに、百本足のムカデは一匹もいない — the centipede, retold in Japanese from a Vietnamese drawn video the owner sent
// (29/11/2026), drawn with Remotion. One picture or more for every part of a sentence, timed on the voice
// (src/timings/mukade.json, from doodle/voice.py).
import React from 'react';
import {
  W, H, INK, RED, HAND, MARK, SKIN, clamp, prog, lerp, easeOut, easeInOut, pop, hash, makeT, Timing, Shot, Movie, lineOn, Shadow, Paper, Sky,
  Label, Tag, Stamp, Person, PersonProps, Calendar,
} from './kit';
import {QMark, XMark, Sparkles} from './parts';
import {JapanMap} from './Tenji';
import timing from './timings/mukade.json';

const T = makeT(timing as Timing);
export const MUKADE_SECONDS = T.total;
const N = 17;

const S = (o: Record<string, unknown> = {}) => ({stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, ...o});
const BODY = '#2c2b36', BODY_L = '#4b4858', HEAD = '#d2402c', LEG = '#f0b43a', VENOM = '#57c95a';
const YOU: Partial<PersonProps> = {suit: '#3d74c4', pants: '#2a3350', tie: '#3d74c4', shirt: '#f3ead2', hairStyle: 'short'};

// ---------- the centipede ----------
type Pt = [number, number];
// points spaced evenly along a line of points, each with the direction toward the tail
const along = (pts: Pt[], n: number) => {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = L[L.length - 1];
  const out: {x: number; y: number; a: number}[] = [];
  for (let k = 0; k < n; k++) {
    const s = (total * k) / (n - 1);
    let i = 1;
    while (i < L.length - 1 && L[i] < s) i++;
    const f = clamp((s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]));
    out.push({x: lerp(pts[i - 1][0], pts[i][0], f), y: lerp(pts[i - 1][1], pts[i][1], f), a: Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])});
  }
  return out;
};
// a line of points from a function of u (0 = the head, 1 = the tail)
const curve = (fn: (u: number) => Pt, m = 40): Pt[] => Array.from({length: m + 1}).map((_, i) => fn(i / m));
const deg = (r: number) => (r * 180) / Math.PI;
// seen from above: spine from the head to the tail; 21 pairs of legs (as Scolopendra); walk 0–1 makes the legs ripple
const Centipede: React.FC<{spine: Pt[]; w?: number; t: number; walk?: number; pairs?: number; fangGlow?: number; eyes?: boolean; numbers?: number; hiPair?: number; tint?: number}> = ({spine, w = 60, t, walk = 1, pairs = 21, fangGlow = 0, eyes, numbers = 0, hiPair = -1, tint = 0}) => {
  const segs = along(spine, pairs + 2);   // 0: the head, 1..pairs: the leg segments, pairs + 1: the tail end
  const step = Math.hypot(segs[1].x - segs[0].x, segs[1].y - segs[0].y);
  const l1 = w * 0.55, l2 = w * 0.5, lw = Math.max(4, w * 0.15);
  const legs: React.ReactNode[] = [], bodies: React.ReactNode[] = [], tags: React.ReactNode[] = [];
  for (let k = pairs; k >= 1; k--) {
    const g = segs[k], last = k === pairs;
    [-1, 1].map(side => {
      const sw = Math.sin(t * 9 + k * 0.8 + (side > 0 ? Math.PI : 0)) * 0.3 * walk;
      const th = (last ? 1.2 : 0.12) + sw, th2 = th + (last ? 0.1 : 0.75);
      const L1 = last ? l1 * 1.5 : l1, L2 = last ? l2 * 1.6 : l2;
      const bx = 0, by = side * w * 0.42;
      const kx = bx + Math.sin(th) * L1, ky = by + side * Math.cos(th) * L1;
      const fx = kx + Math.sin(th2) * L2, fy = ky + side * Math.cos(th2) * L2;
      const hi = k === hiPair;
      legs.push(
        <g key={`${k}${side}`} transform={`translate(${g.x} ${g.y}) rotate(${deg(g.a)})`}>
          <polyline points={`${bx},${by} ${kx},${ky} ${fx},${fy}`} fill="none" stroke={INK} strokeWidth={lw + 5} strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={`${bx},${by} ${kx},${ky} ${fx},${fy}`} fill="none" stroke={hi ? '#e0442f' : LEG} strokeWidth={hi ? lw * 1.3 : lw} strokeLinecap="round" strokeLinejoin="round" />
        </g>,
      );
      return null;
    });
    bodies.push(
      <g key={'b' + k} transform={`translate(${g.x} ${g.y}) rotate(${deg(g.a)})`}>
        <rect x={-step * 0.62} y={-w / 2} width={step * 1.24} height={w} rx={w * 0.3} fill={k === hiPair ? '#8a7f3a' : BODY} stroke={INK} strokeWidth={Math.max(3, w * 0.07)} />
        <rect x={-step * 0.4} y={-w * 0.2} width={step * 0.8} height={w * 0.16} rx={w * 0.08} fill={BODY_L} />
      </g>,
    );
    if (numbers > 0 && k <= numbers) {
      const nx = g.x + Math.cos(g.a - Math.PI / 2) * (w * 0.95 + l1), ny = g.y + Math.sin(g.a - Math.PI / 2) * (w * 0.95 + l1);
      tags.push(<g key={'n' + k} transform={`translate(${nx} ${ny}) scale(${k === numbers ? 1.25 : 1})`}><circle r={w * 0.42} fill={k === numbers ? '#fff3c8' : '#fbf6ea'} {...S({strokeWidth: 3})} /><text y={w * 0.16} textAnchor="middle" fontFamily={MARK} fontSize={w * 0.46} fill={k === numbers ? RED : INK}>{k}</text></g>);
    }
  }
  // the tail end
  const tl = segs[pairs + 1];
  bodies.unshift(<g key="tail" transform={`translate(${tl.x} ${tl.y}) rotate(${deg(tl.a)})`}><rect x={-step * 0.5} y={-w * 0.4} width={step} height={w * 0.8} rx={w * 0.3} fill={BODY} stroke={INK} strokeWidth={Math.max(3, w * 0.07)} /></g>);
  const h = segs[0], hr = w * 0.62;
  const head = (
    <g transform={`translate(${h.x} ${h.y}) rotate(${deg(h.a)})`}>
      {/* antennae, forward (to -x) */}
      {[-1, 1].map(side => <path key={side} d={`M ${-hr * 0.7} ${side * hr * 0.35} C ${-hr * 1.8} ${side * hr * (0.6 + Math.sin(t * 3) * 0.1)}, ${-hr * 2.6} ${side * hr * 1.6}, ${-hr * 3.4} ${side * hr * (2.1 + Math.sin(t * 2.4 + side) * 0.2)}`} fill="none" stroke="#b8382a" strokeWidth={Math.max(4, w * 0.1)} strokeLinecap="round" />)}
      {/* the fangs: the first pair of legs, changed into hooks */}
      {fangGlow > 0 && <circle cx={-hr * 0.95} cy={0} r={hr * 1.15} fill="#fff3a0" opacity={0.45 * fangGlow} />}
      {[-1, 1].map(side => <path key={'f' + side} d={`M ${-hr * 0.3} ${side * hr * 0.75} C ${-hr * 1.1} ${side * hr * 1.2}, ${-hr * 1.95} ${side * hr * 0.75}, ${-hr * 1.8} ${side * hr * 0.05} C ${-hr * 1.55} ${side * hr * 0.4}, ${-hr * 1.1} ${side * hr * 0.55}, ${-hr * 0.55} ${side * hr * 0.3} Z`} fill="#1c1a20" stroke={fangGlow > 0 ? '#f6d44a' : INK} strokeWidth={Math.max(3, w * 0.06)} strokeLinejoin="round" />)}
      <ellipse cx={0} cy={0} rx={hr * 1.05} ry={hr * 0.95} fill={tint ? '#e25a3c' : HEAD} stroke={INK} strokeWidth={Math.max(3, w * 0.08)} />
      <ellipse cx={hr * 0.1} cy={-hr * 0.3} rx={hr * 0.45} ry={hr * 0.22} fill="#f08a6e" opacity={0.6} />
      {eyes && [-1, 1].map(side => <g key={'e' + side}><circle cx={-hr * 0.35} cy={side * hr * 0.42} r={hr * 0.3} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-hr * 0.42} cy={side * hr * 0.42} r={hr * 0.15} fill={INK} /></g>)}
    </g>
  );
  return <g>{legs}{bodies}{head}{tags}</g>;
};

// ---------- other things ----------
const Bat: React.FC<{x: number; y: number; s: number; t: number; flap?: boolean; dizzy?: boolean}> = ({x, y, s, t, flap = true, dizzy}) => {
  const f = flap ? Math.sin(t * 18) : 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map(k => <path key={k} transform={`scale(${k} ${1})`} d={`M 20 -10 C 70 ${-60 - f * 40}, 130 ${-50 - f * 50}, 170 ${-20 - f * 40} C 150 ${0 - f * 10}, 140 ${10 - f * 6}, 120 ${10} C 110 ${0}, 96 ${4}, 86 ${18} C 76 ${6}, 60 ${8}, 50 ${22} C 40 ${10}, 30 ${10}, 20 ${14} Z`} fill="#6a5a8a" {...S({strokeWidth: 4})} />)}
      <ellipse cx={0} cy={6} rx={34} ry={40} fill="#7a6a9a" {...S({strokeWidth: 4})} />
      <path d="M -24 -24 L -30 -58 L -8 -34 Z M 24 -24 L 30 -58 L 8 -34 Z" fill="#7a6a9a" {...S({strokeWidth: 4})} />
      {dizzy ? <g fill="none" stroke={INK} strokeWidth={3}><path d="M -16 -2 m -7 0 a 7 7 0 1 0 14 0 a 4 4 0 1 0 -8 0" /><path d="M 16 -2 m -7 0 a 7 7 0 1 0 14 0 a 4 4 0 1 0 -8 0" /></g>
        : <g><circle cx={-13} cy={-2} r={8} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={13} cy={-2} r={8} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={-12} cy={0} r={4} fill={INK} /><circle cx={12} cy={0} r={4} fill={INK} /></g>}
      <path d="M -8 22 L -4 30 L 0 22 L 4 30 L 8 22" fill="#fff" stroke={INK} strokeWidth={2.5} />
    </g>
  );
};
const Mouse: React.FC<{x: number; y: number; s: number; ko?: boolean; flip?: boolean}> = ({x, y, s, ko, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${ko ? 170 : 0} 0 -60)`}>
    <path d="M 120 -30 C 190 -40, 220 -100, 260 -80" fill="none" stroke="#e39a9a" strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={20} cy={-60} rx={120} ry={70} fill="#c9c7cf" {...S()} />
    <circle cx={-60} cy={-120} r={38} fill="#c9c7cf" {...S()} /><circle cx={-60} cy={-120} r={22} fill="#f2b3b3" />
    <ellipse cx={-110} cy={-60} rx={44} ry={36} fill="#c9c7cf" {...S()} />
    <circle cx={-152} cy={-56} r={9} fill="#e88a9a" />
    {ko ? <path d="M -122 -76 l 12 12 m 0 -12 l -12 12" stroke={INK} strokeWidth={4} /> : <circle cx={-114} cy={-70} r={7} fill={INK} />}
    {[[-20, 0], [60, 0]].map(([fx], i) => <ellipse key={i} cx={fx} cy={6} rx={20} ry={9} fill="#e8a8b0" {...S({strokeWidth: 3})} />)}
  </g>
);
// a sneaker seen from the side, its toe to the left, its sole at (x, y)
const ShoeSide: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#3d74c4'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} w={420} />
    <path d="M -200 -10 C -210 -60, -170 -80, -120 -90 L -10 -120 C 30 -150, 90 -170, 160 -160 C 200 -150, 210 -100, 200 -10 Z" fill={c} {...S()} />
    <path d="M -120 -90 C -60 -60, 60 -70, 190 -60" fill="none" stroke="#f6c543" strokeWidth={12} />
    <path d="M 40 -150 C 70 -162, 120 -166, 160 -160" fill="none" stroke="#1c1a20" strokeWidth={18} strokeLinecap="round" />
    <rect x={-210} y={-20} width={420} height={26} rx={12} fill="#fbfbf8" {...S({strokeWidth: 4})} />
    {[-80, -40, 0].map(lx => <path key={lx} d={`M ${lx} -116 L ${lx + 30} -104`} stroke="#fbfbf8" strokeWidth={6} />)}
  </g>
);
// a hand seen from the front, its wrist at (x, y)
const HandUp: React.FC<{x: number; y: number; s: number; bite?: number}> = ({x, y, s, bite = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={260} fill="#5d6b45" {...S()} />
    <path d="M -110 -60 C -120 -180, -100 -250, -60 -260 L 70 -260 C 110 -250, 120 -180, 110 -60 Z" fill={SKIN} {...S()} />
    {[[-90, 120], [-40, 160], [10, 170], [58, 150]].map(([fx, l], i) => <rect key={i} x={fx} y={-250 - l} width={40} height={l + 30} rx={20} fill={SKIN} {...S()} />)}
    <rect x={95} y={-250} width={40} height={130} rx={20} fill={SKIN} transform="rotate(35 115 -190)" {...S()} />
    {bite > 0 && <g opacity={bite}><circle cx={0} cy={-150} r={70} fill="#e05a4a" opacity={0.35} /><circle cx={-18} cy={-150} r={9} fill="#b02a1f" /><circle cx={18} cy={-150} r={9} fill="#b02a1f" /></g>}
  </g>
);
const Stopwatch: React.FC<{x: number; y: number; s: number; left: number}> = ({x, y, s, left}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#dropS)">
    <rect x={-20} y={-150} width={40} height={30} rx={6} fill="#d6453a" {...S({strokeWidth: 4})} />
    <circle r={120} fill="#fbfbf8" {...S({strokeWidth: 7})} />
    <path d={`M 0 0 L 0 -104 A 104 104 0 ${left > 15 ? 1 : 0} 1 ${Math.sin((left / 30) * Math.PI * 2) * 104} ${-Math.cos((left / 30) * Math.PI * 2) * 104} Z`} fill="#f6c0b8" />
    <text y={30} textAnchor="middle" fontFamily={MARK} fontSize={84} fill={INK}>{Math.ceil(left)}秒</text>
  </g>
);
const Scale: React.FC<{x: number; y: number; s: number; text: string}> = ({x, y, s, text}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={6} w={300} />
    <rect x={-140} y={-30} width={280} height={36} rx={8} fill="#e9e5d8" {...S({strokeWidth: 4})} />
    <rect x={-150} y={6} width={300} height={70} rx={10} fill="#fbfbf8" {...S()} />
    <rect x={-70} y={18} width={140} height={46} rx={6} fill="#2f3a33" />
    <text y={54} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={38} fill="#7ef08a">{text}</text>
  </g>
);
const Flask: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`}><path d="M -14 -90 V -50 L -46 0 H 46 L 14 -50 V -90 Z" fill="#eef6fa" {...S({strokeWidth: 4})} /><path d="M -32 -20 L -46 0 H 46 L 32 -20 Z" fill={c} /><rect x={-20} y={-100} width={40} height={12} rx={4} fill="#d9d4c8" {...S({strokeWidth: 3})} /></g>
);
const Eggs: React.FC<{x: number; y: number; s: number; t: number; shine?: number}> = ({x, y, s, t, shine = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 26}).map((_, i) => { const a = hash('eg' + i) * Math.PI * 2, r = Math.sqrt(hash('er' + i)) * 110; return <ellipse key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.8} rx={20} ry={16} transform={`rotate(${hash('ea' + i) * 180} ${Math.cos(a) * r} ${Math.sin(a) * r * 0.8})`} fill="#f7f3e6" stroke="#9a8f78" strokeWidth={3} />; })}
    {shine > 0 && <Sparkles x={0} y={0} r={110} t={t} c="#fff6c8" n={6} />}
  </g>
);
const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 30 C -60 -10, -50 -60, -18 -60 C -6 -60, 0 -50, 0 -42 C 0 -50, 6 -60, 18 -60 C 50 -60, 60 -10, 0 30 Z" fill="#e9607a" {...S({strokeWidth: 4})} /></g>
);
// the cave: dark rock, the ceiling with its hanging stones, a dim light from the mouth
const Cave: React.FC<{ceil: number}> = ({ceil}) => (
  <g>
    <Paper c="#2f2a3a" />
    <path d={`M 0 0 H ${W} V ${ceil} ` + Array.from({length: 9}).map((_, i) => { const x0 = W - i * 120; return `L ${x0 - 30} ${ceil + 40 + hash('st' + i) * 90} L ${x0 - 60} ${ceil} L ${x0 - 90} ${ceil + 20 + hash('su' + i) * 40} L ${x0 - 120} ${ceil}`; }).join(' ') + ' Z'} fill="#3e3650" {...S({strokeWidth: 5})} />
    <path d={`M 0 ${H} L 0 1500 C 200 1460, 400 1540, 600 1500 C 800 1460, 950 1520, ${W} 1490 L ${W} ${H} Z`} fill="#3a3346" {...S({strokeWidth: 5})} />
    <path d={`M ${W} ${ceil + 100} L 300 ${H} L 900 ${H} Z`} fill="#f6efd8" opacity={0.06} />
    {Array.from({length: 22}).map((_, i) => <circle key={i} cx={hash('cv' + i) * W} cy={ceil + 120 + hash('cy' + i) * 900} r={2 + hash('cr' + i) * 3} fill="#f6efd8" opacity={0.25} />)}
  </g>
);
// the entrance of a Japanese house: the step up, the floor, the door
const Genkan: React.FC = () => (
  <g>
    <Paper c="#e9d8bd" />
    <rect x={620} y={540} width={360} height={740} fill="#8a5a3a" {...S()} />
    <rect x={650} y={575} width={300} height={320} fill="#a06a44" {...S({strokeWidth: 4})} /><rect x={650} y={920} width={300} height={330} fill="#a06a44" {...S({strokeWidth: 4})} />
    <circle cx={930} cy={905} r={12} fill="#e3b23c" {...S({strokeWidth: 3})} />
    <rect x={90} y={620} width={340} height={340} fill="#e9c08a" {...S()} /><path d="M 260 620 V 960 M 90 790 H 430" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1280} width={W} height={640} fill="#b6553e" />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${i * 100} 1280 L ${i * 100 - 90} ${H}`} stroke="#9a4532" strokeWidth={4} />)}
    {Array.from({length: 6}).map((_, i) => <path key={'h' + i} d={`M 0 ${1350 + i * 100} H ${W}`} stroke="#9a4532" strokeWidth={4} />)}
    <rect x={0} y={1250} width={W} height={40} fill="#7a5236" {...S()} />
  </g>
);
// a blackboard
const Board: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <Paper c="#e8dcc0" />
    <rect x={60} y={620} width={960} height={860} rx={14} fill="#8a5a3a" {...S()} />
    <rect x={90} y={650} width={900} height={800} rx={8} fill="#2f5546" />
    {children}
  </g>
);
const Chalk: React.FC<{x: number; y: number; size: number; text: string; c?: string; o?: number}> = ({x, y, size, text, c = '#f3efe2', o = 1}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={MARK} fontSize={size} fill={c} opacity={o}>{text}</text>
);
// the soil, with the burrow
const Soil: React.FC = () => (
  <g>
    <Paper c="#5a3e2a" />
    <rect x={0} y={0} width={W} height={560} fill="#7a8a9a" />
    <path d="M 0 560 C 300 540, 700 580, 1080 552 V 600 H 0 Z" fill="#4a7a3a" {...S({strokeWidth: 4})} />
    {Array.from({length: 40}).map((_, i) => <ellipse key={i} cx={hash('so' + i) * W} cy={640 + hash('sy' + i) * 1250} rx={6 + hash('sr' + i) * 12} ry={4 + hash('sr' + i) * 6} fill={i % 2 ? '#6b4a32' : '#4a3222'} />)}
    <ellipse cx={540} cy={1080} rx={420} ry={340} fill="#3e2a1c" {...S({strokeWidth: 5})} />
  </g>
);

// ---------- the shots ----------
const coil = (cx: number, cy: number, r: number, turns: number, t0 = 0): Pt[] => curve(u => { const a = t0 + u * turns * Math.PI * 2; const rr = r * (1 - u * 0.25); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.82]; }, 80);
const wave = (x0: number, x1: number, y: number, amp: number, t: number, ph = 1.4): Pt[] => curve(u => [lerp(x0, x1, u), y + Math.sin(u * Math.PI * ph * 2 - t * 3) * amp], 60);

const shots: Shot[] = [
  // 0a  the hook: in a cave, a big centipede hangs from the ceiling; a bat comes flying
  {a: 0, draw: (t, v) => {
    const bx = lerp(1250, 600, prog(t, 0, T.at(0, '捕まえて') - 0.1)), by = 1240 + Math.sin(t * 4) * 20;
    const sway = Math.sin(t * 1.6) * 40;
    return (
      <g>
        <Cave ceil={560} />
        <Centipede spine={curve(u => [640 + Math.sin(u * 5.5 + 0.6) * 70 * (1 - u * 0.6) + sway * (1 - u), lerp(1200, 560, u)], 60)} w={84} t={t} walk={0.5} />
        <Bat x={bx} y={by} s={1.25} t={t} />
      </g>
    );
  }},
  // 0b  and catches it
  {a: T.at(0, '捕まえて') - 0.08, draw: (t, v) => {
    const a = T.at(0, '捕まえて'), k = easeOut(prog(t, a, 0.3));
    return (
      <g>
        <Cave ceil={560} />
        <Centipede spine={curve(u => [lerp(lerp(700, 620, k), 640, u * u) + Math.sin(u * 5.5 + 0.6) * 60 * (1 - u), lerp(lerp(1200, 1235, k), 560, u)], 60)} w={84} t={t} walk={1} />
        <Bat x={600} y={1260} s={1.25} t={t} flap={k < 0.5} dizzy={k >= 1} />
        {k > 0.2 && <g transform={`translate(560 1230) scale(${pop(t, a + 0.05, 260)}) rotate(${t * 40})`}><path d={Array.from({length: 12}).map((_, i) => { const r = i % 2 ? 60 : 150, an = (i / 12) * Math.PI * 2; return `${i ? 'L' : 'M'} ${Math.cos(an) * r} ${Math.sin(an) * r}`; }).join(' ') + ' Z'} fill="#f6c543" opacity={0.85} {...S({strokeWidth: 4})} /></g>}
        <Stamp t={t} text="パクッ！" x={300} y={1000} size={90} a={a + 0.1} rot={-10} />
      </g>
    );
  }},
  // 1a  its relatives: in the shoes at your door
  {a: T.s(1) - 0.08, draw: (t, v) => (
    <g>
      <Genkan />
      <ShoeSide x={300} y={1440} s={1.35} c="#3d74c4" />
      <ShoeSide x={760} y={1470} s={1.3} c="#d6453a" />
    </g>
  )},
  // 1b  in the shoe: two feelers come out
  {a: T.at(1, '靴の中') - 0.08, draw: (t, v) => {
    const a = T.at(1, '靴の中'), k = easeOut(prog(t, a + 0.2, 0.6));
    return (
      <g>
        <Genkan />
        <g transform="translate(540 1420) scale(2.1) translate(-540 -1500)">
          {[-1, 1].map(s2 => <path key={s2} d={`M ${560 + s2 * 6} 1340 C ${560 + s2 * 20} ${1340 - 60 * k}, ${560 + s2 * 50} ${1340 - 110 * k}, ${560 + s2 * (60 + Math.sin(t * 6 + s2) * 10)} ${1340 - 150 * k}`} fill="none" stroke="#b8382a" strokeWidth={6} strokeLinecap="round" />)}
          <ShoeSide x={520} y={1500} s={1} c="#3d74c4" />
        </g>
        {k > 0.6 && <text x={820} y={900} textAnchor="middle" fontFamily={MARK} fontSize={220} fill="#f6c543" stroke={INK} strokeWidth={10} paintOrder="stroke">！</text>}
      </g>
    );
  }},
  // 2  written 百足: a hundred legs
  {a: T.s(2) - 0.08, draw: (t, v) => {
    const a = T.at(2, '百足') - 0.1;
    return (
      <g>
        <Paper c="#cbb48a" />
        <g transform="rotate(-2 540 1050)" filter="url(#drop)">
          <rect x={170} y={600} width={740} height={960} fill="#fbf8f0" {...S({strokeWidth: 4})} />
          <text x={540} y={640} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={44} fill="#8a7a62" opacity={prog(t, a + 0.6, 0.3)}>む　か　で</text>
          {['百', '足'].map((ch, i) => { const k = pop(t, a + i * 0.35, 160); return k > 0 ? <text key={ch} x={540} y={980 + i * 400} textAnchor="middle" fontFamily={MARK} fontSize={330 * k} fill={INK}>{ch}</text> : null; })}
        </g>
        <Centipede spine={wave(1180 - prog(t, T.s(2), 4) * 700, 1180 - prog(t, T.s(2), 4) * 700 + 640, 1700, 14, t)} w={46} t={t} />
      </g>
    );
  }},
  // 3a  but not one has exactly a hundred legs: a magnifier goes over them all
  {a: T.s(3) - 0.08, draw: (t, v) => {
    const mx = lerp(180, 900, prog(t, T.s(3), T.at(3, '一匹も') - T.s(3)));
    return (
      <g>
        <Paper c="#efe5cc" />
        {[700, 980, 1260].map((yy, r) => <Centipede key={r} spine={wave(140 + r * 40, 900 + r * 40, yy, 12, t + r)} w={36 + r * 4} t={t + r} pairs={[15, 21, 23][r]} />)}
        <g transform={`translate(${mx} ${980 + Math.sin(t * 2) * 140}) rotate(-20)`}><circle r={130} fill="#cfe6f0" opacity={0.35} {...S({strokeWidth: 12})} /><rect x={-22} y={130} width={44} height={200} rx={16} fill="#7a5236" {...S()} /></g>
        <g transform="translate(540 1480)" filter="url(#drop)" opacity={prog(t, T.at(3, '一匹も'), 0.2)}><rect x={-300} y={-80} width={600} height={150} rx={16} fill="#fbf6ea" {...S({strokeWidth: 6})} /><text y={34} textAnchor="middle" fontFamily={MARK} fontSize={88} fill={INK}>100本足 <tspan fill={RED}>0匹</tspan></text></g>
      </g>
    );
  }},
  // 4  why?
  {a: T.s(4) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#f3d77a" />
      <Centipede spine={curve(u => [540 + Math.sin(u * 3) * 120, lerp(900, 1600, u)], 50)} w={70} t={t} walk={0.3} eyes />
      <QMark x={330} y={760} s={1.1 * pop(t, T.s(4), 220)} rot={-12} />
      <QMark x={780} y={720} s={0.8 * pop(t, T.s(4) + 0.15, 220)} rot={14} />
    </g>
  )},
  // 5a  legs go in pairs: one pair lit
  {a: T.s(5) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#f6e7c4" />
      <Centipede spine={curve(u => [lerp(-200, 1300, u), 1100 + Math.sin(u * 4) * 40], 60)} w={130} t={t} walk={0.4} pairs={9} hiPair={4} />
      <g transform="translate(540 760)" filter="url(#drop)" opacity={prog(t, T.at(5, '一組'), 0.2)}><rect x={-200} y={-70} width={400} height={130} rx={14} fill="#fbf6ea" {...S({strokeWidth: 6})} /><text y={30} textAnchor="middle" fontFamily={MARK} fontSize={80} fill={INK}>2本＝<tspan fill={RED}>1組</tspan></text></g>
    </g>
  )},
  // 5b  count the pairs: always odd
  {a: T.at(5, 'その組') - 0.08, draw: (t, v) => {
    const a = T.at(5, 'その組'), n = Math.min(21, Math.floor(prog(t, a, T.at(5, '奇数') - a) * 21));
    return (
      <g>
        <Paper c="#f6e7c4" />
        <Centipede spine={curve(u => [lerp(120, 960, u), 1150 + Math.sin(u * 6 - t) * 50], 60)} w={52} t={t} walk={0.6} numbers={n} />
        {[['15組', 230], ['21組', 540], ['191組', 850]].map(([txt, x], i) => <g key={i} transform={`translate(${x} 1480) scale(${pop(t, T.at(5, '奇数') + i * 0.12, 220)})`} filter="url(#dropS)"><rect x={-130} y={-56} width={260} height={100} rx={12} fill="#fff3c8" {...S({strokeWidth: 5})} /><text y={22} textAnchor="middle" fontFamily={MARK} fontSize={64} fill={RED}>{txt}</text></g>)}
        <Stamp t={t} text="いつも奇数" x={540} y={800} size={96} a={T.at(5, '奇数')} rot={-6} />
      </g>
    );
  }},
  // 6  100 legs = 50 pairs = even: impossible
  {a: T.s(6) - 0.08, draw: (t, v) => (
    <g>
      <Board>
        <Chalk x={540} y={820} size={110} text="100本" o={prog(t, T.s(6), 0.2)} />
        <Chalk x={540} y={980} size={110} text="＝ 50組" o={prog(t, T.at(6, '五十組'), 0.2)} />
        <Chalk x={540} y={1150} size={110} text="→ 偶数" c="#f6c543" o={prog(t, T.at(6, '偶数'), 0.2)} />
        {t > T.at(6, 'ありえない') && <XMark x={540} y={1000} r={300} t={t} a={T.at(6, 'ありえない')} />}
        {t > T.at(6, 'ありえない') + 0.3 && <Chalk x={540} y={1380} size={84} text="ありえない！" c="#ff8a7a" />}
      </Board>
    </g>
  )},
  // 7  the two fangs in front of its mouth
  {a: T.s(7) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#3f5a3a" />
      {Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={hash('lf' + i) * W} cy={600 + hash('ly' + i) * 1300} rx={70} ry={26} transform={`rotate(${hash('la' + i) * 180} ${hash('lf' + i) * W} ${600 + hash('ly' + i) * 1300})`} fill="#4c6c46" />)}
      <Centipede spine={curve(u => [540 + Math.sin(u * 2) * 40, lerp(860, 2600, u)], 40)} w={230} t={t} walk={0.2} pairs={7} fangGlow={pop(t, T.at(7, '牙'), 200)} />
      {t > T.at(7, '二本') && <g><path d="M 760 600 L 640 700" stroke="#fbf6ea" strokeWidth={8} /><Label t={t} text="牙？" x={820} y={580} size={70} a={T.at(7, '二本')} fill="#fff3c8" color={RED} /></g>}
    </g>
  )},
  // 8a  it is the first pair of legs, changed
  {a: T.s(8) - 0.08, draw: (t, v) => {
    const a = T.at(8, 'いちばん前'), m = easeInOut(prog(t, a, 1.2));
    return (
      <g>
        <Paper c="#f6e7c4" />
        <g transform="translate(540 1120)">
          <Shadow x={0} y={330} w={500} />
          {/* a leg turning into a hook */}
          <path d={`M -40 300 C ${lerp(-60, -180, m)} ${lerp(100, 40, m)}, ${lerp(-40, -140, m)} ${lerp(-150, -260, m)}, ${lerp(60, 40, m)} ${lerp(-300, -330, m)} C ${lerp(80, -40, m)} ${lerp(-200, -220, m)}, ${lerp(60, -20, m)} ${lerp(80, 60, m)}, 40 300 Z`} fill={m > 0.5 ? '#1c1a20' : LEG} {...S({strokeWidth: 8})} />
          {m > 0 && m < 1 && <Sparkles x={0} y={0} r={260} t={t} c="#f6c543" n={7} />}
        </g>
        <g transform="translate(270 760)" filter="url(#dropS)"><rect x={-180} y={-56} width={360} height={100} rx={12} fill="#fbf6ea" {...S({strokeWidth: 5})} /><text y={20} textAnchor="middle" fontFamily={MARK} fontSize={56} fill={INK}>{m < 0.5 ? 'いちばん前の足' : '毒のかぎ'}</text></g>
      </g>
    );
  }},
  // 8b  the venom runs inside it
  {a: T.at(8, '中を毒') - 0.08, draw: (t, v) => {
    const f = prog(t, T.at(8, '中を毒'), 1.1);
    const d = 'M 10 340 C -140 50, -110 -250, 50 -340';
    return (
      <g>
        <Paper c="#e6efe6" />
        <g transform="translate(560 1150)">
          <path d="M -40 360 C -200 60, -160 -260, 60 -360 C -60 -240, -80 40, 60 360 Z" fill="#1c1a20" {...S({strokeWidth: 8})} />
          <path d={d} fill="none" stroke="#3a3a44" strokeWidth={26} strokeLinecap="round" />
          <path d={d} fill="none" stroke={VENOM} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${f * 900} 2000`} />
          {f >= 1 && <circle cx={44} cy={-300 + ((t * 120) % 80)} r={16} fill={VENOM} {...S({strokeWidth: 3})} />}
        </g>
        <g transform="translate(300 760)" filter="url(#dropS)"><rect x={-130} y={-56} width={260} height={100} rx={12} fill="#e7f6e4" {...S({strokeWidth: 5})} /><text y={20} textAnchor="middle" fontFamily={MARK} fontSize={60} fill="#2e7d32">毒の管</text></g>
      </g>
    );
  }},
  // 9  so it bites with its legs
  {a: T.s(9) - 0.08, draw: (t, v) => {
    const snap = Math.max(0, Math.sin((t - T.s(9)) * 7));
    return (
      <g>
        <Paper c="#f3d77a" />
        <Centipede spine={curve(u => [540, lerp(900, 2500, u)], 40)} w={210 + snap * 6} t={t} walk={0.3} pairs={7} eyes fangGlow={snap} />
        {[0, 1, 2].map(i => <path key={i} d={`M ${300 - i * 30} ${700 + i * 60} l -80 -40 M ${780 + i * 30} ${700 + i * 60} l 80 -40`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={snap} />)}
        <Stamp t={t} text="足でかむ！" x={540} y={1500} size={100} a={T.at(9, '足で')} rot={-6} />
      </g>
    );
  }},
  // 10a  2018, a laboratory in China: a centipede of 3 grams
  {a: T.s(10) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#e3eef4" />
      {Array.from({length: 16}).map((_, i) => <path key={i} d={`M ${i * 70} 560 V ${H} M 0 ${560 + i * 90} H ${W}`} stroke="#cfe0ea" strokeWidth={3} />)}
      <rect x={60} y={700} width={960} height={16} fill="#8b9aa5" {...S({strokeWidth: 3})} />
      {[['#e9607a', 140], ['#57c95a', 260], ['#3d74c4', 780], ['#f6c543', 900]].map(([c, x], i) => <Flask key={i} x={x as number} y={700} c={c as string} />)}
      <rect x={0} y={1340} width={W} height={580} fill="#cfd6dc" {...S({strokeWidth: 4})} />
      <Calendar x={540} y={900} s={0.8} year="2018" top="中国" />
      <Scale x={540} y={1300} s={1.3} text="3g" />
      <Centipede spine={coil(540, 1240, 80, 1.4)} w={30} t={t} walk={0.4} />
    </g>
  )},
  // 10b  against a mouse 15 times heavier
  {a: T.at(10, '15倍') - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#e3eef4" />
      <rect x={0} y={1340} width={W} height={580} fill="#cfd6dc" {...S({strokeWidth: 4})} />
      <Scale x={260} y={1300} s={1.05} text="3g" />
      <Centipede spine={coil(260, 1250, 64, 1.4)} w={24} t={t} walk={0.4} />
      <Scale x={760} y={1300} s={1.25} text="45g" />
      <Mouse x={780} y={1300} s={1.15} />
      <g transform={`translate(540 900) scale(${pop(t, T.at(10, '15倍'), 200)})`} filter="url(#drop)"><rect x={-200} y={-80} width={400} height={150} rx={16} fill="#fff3c8" {...S({strokeWidth: 6})} /><text y={34} textAnchor="middle" fontFamily={MARK} fontSize={96} fill={RED}>15倍</text></g>
    </g>
  )},
  // 10c  about 30 seconds
  {a: T.at(10, '30秒') - 0.08, draw: (t, v) => {
    const left = 30 * (1 - prog(t, T.at(10, '30秒'), 1.6));
    return (
      <g>
        <Paper c="#e3eef4" />
        <rect x={0} y={1340} width={W} height={580} fill="#cfd6dc" {...S({strokeWidth: 4})} />
        <Stopwatch x={540} y={860} s={1.2} left={left} />
        <Mouse x={600} y={1330} s={1.2} ko={left <= 0} />
        <Centipede spine={curve(u => [lerp(330, 780, u), 1210 + Math.sin(u * 9) * 30], 40)} w={34} t={t} />
      </g>
    );
  }},
  // 11  the same kind lives in Japan: トビズムカデ
  {a: T.s(11) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#cfe3ec" />
      <JapanMap spread={0} t={t} oka={false} />
      <rect x={0} y={0} width={W} height={H} fill="#cfe3ec" opacity={0} />
      <g transform="translate(560 1120)"><Centipede spine={curve(u => [lerp(-120, 200, u), Math.sin(u * 5 - t * 2) * 30], 40)} w={44} t={t} /></g>
      <g transform={`translate(700 1460) scale(${pop(t, T.at(11, 'トビズムカデ'), 200)})`} filter="url(#drop)"><rect x={-260} y={-70} width={520} height={130} rx={14} fill="#fbf6ea" {...S({strokeWidth: 6})} /><text y={26} textAnchor="middle" fontFamily={MARK} fontSize={70} fill={INK}>トビズムカデ</text></g>
    </g>
  )},
  // 12a  the mother coils round her eggs
  {a: T.s(12) - 0.08, draw: (t, v) => (
    <g>
      <Soil />
      <Centipede spine={coil(540, 1080, 230, 1.05, -Math.PI / 2)} w={58} t={t} walk={0.15} />
      <Eggs x={540} y={1080} s={1.2} t={t} />
      {[0, 1].map(i => { const k = pop(t, T.at(12, '母親') + i * 0.3, 200); return k > 0 ? <Heart key={i} x={420 + i * 260} y={760 - i * 40 + Math.sin(t * 3 + i) * 10} s={k} /> : null; })}
    </g>
  )},
  // 12b  for weeks, hardly eating, cleaning the eggs
  {a: T.at(12, '何週間も') - 0.08, draw: (t, v) => {
    const a = T.at(12, '何週間も'), wk = Math.min(6, 1 + Math.floor(prog(t, a, 1.6) * 5));
    return (
      <g>
        <Soil />
        <Centipede spine={coil(540, 1080, 230, 1.05, -Math.PI / 2 + Math.sin(t * 2) * 0.05)} w={58} t={t} walk={0.15} />
        <Eggs x={540} y={1080} s={1.2} t={t} shine={t > T.at(12, 'きれいに') ? 1 : 0} />
        <g transform="translate(230 760)" filter="url(#drop)"><rect x={-120} y={-100} width={240} height={190} rx={10} fill="#fbf7ee" {...S({strokeWidth: 5})} /><rect x={-120} y={-100} width={240} height={50} fill="#c9372b" {...S({strokeWidth: 5})} /><text y={60} textAnchor="middle" fontFamily={MARK} fontSize={70} fill={INK}>{wk}週</text></g>
        <g transform="translate(860 770)" opacity={prog(t, T.at(12, 'ほとんど'), 0.2)}><ellipse rx={110} ry={40} fill="#fbfbf8" {...S({strokeWidth: 5})} /><path d="M -60 -50 L 60 30 M 60 -50 L -60 30" stroke={RED} strokeWidth={14} strokeLinecap="round" /></g>
      </g>
    );
  }},
  // 13a  the rainy season: the water drives them into the house
  {a: T.s(13) - 0.08, draw: (t, v) => (
    <g>
      <Sky top="#7f8fa0" bottom="#b9c3cc" />
      {Array.from({length: 50}).map((_, i) => { const x = hash('rx' + i) * W, y = ((hash('ry' + i) * H + t * 1400) % (H - 500)) + 500; return <path key={i} d={`M ${x} ${y} l -14 44`} stroke="#e9f0f6" strokeWidth={4} opacity={0.7} />; })}
      <rect x={180} y={760} width={720} height={720} fill="#e9dcc0" {...S()} />
      <path d="M 120 780 L 540 560 L 960 780 Z" fill="#4f545c" {...S()} />
      <rect x={260} y={880} width={220} height={200} fill="#a9c9d6" {...S({strokeWidth: 4})} /><rect x={600} y={880} width={220} height={200} fill="#a9c9d6" {...S({strokeWidth: 4})} />
      <rect x={440} y={1180} width={200} height={300} fill="#8a5a3a" {...S({strokeWidth: 4})} />
      <rect x={0} y={1480} width={W} height={440} fill="#6f8aa0" />
      {[0, 1, 2].map(k => <path key={k} d={`M ${((t * 60 + k * 400) % 1300) - 200} ${1530 + k * 60} q 40 -16 80 0 t 80 0`} fill="none" stroke="#cfe0ea" strokeWidth={5} />)}
      <Centipede spine={curve(u => [lerp(620, 640, u) + Math.sin(u * 6 + t * 3) * 12, lerp(1150 - prog(t, T.s(13), 3) * 120, 1470 - prog(t, T.s(13), 3) * 120, u)], 40)} w={30} t={t} />
    </g>
  )},
  // 13b  into the shoes and the futon
  {a: T.at(13, '靴や布団') - 0.08, draw: (t, v) => {
    const k = easeOut(prog(t, T.at(13, '布団'), 0.8));
    return (
      <g>
        <Paper c="#efe3c6" />
        <rect x={0} y={1100} width={W} height={820} fill="#c9b77a" />
        {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${i * 200} 1100 V ${H}`} stroke="#a8964f" strokeWidth={5} />)}
        <rect x={160} y={620} width={760} height={360} fill="#f3ead4" {...S()} /><path d="M 540 620 V 980 M 160 800 H 920" stroke={INK} strokeWidth={4} />
        <path d="M 120 1180 L 960 1180 L 1000 1460 L 80 1460 Z" fill="#f6f1e6" {...S()} />
        <path d="M 120 1180 L 960 1180 L 980 1300 L 100 1300 Z" fill="#e98aa0" {...S({strokeWidth: 4})} />
        <rect x={200} y={1120} width={220} height={80} rx={30} fill="#fbfbf8" {...S({strokeWidth: 4})} />
        <g transform={`translate(${lerp(1000, 760, k)} 1420)`}><Centipede spine={curve(u => [lerp(0, 260, u), Math.sin(u * 6 + t * 3) * 14], 30)} w={30} t={t} /></g>
        {k >= 1 && <text x={760} y={1080} textAnchor="middle" fontFamily={MARK} fontSize={160} fill="#f6c543" stroke={INK} strokeWidth={10} paintOrder="stroke">！</text>}
      </g>
    );
  }},
  // 14a  if bitten: wash with soap and running water
  {a: T.s(14) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#dcecf4" />
      <rect x={380} y={600} width={260} height={60} rx={20} fill="#9aa3a8" {...S()} /><rect x={560} y={600} width={60} height={150} rx={20} fill="#9aa3a8" {...S()} />
      <rect x={566} y={750} width={48} height={420} fill="#8ecbe8" opacity={0.75} />
      <HandUp x={600} y={1540} s={1.25} bite={1} />
      {t > T.at(14, '石けん') && <g transform="translate(300 1180) rotate(-12)"><rect x={-90} y={-50} width={180} height={100} rx={40} fill="#f2a6c0" {...S()} />{[0, 1, 2].map(i => <circle key={i} cx={-40 + i * 40} cy={-80 - i * 20} r={16 + i * 4} fill="#fbfbf8" opacity={0.8} {...S({strokeWidth: 3})} />)}</g>}
    </g>
  )},
  // 14b  cool it
  {a: T.at(14, '冷やし') - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#dcecf4" />
      <HandUp x={540} y={1540} s={1.25} bite={0.6} />
      <g transform="translate(560 1140) rotate(-18)" filter="url(#dropS)"><rect x={-130} y={-80} width={260} height={160} rx={30} fill="#9fd3f0" {...S()} /><path d="M -30 -30 L 30 30 M 30 -30 L -30 30 M 0 -42 V 42 M -42 0 H 42" stroke="#fbfbf8" strokeWidth={8} strokeLinecap="round" /></g>
    </g>
  )},
  // 14c  hard to breathe, feeling unwell: to the hospital at once
  {a: T.at(14, '息が') - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#dcecf4" />
      <g transform="translate(540 1180)" filter="url(#drop)">
        <rect x={-300} y={-300} width={600} height={560} fill="#fbfbf8" {...S()} />
        <rect x={-300} y={-340} width={600} height={60} fill="#3d74c4" {...S()} />
        {[-180, 0, 180].map(x => [-200, -60].map(y => <rect key={x + '' + y} x={x - 50} y={y} width={100} height={90} fill="#a9c9d6" {...S({strokeWidth: 4})} />))}
        <rect x={-70} y={80} width={140} height={180} fill="#a9c9d6" {...S({strokeWidth: 4})} />
        <g transform="translate(0 -460)"><rect x={-110} y={-110} width={220} height={220} rx={20} fill="#fbfbf8" {...S()} /><rect x={-30} y={-80} width={60} height={160} fill={RED} /><rect x={-80} y={-30} width={160} height={60} fill={RED} /></g>
      </g>
      <Stamp t={t} text="すぐ病院へ" x={540} y={1560} size={90} a={T.at(14, 'すぐ')} rot={-5} />
    </g>
  )},
  // 15  next time, count the pairs of its legs
  {a: T.s(15) - 0.08, draw: (t, v) => {
    const a = T.at(15, '足の組'), n = Math.min(21, Math.floor(prog(t, a, 1.4) * 21));
    return (
      <g>
        <Paper c="#efe3c6" />
        <rect x={0} y={1300} width={W} height={620} fill="#c99a6a" />
        {Array.from({length: 8}).map((_, i) => <path key={i} d={`M 0 ${1320 + i * 80} H ${W}`} stroke="#b07f52" strokeWidth={4} />)}
        <Person id="you15" t={t} x={240} y={1300} s={1.05} {...YOU} mood="wow" armL={[10, 10]} armR={[100, 110]} pointR />
        <Centipede spine={curve(u => [lerp(380, 940, u), 1480 + Math.sin(u * 5 - t * 2) * 30], 50)} w={34} t={t} numbers={n} />
      </g>
    );
  }},
  // 16  but from far away
  {a: T.s(16) - 0.08, draw: (t, v) => (
    <g>
      <Paper c="#efe3c6" />
      <rect x={0} y={1300} width={W} height={620} fill="#c99a6a" />
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M 0 ${1320 + i * 80} H ${W}`} stroke="#b07f52" strokeWidth={4} />)}
      <Person id="you16" t={t} x={200} y={1420} s={1.15} {...YOU} mood="ok" armL={[160, -100]} armR={[160, -100]} />
      <g transform="translate(200 812)"><rect x={-70} y={-30} width={60} height={60} rx={14} fill="#2b2a33" {...S({strokeWidth: 4})} /><rect x={10} y={-30} width={60} height={60} rx={14} fill="#2b2a33" {...S({strokeWidth: 4})} /><circle cx={-40} cy={0} r={18} fill="#9fd3f0" /><circle cx={40} cy={0} r={18} fill="#9fd3f0" /></g>
      <Centipede spine={curve(u => [lerp(820, 940, u), 1400 + Math.sin(u * 5 - t * 2) * 8], 30)} w={14} t={t} />
      <path d="M 330 1100 Q 580 1000 800 1360" fill="none" stroke={RED} strokeWidth={8} strokeDasharray="20 16" />
    </g>
  )},
];

// ---------- the words ----------
const words = (t: number) => (
  <g>
    {lineOn(t, T, 0, N) && <g>
      <Tag t={t} text="南米の洞窟" a={0} />
      <Label t={t} text="天井からぶら下がって" x={540} y={300} size={60} a={0} still bold font={MARK} />
      <Label t={t} text="{コウモリ}を捕まえる{ムカデ}がいる" x={540} y={440} size={62} a={0} still bold font={MARK} />
    </g>}
    {lineOn(t, T, 1, N) && <g>
      <Label t={t} text="その仲間が" x={540} y={330} size={60} a={T.s(1)} b={T.to(1, '仲間が')} />
      <Label t={t} text="あなたの{玄関の靴}の中にも…" x={540} y={455} size={60} a={T.at(1, 'あなた')} b={T.e(1)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 2, N) && <Label t={t} text="ムカデは漢字で…" x={540} y={380} size={62} a={T.s(2)} b={T.to(2, '漢字で')} />}
    {(lineOn(t, T, 3, N) || lineOn(t, T, 4, N)) && <g>
      <Label t={t} text="足がちょうど{百本}のムカデは" x={540} y={330} size={58} a={T.s(3)} b={T.to(3, 'ムカデは')} />
      <Label t={t} text="{一匹もいない}" x={540} y={455} size={76} a={T.at(3, '一匹も')} b={T.e(3)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 5, N) && <g>
      <Label t={t} text="足は{2本で1組}" x={540} y={330} size={62} a={T.s(5)} b={T.to(5, '一組')} />
      <Label t={t} text="組の数は、いつも{奇数}" x={540} y={455} size={66} a={T.at(5, 'その組')} b={T.e(5)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 6, N) && <g>
      <Label t={t} text="百本なら{50組}で偶数" x={540} y={330} size={62} a={T.s(6)} b={T.to(6, '偶数')} />
      <Label t={t} text="だから{ありえない}" x={540} y={455} size={70} a={T.at(6, 'だから')} b={T.e(6)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 7, N) && <Label t={t} text="口の前の、{牙}のような二本のかぎ" x={540} y={380} size={58} a={T.s(7)} b={T.e(7)} />}
    {lineOn(t, T, 8, N) && <g>
      <Label t={t} text="実は{いちばん前の足}が変わったもの" x={540} y={330} size={54} a={T.s(8)} b={T.to(8, 'もので')} />
      <Label t={t} text="中を{毒}が通る" x={540} y={455} size={70} a={T.at(8, '中を毒')} b={T.e(8)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 9, N) && <Label t={t} text="ムカデは{足でかみつく}" x={540} y={400} size={74} a={T.s(9)} b={T.e(9)} bold font={MARK} />}
    {lineOn(t, T, 10, N) && <g>
      <Tag t={t} text="2018年・中国の研究" a={T.s(10)} />
      <Label t={t} text="{3グラム}のムカデが" x={540} y={330} size={62} a={T.at(10, '3グラム')} b={T.to(10, 'ムカデが')} />
      <Label t={t} text="{15倍}重いネズミを{30秒}で倒す" x={540} y={455} size={60} a={T.at(10, '15倍')} b={T.e(10)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 11, N) && <Label t={t} text="日本にもいる{トビズムカデ}の仲間" x={540} y={400} size={58} a={T.s(11)} b={T.e(11)} bold font={MARK} />}
    {lineOn(t, T, 12, N) && <g>
      <Label t={t} text="母親になると{卵を抱いて}丸くなる" x={540} y={330} size={56} a={T.at(12, '母親')} b={T.to(12, '丸くなり')} />
      <Label t={t} text="{何週間も}食べずに、卵をきれいに" x={540} y={455} size={56} a={T.at(12, '何週間も')} b={T.e(12)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 13, N) && <g>
      <Tag t={t} text="梅雨・大雨のあと" a={T.s(13)} />
      <Label t={t} text="乾いた場所をさがして{家の中へ}" x={540} y={330} size={56} a={T.at(13, 'ムカデは')} b={T.to(13, '家に入り')} />
      <Label t={t} text="{靴や布団}にもぐりこむ" x={540} y={455} size={66} a={T.at(13, '靴や布団')} b={T.e(13)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 14, N) && <g>
      <Label t={t} text="{石けんと流水}で洗って冷やす" x={540} y={330} size={58} a={T.s(14)} b={T.to(14, '冷やし')} />
      <Label t={t} text="{息が苦しい・気分が悪い}→すぐ病院へ" x={540} y={455} size={52} a={T.at(14, '息が')} b={T.e(14)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 15, N) && <g>
      <Label t={t} text="次にムカデを見つけたら" x={540} y={330} size={60} a={T.s(15)} b={T.to(15, '見つけたら')} />
      <Label t={t} text="{足の組}を数えてみて" x={540} y={455} size={68} a={T.at(15, '足の組')} b={T.e(15)} bold font={MARK} />
    </g>}
    {lineOn(t, T, 16, N) && <g>
      <Label t={t} text="ただし" x={540} y={330} size={60} a={T.s(16)} b={T.to(16, 'ただし')} />
      <Label t={t} text="{ぜったいに遠くから}" x={540} y={460} size={76} a={T.at(16, 'ぜったい')} b={T.e(16)} bold font={MARK} />
    </g>}
  </g>
);

export const MukadeVideo: React.FC = () => <Movie shots={shots} words={words} credit="声：VOICEVOX:青山龍星　／　音楽：竹笛" end={T.e(16)} />;
