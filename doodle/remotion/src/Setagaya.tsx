// 世田谷一家殺害事件 — channel 13 (日本を震撼させた事件) of japan-news-video-factory, issue #154: the first video of that
// channel drawn in 2D (owner, 3/12/2026: "k thể ép cách edit đc, chỉ cần là 2d, và cảnh phù hợp với truyện", and of
// the script: "học cách viết của 2 video t gửi"). No fixed frame: every sentence gets a full-frame picture drawn for
// what it says (the house by the park at night, the family photograph, the open fridge, the calendar of the years, the
// map of the cleared land, the walk home at sunset, the evening in front of the television), people as faceless
// silhouettes, a small typed label at the top left, the words one phrase at a time in the lower middle. After the first
// trial the owner asked for more light and for prettier pictures ("hơi tối đúng k", "phần hình ảnh làm đẹp hơn đc k"):
// the scenes carry the things of a Japanese street and home (the utility pole and its wires, the tiled roof, the block
// wall, the mourning ribbon on the photograph), moonlight, mist, dust in the light, a sunset, and a film grain.
// Timed on the voice (src/timings/setagaya-ikka.json).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {W, H, makeT, Timing} from './kit';
import {clamp, prog, lerp, ease, easeOut, rnd} from './KokoroArt';
import timing from './timings/setagaya-ikka.json';

const T = makeT(timing as Timing);
const TM = timing as Timing;
export const SETAGAYA_SECONDS = T.total;
export const SETAGAYA_TRIAL_SECONDS = T.e(4) + 0.2;   // the first 20 s the owner asked to see first ("vẽ thử 20s đầu")

const SANS = '"Noto Sans CJK JP", sans-serif';
const MONO = '"Noto Sans Mono CJK JP", "Noto Sans CJK JP", monospace';
const RED = '#c8372d';
const PAPER = '#e9dfc6';
const SIL = '#0b0d14';

// ---------- light, camera, text ----------
const Defs: React.FC<{f: number}> = ({f}) => (
  <defs>
    <linearGradient id="sNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2747" /><stop offset="0.5" stopColor="#31466f" /><stop offset="1" stopColor="#5a6f98" /></linearGradient>
    <linearGradient id="sDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c2c5c" /><stop offset="0.35" stopColor="#7a4d7c" /><stop offset="0.7" stopColor="#e07d62" /><stop offset="1" stopColor="#f8c27a" /></linearGradient>
    <linearGradient id="sMorning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#86b2de" /><stop offset="0.7" stopColor="#d9e4ec" /><stop offset="1" stopColor="#f5d8b8" /></linearGradient>
    <linearGradient id="sSpring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc0e8" /><stop offset="1" stopColor="#e8f2f4" /></linearGradient>
    <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e4434" /><stop offset="1" stopColor="#80604a" /></linearGradient>
    <linearGradient id="wallNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#26324f" /><stop offset="1" stopColor="#3b4a6e" /></linearGradient>
    <linearGradient id="wallBrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2c23" /><stop offset="1" stopColor="#56412f" /></linearGradient>
    <linearGradient id="floorWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b3047" /><stop offset="1" stopColor="#1c2033" /></linearGradient>
    <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4152" /><stop offset="1" stopColor="#222735" /></linearGradient>
    <linearGradient id="duskGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a62" /><stop offset="0.25" stopColor="#5a3c50" /><stop offset="1" stopColor="#2a1c2c" /></linearGradient>
    <linearGradient id="duskRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8706a" /><stop offset="1" stopColor="#3e2c3c" /></linearGradient>
    <linearGradient id="photoSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e9fd0" /><stop offset="0.55" stopColor="#f2b98a" /><stop offset="1" stopColor="#f7d79c" /></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.55" stopColor="#fff" stopOpacity="0.02" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <radialGradient id="gAmber"><stop offset="0" stopColor="#ffd08a" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ffb85c" stopOpacity="0.32" /><stop offset="1" stopColor="#ffb85c" stopOpacity="0" /></radialGradient>
    <radialGradient id="gCool"><stop offset="0" stopColor="#dbeaff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#9cbde8" stopOpacity="0.3" /><stop offset="1" stopColor="#9cbde8" stopOpacity="0" /></radialGradient>
    <radialGradient id="gMoon"><stop offset="0" stopColor="#fff8e6" stopOpacity="0.9" /><stop offset="0.3" stopColor="#dfe6f7" stopOpacity="0.35" /><stop offset="1" stopColor="#dfe6f7" stopOpacity="0" /></radialGradient>
    <radialGradient id="gSun"><stop offset="0" stopColor="#fff2c4" stopOpacity="1" /><stop offset="0.25" stopColor="#ffd38a" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9f6a" stopOpacity="0" /></radialGradient>
    <radialGradient id="gTV"><stop offset="0" stopColor="#c9e4ff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#7fb0e8" stopOpacity="0.28" /><stop offset="1" stopColor="#7fb0e8" stopOpacity="0" /></radialGradient>
    <radialGradient id="gFlame"><stop offset="0" stopColor="#fff3c0" stopOpacity="1" /><stop offset="0.3" stopColor="#ffc36a" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a40" stopOpacity="0" /></radialGradient>
    <radialGradient id="vig" cx="50%" cy="42%" r="78%"><stop offset="0.62" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.36" /></radialGradient>
    <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
    <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.35" stopColor="#000" stopOpacity="0.28" /><stop offset="1" stopColor="#000" stopOpacity="0.5" /></linearGradient>
    <linearGradient id="beamDown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f1ff" stopOpacity="0.5" /><stop offset="1" stopColor="#e8f1ff" stopOpacity="0" /></linearGradient>
    <linearGradient id="fridgeSpill" x1="1" y1="0" x2="0" y2="0.6"><stop offset="0" stopColor="#eef6ff" stopOpacity="0.8" /><stop offset="1" stopColor="#eef6ff" stopOpacity="0" /></linearGradient>
    <linearGradient id="moonSpill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b9d0f5" stopOpacity="0.5" /><stop offset="1" stopColor="#b9d0f5" stopOpacity="0" /></linearGradient>
    <filter id="blur3"><feGaussianBlur stdDeviation="3" /></filter>
    <filter id="blur8"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="blur20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20" /></filter>
    <filter id="drop" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000" floodOpacity="0.55" /></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 7} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
  </defs>
);
const Glow: React.FC<{x: number; y: number; r: number; ry?: number; c?: string; o?: number}> = ({x, y, r, ry, c = 'gAmber', o = 1}) =>
  o <= 0 ? null : <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${c})`} opacity={o} style={{mixBlendMode: 'screen'}} />;
// the camera: from scale s0 to s1 round (cx, cy), drifting by (dx, dy), over d seconds
const Cam: React.FC<{v: number; d: number; cx: number; cy: number; s0?: number; s1?: number; dx?: number; dy?: number; children: React.ReactNode}> = ({v, d, cx, cy, s0 = 1, s1 = 1.08, dx = 0, dy = 0, children}) => {
  const p = clamp(v / d), q = 1 - Math.pow(1 - p, 1.6);
  const s = lerp(s0, s1, q);
  return <g transform={`translate(${cx + dx * q} ${cy + dy * q}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};
// specks of dust drifting in a light: inside the box (x, y, w, h)
const Dust: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; c?: string; seed?: number}> = ({t, x, y, w, h, n = 26, c = '#f4f7ff', seed = 1}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => {
      const k = i + seed * 100, sp = 6 + rnd(k) * 14;
      const px = x + ((rnd(k + 1) * w + Math.sin(t * 0.6 + k) * 18) % w + w) % w, py = y + ((rnd(k + 2) * h - t * sp) % h + h) % h;
      return <circle key={i} cx={px} cy={py} r={1.2 + rnd(k + 3) * 2.4} fill={c} opacity={0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2 + k))} />;
    })}
  </g>
);
// a band of mist drifting slowly
const Mist: React.FC<{t: number; y: number; o?: number; c?: string; seed?: number}> = ({t, y, o = 0.35, c = '#c9d6ee', seed = 1}) => (
  <g filter="url(#blur20)" opacity={o}>
    {Array.from({length: 7}, (_, i) => {
      const k = i + seed * 10;
      return <ellipse key={i} cx={((rnd(k) * 1400 + t * (12 + rnd(k + 1) * 14)) % 1500) - 210} cy={y + (rnd(k + 2) - 0.5) * 60} rx={220 + rnd(k + 3) * 160} ry={34 + rnd(k + 4) * 24} fill={c} />;
    })}
  </g>
);
// a label typed in, letter by letter, from moment a
const Typed: React.FC<{t: number; a: number; text: string; x: number; y: number; size?: number; color?: string; cps?: number; anchor?: 'start' | 'middle'; font?: string; weight?: number; rot?: number; edge?: string}> = ({t, a, text, x, y, size = 30, color = '#d9dfe9', cps = 22, anchor = 'start', font = MONO, weight = 700, rot = 0, edge = '#05070b'}) => {
  const n = Math.floor((t - a) * cps);
  if (n <= 0) return null;
  const shown = [...text].slice(0, n).join('');
  return <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontWeight={weight} fontSize={size} fill={color} letterSpacing={size * 0.08} stroke={edge} strokeWidth={edge === 'none' ? 0 : size * 0.18} paintOrder="stroke" strokeLinejoin="round" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{shown}</text>;
};
// a red rubber stamp that falls on moment a
const Stamp: React.FC<{t: number; a: number; text: string; x: number; y: number; size: number; rot?: number}> = ({t, a, text, x, y, size, rot = -10}) => {
  if (t < a) return null;
  const p = clamp((t - a) / 0.16), s = lerp(1.9, 1, easeOut(p));
  const w = [...text].length * size * 1.08 + size * 0.9, h = size * 1.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={lerp(0, 0.92, Math.min(1, p * 2))}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.12} fill="none" stroke={RED} strokeWidth={size * 0.09} />
      <rect x={-w / 2 + size * 0.16} y={-h / 2 + size * 0.16} width={w - size * 0.32} height={h - size * 0.32} rx={size * 0.08} fill="none" stroke={RED} strokeWidth={size * 0.035} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={size} fill={RED} letterSpacing={size * 0.08}>{text}</text>
    </g>
  );
};
// the place and the time, typed at the top left of a picture
const Where: React.FC<{t: number; a: number; lines: string[]; y0?: number}> = ({t, a, lines, y0 = 250}) => (
  <g>
    {lines.map((s, i) => <Typed key={i} t={t} a={a + i * 0.35} text={s} x={70} y={y0 + i * 46} size={i === 0 ? 32 : 26} color={i === 0 ? '#eef1f6' : '#c3cad6'} />)}
  </g>
);

// ---------- people: faceless silhouettes ----------
type Kind = 'man' | 'woman' | 'girl' | 'boy' | 'killer';
type Pt = [number, number];
// standing or walking, seen from the front or the back (a silhouette shows no face): feet at (x, y), h tall.
// armL / armR: where a hand goes (relative to the feet, in pixels), to hold a hand or a bag; glow: a soft light round
// the figure (a light behind it); rim: a thin light on one edge (dx of the light).
type SilProps = {x: number; y: number; h: number; kind: Kind; c?: string; walk?: number; bag?: number; armL?: Pt; armR?: Pt; o?: number; glow?: string; glowO?: number; rim?: string; rimDx?: number};
const SilBody: React.FC<SilProps & {c: string}> = ({h, kind, c, walk, bag = 0, armL, armR}) => {
  const u = h / 100;
  const child = kind === 'girl' || kind === 'boy';
  const female = kind === 'woman' || kind === 'girl';
  const hr = (child ? 9.6 : 7.2) * u;
  const sh = (child ? 10 : female ? 11 : kind === 'killer' ? 14.5 : 13) * u;
  const wa = (child ? 8.5 : female ? 8.2 : kind === 'killer' ? 13 : 10.5) * u;
  const hipY = (child ? -45 : -48) * u, shY = (child ? -73 : -81) * u;
  const headY = shY - hr - 2.4 * u;
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const lw = (child ? 6.4 : female ? 6 : 7.4) * u;
  const leg = (side: number) => {
    const a = (side * sw * 15) * Math.PI / 180, L = -hipY - 2 * u;
    const kx = side * 4.4 * u + Math.sin(a) * L, ky = hipY + Math.cos(a) * L;
    return (
      <g key={'l' + side}>
        <path d={`M ${side * 4.6 * u} ${hipY} L ${kx} ${ky}`} stroke={c} strokeWidth={lw} strokeLinecap="round" />
        <ellipse cx={kx + 1.5 * u} cy={ky + 1 * u} rx={4.6 * u} ry={2.2 * u} fill={c} />
      </g>
    );
  };
  const arm = (side: number, to?: Pt) => {
    const x0 = side * (sh - 2.6 * u), y0 = shY + 3 * u, aw = (child ? 5 : 5.4) * u;
    if (to) {
      const ex = (x0 + to[0]) / 2 + side * 3 * u, ey = (y0 + to[1]) / 2 + 5 * u;
      return <path key={'a' + side} d={`M ${x0} ${y0} Q ${ex} ${ey} ${to[0]} ${to[1]}`} stroke={c} strokeWidth={aw} strokeLinecap="round" fill="none" />;
    }
    const a = (side * 7 + (walk === undefined ? 0 : -side * sw * 13)) * Math.PI / 180, L = (child ? 26 : 31) * u;
    return <path key={'a' + side} d={`M ${x0} ${y0} Q ${x0 + side * 2 * u} ${y0 + L * 0.5} ${x0 + Math.sin(a) * L * side} ${y0 + Math.cos(a) * L}`} stroke={c} strokeWidth={aw} strokeLinecap="round" fill="none" />;
  };
  const hem = female ? hipY + (child ? 9 : 14) * u : kind === 'killer' ? hipY + 6 * u : hipY + 1 * u;
  const flare = female ? (child ? 3 : 4.5) * u : kind === 'killer' ? 1 * u : 0;
  const torso = `M ${-sh} ${shY + 5 * u} Q ${-sh} ${shY} ${-sh + 5 * u} ${shY - 0.5 * u} L ${sh - 5 * u} ${shY - 0.5 * u} Q ${sh} ${shY} ${sh} ${shY + 5 * u}`
    + ` Q ${wa + 1 * u} ${(shY + hipY) / 2} ${wa} ${hipY - 2 * u} L ${wa + flare} ${hem} L ${-wa - flare} ${hem} L ${-wa} ${hipY - 2 * u} Q ${-wa - 1 * u} ${(shY + hipY) / 2} ${-sh} ${shY + 5 * u} Z`;
  return (
    <g>
      {leg(-1)}{leg(1)}
      {arm(-1, armL)}{arm(1, armR)}
      <path d={torso} fill={c} />
      <rect x={-2.8 * u} y={headY + hr - 1.5 * u} width={5.6 * u} height={4.5 * u} fill={c} />
      <ellipse cx={0} cy={headY} rx={hr * 0.94} ry={hr} fill={c} />
      {female && <path d={`M ${-hr - 1.4 * u} ${headY + (child ? 4 : 7) * u} Q ${-hr - 2 * u} ${headY - hr - 2 * u} 0 ${headY - hr - 1.6 * u} Q ${hr + 2 * u} ${headY - hr - 2 * u} ${hr + 1.4 * u} ${headY + (child ? 4 : 7) * u} Q 0 ${headY + (child ? 7 : 10) * u} ${-hr - 1.4 * u} ${headY + (child ? 4 : 7) * u} Z`} fill={c} />}
      {kind === 'killer' && (
        <g>
          <ellipse cx={0} cy={headY - hr * 0.3} rx={hr * 1.6} ry={hr * 0.3} fill={c} />
          <path d={`M ${-hr * 0.98} ${headY - hr * 0.3} Q ${-hr} ${headY - hr * 1.5} 0 ${headY - hr * 1.5} Q ${hr} ${headY - hr * 1.5} ${hr * 0.98} ${headY - hr * 0.3} Z`} fill={c} />
        </g>
      )}
      {bag ? <g transform={`translate(${bag * (sh + 3 * u)} ${hipY + 4 * u})`}><path d={`M ${-6 * u} ${2 * u} L ${6 * u} ${2 * u} L ${7 * u} ${16 * u} L ${-7 * u} ${16 * u} Z`} fill={c} /><path d={`M ${-3.5 * u} ${2 * u} Q 0 ${-5 * u} ${3.5 * u} ${2 * u}`} fill="none" stroke={c} strokeWidth={1.4 * u} /></g> : null}
    </g>
  );
};
const Sil: React.FC<SilProps> = (p) => {
  const {x, y, h, c = SIL, walk, o = 1, glow, glowO = 0.8, rim, rimDx = 3} = p;
  const bob = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * 1.1 * h / 100;
  return (
    <g transform={`translate(${x} ${y - bob})`} opacity={o}>
      {glow && <g filter="url(#blur8)" opacity={glowO}><SilBody {...p} c={glow} /></g>}
      {rim && <g transform={`translate(${rimDx} 0)`} filter="url(#blur3)"><SilBody {...p} c={rim} /></g>}
      <SilBody {...p} c={c} />
    </g>
  );
};
// the man crouched in the light of the open fridge, seen from the side, facing right, a cup held to his mouth
const Crouch: React.FC<{x: number; y: number; s: number; c?: string; t: number; rim?: string}> = ({x, y, s, c = SIL, t, rim}) => {
  const lift = Math.sin(t * 2.4) * 2;
  const body = (col: string) => {
    const ln = (w: number) => ({stroke: col, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'});
    return (
      <g>
        <path d="M -40 -6 L 4 -2" {...ln(22)} />
        <path d="M -34 -70 L 30 -78 L 24 -4" {...ln(26)} />
        <path d="M -40 -76 Q -46 -130 -6 -172" {...ln(52)} />
        <circle cx={14} cy={-206} r={28} fill={col} />
        <ellipse cx={12} cy={-222} rx={44} ry={9} fill={col} />
        <path d="M -16 -222 Q -16 -258 12 -258 Q 40 -258 40 -222 Z" fill={col} />
        <path d={`M 0 -160 L 52 -${126 + lift} L 50 -${182 + lift}`} {...ln(17)} />
        <path d="M -26 -150 L 8 -110 L 30 -96" {...ln(16)} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rim && <g transform="translate(4 -2)" filter="url(#blur3)">{body(rim)}</g>}
      {body(c)}
      <g transform={`translate(52 ${-196 - lift}) rotate(-28)`}>
        <path d="M -16 -14 L 16 -14 L 12 18 L -12 18 Z" fill="#f2f0ea" />
        <rect x={-18} y={-20} width={36} height={8} rx={2} fill="#9a2b30" />
      </g>
    </g>
  );
};

// ---------- the things of a Japanese street ----------
const Stars: React.FC<{t: number; n?: number; y1?: number}> = ({t, n = 70, y1 = 700}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={rnd(i + 3) * W} cy={rnd(i + 91) * y1} r={0.8 + rnd(i + 7) * 1.7} fill="#eef2ff" opacity={0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * (1 + rnd(i) * 2) + i))} />)}</g>
);
// round clumps of trees with a lighter edge on the moon side
const Trees: React.FC<{y: number; seed?: number; c1?: string; c2?: string; n?: number; r0?: number}> = ({y, seed = 1, c1 = '#21372b', c2 = '#345640', n = 16, r0 = 70}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const x = -60 + (i / (n - 1)) * (W + 120) + (rnd(i + seed) - 0.5) * 50, r = r0 + rnd(i * 3 + seed) * r0 * 0.7, yy = y - rnd(i * 5 + seed) * r0 * 1.1;
      return <g key={i}><circle cx={x} cy={yy} r={r} fill={c1} /><circle cx={x + r * 0.22} cy={yy - r * 0.3} r={r * 0.6} fill={c2} opacity={0.7} /><circle cx={x + r * 0.35} cy={yy - r * 0.45} r={r * 0.28} fill={c2} opacity={0.6} /></g>;
    })}
    <rect x={0} y={y} width={W} height={60} fill={c1} />
  </g>
);
// a wooden utility pole with its cross-arm: foot at (x, y), h tall, s its scale
const Pole: React.FC<{x: number; y: number; h: number; s?: number; c?: string}> = ({x, y, h, s = 1, c = '#1c2232'}) => (
  <g>
    <path d={`M ${x - 7 * s} ${y} L ${x - 5 * s} ${y - h} L ${x + 5 * s} ${y - h} L ${x + 7 * s} ${y} Z`} fill={c} />
    <rect x={x - 46 * s} y={y - h + 26 * s} width={92 * s} height={7 * s} fill={c} />
    <rect x={x - 34 * s} y={y - h + 58 * s} width={68 * s} height={6 * s} fill={c} />
    {[-40, -14, 14, 40].map(dx => <rect key={dx} x={x + dx * s - 3 * s} y={y - h + 16 * s} width={6 * s} height={11 * s} rx={2 * s} fill={c} />)}
    <rect x={x + 8 * s} y={y - h + 120 * s} width={26 * s} height={38 * s} rx={4 * s} fill={c} />
  </g>
);
// wires that sag between two points
const Wires: React.FC<{a: Pt; b: Pt; n?: number; gap?: number; sag?: number; c?: string; w?: number}> = ({a, b, n = 3, gap = 12, sag = 40, c = '#1c2232', w = 2.2}) => (
  <g>{Array.from({length: n}, (_, i) => <path key={i} d={`M ${a[0]} ${a[1] + i * gap} Q ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + i * gap + sag} ${b[0]} ${b[1] + i * gap * 0.6}`} fill="none" stroke={c} strokeWidth={w} />)}</g>
);
// a two-storey Japanese house with a hipped tiled roof, a small balcony, its upper-left window lit
const House: React.FC<{t: number; x?: number; y?: number; on?: number; porch?: number}> = ({t, x = 300, y = 1035, on: light = 1, porch = 1}) => {
  const w = 480, hh = 330, flick = 0.94 + 0.06 * Math.sin(t * 3.1);
  const win = (wx: number, wy: number, ww: number, wh: number, lit: boolean) => {
    const on = lit ? light : 0;
    return (
    <g>
      <rect x={wx} y={wy} width={ww} height={wh} fill="#3a4560" />
      <path d={`M ${wx + ww * 0.15} ${wy + wh} L ${wx + ww * 0.55} ${wy} L ${wx + ww * 0.75} ${wy} L ${wx + ww * 0.35} ${wy + wh} Z`} fill="#8fa2c8" opacity={0.25} />
      {on > 0 && <g opacity={on}><rect x={wx} y={wy} width={ww} height={wh} fill="#ffd58a" opacity={flick} /><path d={`M ${wx} ${wy} L ${wx + ww * 0.28} ${wy} Q ${wx + ww * 0.2} ${wy + wh * 0.5} ${wx + ww * 0.24} ${wy + wh} L ${wx} ${wy + wh} Z`} fill="#e8a95c" /><path d={`M ${wx + ww} ${wy} L ${wx + ww * 0.72} ${wy} Q ${wx + ww * 0.8} ${wy + wh * 0.5} ${wx + ww * 0.76} ${wy + wh} L ${wx + ww} ${wy + wh} Z`} fill="#e8a95c" /></g>}
      <path d={`M ${wx + ww / 2} ${wy} V ${wy + wh}`} stroke="#3a3f4c" strokeWidth={5} />
      <rect x={wx} y={wy} width={ww} height={wh} fill="none" stroke="#3a3f4c" strokeWidth={7} />
      <rect x={wx - 6} y={wy + wh} width={ww + 12} height={7} fill="#4a5163" />
    </g>
    );
  };
  return (
    <g>
      <Glow x={x + 112} y={y - 245} r={280} ry={210} c="gAmber" o={0.55 * light} />
      <rect x={x} y={y - hh} width={w} height={hh} fill="#7d879c" />
      <rect x={x + w - 110} y={y - hh} width={110} height={hh} fill="#68728a" />
      {Array.from({length: 16}, (_, i) => <line key={i} x1={x} x2={x + w} y1={y - hh + 20 * i + 12} y2={y - hh + 20 * i + 12} stroke="#717b91" strokeWidth={2} />)}
      <path d={`M ${x - 22} ${y - 158} L ${x + w + 22} ${y - 158} L ${x + w + 8} ${y - 176} L ${x - 8} ${y - 176} Z`} fill="#3b4254" />
      <path d={`M ${x - 46} ${y - hh + 8} L ${x + 70} ${y - hh - 112} L ${x + w - 70} ${y - hh - 112} L ${x + w + 46} ${y - hh + 8} Z`} fill="#404a60" />
      {Array.from({length: 7}, (_, i) => { const yy = y - hh - 100 + i * 16, k = (yy - (y - hh - 112)) / 120; return <line key={i} x1={x + 70 - 116 * k} x2={x + w - 70 + 116 * k} y1={yy} y2={yy} stroke="#343c50" strokeWidth={3} />; })}
      <path d={`M ${x - 46} ${y - hh + 8} L ${x + 70} ${y - hh - 112} L ${x + w - 70} ${y - hh - 112} L ${x + w + 46} ${y - hh + 8}`} fill="none" stroke="#5a6680" strokeWidth={5} />
      <path d={`M ${x + 70} ${y - hh - 112} L ${x + w - 70} ${y - hh - 112}`} stroke="#8796b8" strokeWidth={4} />
      {win(x + 54, y - 292, 112, 92, true)}
      {win(x + 222, y - 292, 92, 92, false)}
      <rect x={x + 340} y={y - 236} width={130} height={8} fill="#4a5163" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={x + 342 + i * 15} y={y - 236} width={4} height={60} fill="#4a5163" />)}
      <rect x={x + 336} y={y - 180} width={138} height={8} fill="#4a5163" />
      {win(x + 54, y - 130, 136, 86, false)}
      <rect x={x + 300} y={y - 140} width={70} height={140} fill="#3a2c24" />
      <rect x={x + 300} y={y - 140} width={70} height={140} fill="none" stroke="#4a5163" strokeWidth={5} />
      <circle cx={x + 358} cy={y - 68} r={4} fill="#b8bcc6" />
      <path d={`M ${x + 286} ${y - 150} L ${x + 384} ${y - 150} L ${x + 392} ${y - 164} L ${x + 278} ${y - 164} Z`} fill="#3b4254" />
      <circle cx={x + 395} cy={y - 122} r={7} fill={porch > 0.5 ? '#ffe0a0' : '#8a8f9c'} />
      <Glow x={x + 395} y={y - 122} r={60} c="gAmber" o={0.8 * porch} />
    </g>
  );
};
// the block wall in front of a house, with a gap for the gate
const BlockWall: React.FC<{x0: number; x1: number; y: number; gap: [number, number]}> = ({x0, x1, y, gap}) => {
  const seg = (a: number, b: number) => (
    <g key={a}>
      <rect x={a} y={y - 82} width={b - a} height={82} fill="#69707f" />
      {[0, 1, 2, 3].map(r => <line key={r} x1={a} x2={b} y1={y - 82 + r * 20.5} y2={y - 82 + r * 20.5} stroke="#5a606e" strokeWidth={2.5} />)}
      {Array.from({length: Math.floor((b - a) / 40)}, (_, i) => [0, 1, 2, 3].map(r => <line key={i + '-' + r} x1={a + i * 40 + (r % 2) * 20} x2={a + i * 40 + (r % 2) * 20} y1={y - 82 + r * 20.5} y2={y - 82 + (r + 1) * 20.5} stroke="#5a606e" strokeWidth={2} />))}
      <rect x={a} y={y - 88} width={b - a} height={8} fill="#7c8496" />
    </g>
  );
  return <g>{seg(x0, gap[0])}{seg(gap[1], x1)}<rect x={gap[0] - 14} y={y - 108} width={14} height={108} fill="#565c6a" /><rect x={gap[1]} y={y - 108} width={14} height={108} fill="#565c6a" /><rect x={gap[1] + 20} y={y - 70} width={40} height={30} rx={3} fill="#a3392f" /></g>;
};
const StreetLamp: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>
    <path d={`M ${x - 50} ${y - 352} L ${x - 160} ${y + 80} L ${x + 60} ${y + 80} Z`} fill="url(#beamDown)" opacity={0.55} style={{mixBlendMode: 'screen'}} />
    <Glow x={x - 50} y={y + 80} r={190} ry={46} c="gCool" o={0.7} />
    <rect x={x - 6} y={y - 360} width={12} height={440} fill="#262b38" />
    <path d={`M ${x} ${y - 356} Q ${x - 10} ${y - 380} ${x - 54} ${y - 372}`} fill="none" stroke="#262b38" strokeWidth={9} />
    <rect x={x - 80} y={y - 376} width={52} height={14} rx={5} fill="#3a3e48" />
    <Glow x={x - 54} y={y - 362} r={70} c="gCool" o={0.95 + 0.05 * Math.sin(t * 5)} />
  </g>
);

// A — the night of 30 December 2000: the house at the edge of the park, the man in the light of the street lamp
const ShotNight: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const man = prog(t, T.at(0, '一人') - 0.15, 0.5);
  return (
    <g>
      <Cam v={v} d={d} cx={560} cy={880} s0={1} s1={1.08}>
        <rect width={W} height={H} fill="url(#sNight)" />
        <Stars t={t} />
        <Glow x={820} y={560} r={260} c="gMoon" o={0.85} />
        <circle cx={820} cy={560} r={46} fill="#f6f1e2" />
        <circle cx={806} cy={550} r={9} fill="#e3dccb" /><circle cx={834} cy={574} r={6} fill="#e3dccb" />
        <g filter="url(#blur8)" opacity={0.55}>
          <ellipse cx={(700 + t * 9) % 1400 - 100} cy={600} rx={190} ry={16} fill="#8b9bc0" />
          <ellipse cx={(200 + t * 6) % 1400 - 100} cy={470} rx={240} ry={14} fill="#7d8db3" />
        </g>
        <Trees y={985} seed={7} n={14} r0={56} c1="#3a4e66" c2="#4b6080" />
        <Trees y={1005} seed={2} n={15} r0={80} />
        <rect x={0} y={1000} width={W} height={H - 1000} fill="#2b3346" />
        <Wires a={[-20, 640]} b={[1100, 600]} n={3} gap={14} sag={60} />
        <Pole x={150} y={1085} h={560} s={1.05} />
        <Wires a={[150, 548]} b={[1100, 700]} n={2} gap={16} sag={40} />
        <House t={t} />
        <BlockWall x0={250} x1={830} y={1085} gap={[560, 640]} />
        <rect x={0} y={1080} width={W} height={26} fill="#4c5466" />
        <rect x={0} y={1104} width={W} height={H - 1104} fill="url(#road)" />
        <Mist t={t} y={1080} o={0.4} />
        <StreetLamp x={1010} y={1080} t={t} />
        <Glow x={850} y={1175} r={230} ry={60} c="gCool" o={0.7} />
        <ellipse cx={835} cy={1186} rx={80} ry={12} fill="#000" opacity={0.5 * man} />
        <Sil x={850} y={1185} h={330} kind="killer" o={man} rim="#c7dbff" rimDx={5} />
      </Cam>
      <Where t={t} a={0.05} lines={['2000年12月30日　深夜', '東京都世田谷区　上祖師谷']} y0={440} />
    </g>
  );
};
// B — the family's photograph on the wall; at 「奪い」 it goes grey and the black mourning ribbon falls on its frame
const ShotFamily: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const a = T.at(0, '一家'), g = prog(t, T.at(0, '奪') - 0.1, 0.6);
  const fx = 260, fy = 430, fw = 560, fh = 450, px = fx + 46, py = fy + 46, pw = fw - 92, ph = fh - 92;
  const fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 5.3);
  const fam: {x: number; h: number; kind: Kind}[] = [{x: 410, h: 190, kind: 'man'}, {x: 488, h: 132, kind: 'girl'}, {x: 556, h: 122, kind: 'boy'}, {x: 632, h: 178, kind: 'woman'}];
  return (
    <g>
      <rect width={W} height={H} fill="url(#wallBrown)" />
      {Array.from({length: 14}, (_, i) => <line key={i} x1={i * 80 + 20} x2={i * 80 + 20} y1={0} y2={1100} stroke="#4a382b" strokeWidth={2} opacity={0.5} />)}
      <Glow x={800} y={1000} r={520} ry={480} c="gFlame" o={0.32 * fl} />
      <Cam v={v} d={d} cx={540} cy={680} s0={1.05} s1={1} dy={-10}>
        <g filter="url(#drop)">
          <rect x={fx} y={fy} width={fw} height={fh} fill="#5b3a22" />
        </g>
        <rect x={fx + 10} y={fy + 10} width={fw - 20} height={fh - 20} fill="none" stroke="#7a5233" strokeWidth={6} />
        <rect x={fx + 28} y={fy + 28} width={fw - 56} height={fh - 56} fill="#efe6d2" />
        <g style={{isolation: 'isolate'}}>
          <rect x={px} y={py} width={pw} height={ph} fill="url(#photoSky)" />
          <circle cx={540} cy={py + ph * 0.66} r={40} fill="#fff1c9" />
          <Glow x={540} y={py + ph * 0.66} r={150} c="gSun" o={0.9} />
          <path d={`M ${px} ${py + ph * 0.8} Q ${540} ${py + ph * 0.66} ${px + pw} ${py + ph * 0.78} L ${px + pw} ${py + ph} L ${px} ${py + ph} Z`} fill="#5c6b3e" />
          <path d={`M ${px} ${py + ph * 0.9} Q ${540} ${py + ph * 0.8} ${px + pw} ${py + ph * 0.88} L ${px + pw} ${py + ph} L ${px} ${py + ph} Z`} fill="#4a5832" />
          {fam.map((q, i) => <Sil key={i} x={q.x} y={py + ph * 0.86} h={q.h} kind={q.kind} c="#2a2320" o={easeOut(prog(t, a + i * 0.1, 0.3))}
            armL={i > 0 ? [-(q.x - fam[i - 1].x) / 2, -Math.min(q.h, fam[i - 1].h) * 0.42] : undefined}
            armR={i < 3 ? [(fam[i + 1].x - q.x) / 2, -Math.min(q.h, fam[i + 1].h) * 0.42] : undefined} />)}
          <rect x={px} y={py} width={pw} height={ph} fill="#7a7a7a" opacity={g} style={{mixBlendMode: 'saturation'}} />
          <rect x={px} y={py} width={pw} height={ph} fill="#1a1a1a" opacity={0.25 * g} />
        </g>
        <rect x={px} y={py} width={pw} height={ph} fill="url(#glass)" />
        {g > 0 && (
          <g opacity={g}>
            <path d={`M ${fx - 6} ${fy + 70} L ${fx + 70} ${fy - 6} L ${fx + 120} ${fy - 6} L ${fx - 6} ${fy + 120} Z`} fill="#121212" />
            <path d={`M ${fx + fw + 6} ${fy + 70} L ${fx + fw - 70} ${fy - 6} L ${fx + fw - 120} ${fy - 6} L ${fx + fw + 6} ${fy + 120} Z`} fill="#121212" />
            <circle cx={540} cy={fy - 6} r={16} fill="#121212" />
            <path d={`M ${fx + 120} ${fy - 6} Q 540 ${fy + 40} ${fx + fw - 120} ${fy - 6}`} fill="none" stroke="#121212" strokeWidth={14} />
          </g>
        )}
        <rect x={150} y={1020} width={780} height={34} fill="#3b2a1e" />
        <rect x={150} y={1054} width={780} height={120} fill="#2e2118" />
        <g transform="translate(300 1020)">
          <path d="M -26 0 L -20 -110 L 20 -110 L 26 0 Z" fill="#d8d2c4" />
          {[[-30, -170], [6, -196], [34, -160], [-8, -146], [22, -132]].map(([fxx, fyy], i) => (
            <g key={i}>
              <path d={`M 0 -108 Q ${fxx * 0.4} ${(fyy - 108) / 2} ${fxx} ${fyy}`} stroke="#4f6a3a" strokeWidth={4} fill="none" />
              {Array.from({length: 10}, (_, k) => <ellipse key={k} cx={fxx + Math.cos(k * 0.63) * 11} cy={fyy + Math.sin(k * 0.63) * 11} rx={9} ry={4} fill="#f4f1ea" transform={`rotate(${k * 36} ${fxx + Math.cos(k * 0.63) * 11} ${fyy + Math.sin(k * 0.63) * 11})`} />)}
              <circle cx={fxx} cy={fyy} r={7} fill="#e9e1b9" />
            </g>
          ))}
        </g>
        <g transform="translate(800 1020)">
          <rect x={-22} y={-84} width={44} height={84} rx={4} fill="#f1ead9" />
          <path d={`M 0 -86 Q ${-9 + Math.sin(t * 9) * 2} -104 0 ${-124 - fl * 6} Q ${9 + Math.sin(t * 7) * 2} -104 0 -86 Z`} fill="#ffd27a" />
          <Glow x={0} y={-104} r={120} c="gFlame" o={0.85 * fl} />
        </g>
        <g opacity={g}><Typed t={t} a={T.at(0, '奪') + 0.1} text="一家4人" x={540} y={960} size={44} color="#ffb3a8" anchor="middle" /></g>
      </Cam>
    </g>
  );
};
// C — after the killing, the man stays in the dark house; the clock on the wall runs on, the moonlight moves across the floor
const Clock: React.FC<{x: number; y: number; r: number; turns: number; t: number}> = ({x, y, r, turns, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-r - 14} y={-r - 14} width={2 * r + 28} height={2 * r + 190} rx={12} fill="#5a3a26" />
    <rect x={-r + 4} y={r + 30} width={2 * r - 8} height={130} rx={6} fill="#2a1d15" />
    <g transform={`rotate(${Math.sin(t * Math.PI) * 12} 0 ${r + 34})`}>
      <line x1={0} y1={r + 34} x2={0} y2={r + 126} stroke="#c9a35a" strokeWidth={4} />
      <circle cx={0} cy={r + 130} r={16} fill="#d9b468" />
    </g>
    <circle r={r} fill="#ece6d6" stroke="#3a281b" strokeWidth={8} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r + 8} x2={0} y2={-r + 20} stroke="#2a2620" strokeWidth={4} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#1a1714" strokeWidth={8} strokeLinecap="round" transform={`rotate(${turns * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#1a1714" strokeWidth={5} strokeLinecap="round" transform={`rotate(${turns * 360})`} />
    <circle r={6} fill="#1a1714" />
  </g>
);
const ShotStays: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const turns = 1.4 + (t - T.s(1)) * 1.6, sh = (t - T.s(1)) * 26;
  return (
    <g>
      <Cam v={v} d={d} cx={560} cy={820} s0={1.06} s1={1} dx={-20}>
        <rect width={W} height={H} fill="url(#wallNight)" />
        {Array.from({length: 22}, (_, i) => <line key={i} x1={i * 52} x2={i * 52} y1={0} y2={1020} stroke="#2f3c5c" strokeWidth={2} />)}
        <rect x={0} y={1000} width={W} height={20} fill="#2a3350" />
        <rect x={0} y={1020} width={W} height={H - 1020} fill="url(#floorWood)" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 140 - 60} y1={1020} x2={i * 190 - 320} y2={H} stroke="#262b40" strokeWidth={3} />)}
        <rect x={100} y={400} width={270} height={390} fill="#6f8cc0" />
        <Glow x={235} y={520} r={110} c="gMoon" o={0.6} />
        <circle cx={300} cy={470} r={22} fill="#f6f1e2" />
        <path d="M 100 700 Q 170 650 240 690 Q 300 650 370 700 L 370 790 L 100 790 Z" fill="#2c4a3c" opacity={0.85} />
        <rect x={100} y={400} width={270} height={390} fill="none" stroke="#141a28" strokeWidth={14} />
        <line x1={235} y1={400} x2={235} y2={790} stroke="#141a28" strokeWidth={10} />
        <line x1={100} y1={595} x2={370} y2={595} stroke="#141a28" strokeWidth={8} />
        <path d="M 60 380 Q 90 600 70 820 L 110 820 Q 120 600 104 380 Z" fill="#3e4f78" />
        <path d="M 410 380 Q 380 600 400 820 L 366 820 Q 356 600 366 380 Z" fill="#3e4f78" />
        <rect x={50} y={370} width={370} height={14} rx={6} fill="#20283c" />
        <g transform={`translate(${sh} 0)`}>
          <path d="M 100 790 L 370 790 L 790 1270 L 340 1270 Z" fill="url(#moonSpill)" />
          <path d="M 235 790 L 249 790 L 576 1270 L 556 1270 Z M 222 1030 L 570 1030 L 580 1044 L 228 1044 Z" fill="#1d2438" opacity={0.6} />
        </g>
        <Dust t={t} x={180} y={800} w={480} h={420} n={30} c="#dfe8ff" />
        <Clock x={800} y={450} r={74} turns={turns} t={t} />
        <rect x={840} y={860} width={200} height={160} fill="#2a3048" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x={852 + i * 26} y={878 + (i % 3) * 4} width={20} height={62 - (i % 3) * 4} fill={['#7a4a3a', '#4a6a7a', '#8a7a4a', '#5a4a6a', '#6a7a5a', '#8a5a4a', '#4a5a7a'][i]} opacity={0.75} />)}
        <rect x={840} y={944} width={200} height={8} fill="#1c2236" />
        <ellipse cx={590} cy={1112} rx={120} ry={16} fill="#000" opacity={0.45} />
        <Sil x={590} y={1110} h={420} kind="killer" rim="#b8ccf2" rimDx={-5} />
      </Cam>
      <Where t={t} a={T.s(1) + 0.05} lines={['12月31日　未明', '宮澤さん宅']} />
    </g>
  );
};
// D — the kitchen: the open fridge, its cold light on the floor, the man crouched in it with a cup of ice cream
const ShotFridge: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const fx = 560, fy = 420, fw = 300, fh = 520;
  return (
    <g>
      <Cam v={v} d={d} cx={600} cy={860} s0={1} s1={1.12} dx={-30}>
        <rect width={W} height={H} fill="#28324a" />
        {Array.from({length: 12}, (_, i) => <line key={'h' + i} x1={0} x2={560} y1={600 + i * 32} y2={600 + i * 32} stroke="#323e5a" strokeWidth={2} />)}
        {Array.from({length: 18}, (_, i) => <line key={'v' + i} x1={i * 32} x2={i * 32} y1={600} y2={880} stroke="#323e5a" strokeWidth={2} />)}
        <rect x={20} y={360} width={500} height={200} fill="#34405c" />
        {[0, 1, 2].map(i => <rect key={i} x={36 + i * 162} y={376} width={148} height={168} fill="none" stroke="#2a3450" strokeWidth={4} />)}
        <rect x={20} y={560} width={500} height={10} fill="#2a3450" />
        {[90, 150, 210].map((x, i) => <g key={i}><line x1={x} y1={570} x2={x} y2={610 + i * 8} stroke="#4f5c7c" strokeWidth={3} /><ellipse cx={x} cy={622 + i * 8} rx={12} ry={8} fill="#4f5c7c" /></g>)}
        <rect x={0} y={880} width={540} height={26} fill="#4a5674" />
        <rect x={0} y={906} width={540} height={200} fill="#303a56" />
        {[0, 1, 2].map(i => <rect key={i} x={16 + i * 176} y={922} width={160} height={170} fill="none" stroke="#283250" strokeWidth={4} />)}
        <path d="M 340 880 L 340 830 Q 340 806 364 806 L 392 806" fill="none" stroke="#8796b5" strokeWidth={8} strokeLinecap="round" />
        <rect x={0} y={1106} width={W} height={H - 1106} fill="#1e2538" />
        <path d={`M ${fx} ${fy + fh + 160} L ${fx + fw} ${fy + fh + 160} L ${fx - 100} ${H} L ${fx - 720} ${H} Z`} fill="url(#fridgeSpill)" opacity={0.6} />
        <rect x={fx - 14} y={fy - 20} width={fw + 28} height={fh + 200} rx={10} fill="#c4cfdc" />
        <rect x={fx} y={fy} width={fw} height={fh} fill="#f0f6fc" />
        {[0.3, 0.58].map((k, i) => <rect key={i} x={fx + 8} y={fy + fh * k} width={fw - 16} height={6} fill="#bccbdc" />)}
        <rect x={fx + 26} y={fy + 40} width={46} height={110} rx={4} fill="#f8f8f8" stroke="#9fb2c8" strokeWidth={3} />
        <rect x={fx + 26} y={fy + 40} width={46} height={30} fill="#5b8fd1" />
        <rect x={fx + 90} y={fy + 70} width={30} height={80} rx={10} fill="#6aa26a" opacity={0.85} />
        <rect x={fx + 132} y={fy + 80} width={30} height={70} rx={10} fill="#d19a4a" opacity={0.85} />
        {[0, 1, 2, 3].map(i => <ellipse key={i} cx={fx + 196 + i * 22} cy={fy + 138} rx={10} ry={13} fill="#f6ecd8" />)}
        <ellipse cx={fx + 90} cy={fy + fh * 0.58 - 18} rx={56} ry={14} fill="#e5ecf3" />
        <circle cx={fx + 80} cy={fy + fh * 0.58 - 28} r={14} fill="#e06a4a" /><circle cx={fx + 104} cy={fy + fh * 0.58 - 26} r={12} fill="#8ac06a" />
        <rect x={fx + 190} y={fy + fh * 0.58 - 60} width={80} height={56} rx={6} fill="#e9d7b5" />
        <rect x={fx + 30} y={fy + fh * 0.82} width={240} height={50} rx={8} fill="#dfe8f1" />
        <rect x={fx - 6} y={fy + fh + 30} width={fw + 12} height={150} rx={6} fill="#dce5ef" />
        <rect x={fx - 30} y={fy + fh + 64} width={fw + 60} height={120} rx={6} fill="#eef4fa" />
        <rect x={fx + 110} y={fy + fh + 76} width={80} height={10} rx={5} fill="#a9b8c9" />
        {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(${fx + 20 + i * 64} ${fy + fh + 66})`}><path d="M -18 -18 L 18 -18 L 14 10 L -14 10 Z" fill="#f4f1ea" /><rect x={-20} y={-24} width={40} height={8} rx={2} fill={i % 2 ? '#7a4a2a' : '#9a2b30'} /></g>)}
        <path d={`M ${fx + fw + 14} ${fy - 20} L ${fx + fw + 170} ${fy + 30} L ${fx + fw + 170} ${fy + fh - 10} L ${fx + fw + 14} ${fy + fh + 10} Z`} fill="#d3dde8" />
        {[0.25, 0.55, 0.85].map((k, i) => <g key={i}><path d={`M ${fx + fw + 24} ${fy + fh * k} L ${fx + fw + 160} ${fy + fh * k + 20}`} stroke="#a9b8c9" strokeWidth={8} /><rect x={fx + fw + 40 + i * 30} y={fy + fh * k - 52} width={22} height={50} rx={6} fill={['#c9d76a', '#e8e3d8', '#7fb2d9'][i]} /></g>)}
        <Glow x={fx + fw / 2} y={fy + fh / 2 + 60} r={460} ry={560} c="gCool" o={0.55} />
        <g filter="url(#blur8)" opacity={0.55}>
          {[0, 1, 2, 3, 4].map(i => { const p = ((t * 0.35 + i * 0.2) % 1); return <ellipse key={i} cx={fx + 60 + i * 50 - p * 120} cy={fy + fh + 140 + p * 120} rx={60 + p * 50} ry={16 + p * 10} fill="#ffffff" opacity={1 - p} />; })}
        </g>
        <Dust t={t} x={200} y={700} w={520} h={500} n={22} c="#eef4ff" seed={3} />
        {[[300, 1150, -6], [362, 1166, 8], [246, 1172, 80]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M -18 -22 Q -6 -10 18 -22 L 10 6 Q 0 -2 -12 8 Z" fill="#e6e3dc" />
            <path d="M -20 -28 Q 0 -20 20 -28 L 18 -22 Q 0 -14 -18 -22 Z" fill="#9a2b30" />
          </g>
        ))}
        <Crouch x={410} y={1150} s={1.6} t={t} rim="#e6f0ff" />
      </Cam>
    </g>
  );
};
// E — the years go by: the sheets of the calendar fly off one by one; then the stamp: still not caught
const ShotYears: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const a = T.s(2) + 0.05, b = T.at(2, '捕') - 0.75;
  const yearAt = (x: number) => Math.round(lerp(2000, 2026, ease(prog(x, a, b - a))));
  const year = yearAt(t);
  const flips: number[] = [];
  for (let k = 1; k <= 26; k++) { let x = a; while (x < b && yearAt(x) < 2000 + k) x += 0.01; flips.push(x); }
  const sheet = (y: number) => (
    <g>
      <rect x={250} y={420} width={580} height={620} rx={8} fill="#f1ebdd" />
      <text x={540} y={820} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={230} fill="#1c1a17">{y}</text>
      <rect x={300} y={880} width={480} height={4} fill="#d8cfbb" />
      {Array.from({length: 7}, (_, i) => <text key={i} x={330 + i * 70} y={950} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} fill={i === 0 ? RED : '#7a736a'}>{'日月火水木金土'[i]}</text>)}
    </g>
  );
  return (
    <g>
      <rect width={W} height={H} fill="url(#wallBrown)" />
      <Glow x={540} y={720} r={620} ry={560} c="gAmber" o={0.3} />
      <Cam v={v} d={d} cx={540} cy={760} s0={1} s1={1.06}>
        <circle cx={540} cy={330} r={9} fill="#8a7a66" />
        <path d="M 540 330 L 330 400 M 540 330 L 750 400" stroke="#6b5b48" strokeWidth={3} />
        <g filter="url(#drop)">
          <rect x={250} y={400} width={580} height={650} rx={10} fill="#e4dccb" />
        </g>
        {sheet(year)}
        <rect x={250} y={400} width={580} height={130} rx={10} fill={RED} />
        <rect x={250} y={500} width={580} height={30} fill={RED} />
        <text x={540} y={490} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={56} fill="#fbf4e6" letterSpacing={8}>西暦</text>
        {[340, 460, 600, 720].map(x => <rect key={x} x={x} y={380} width={20} height={56} rx={8} fill="#5a5750" />)}
        {flips.map((f, k) => {
          const p = (t - f) / 0.42;
          if (p < 0 || p > 1) return null;
          const q = easeOut(p);
          return <g key={k} opacity={(1 - p) * (1 - p)} transform={`translate(${q * (380 + rnd(k) * 160)} ${-q * 260 + p * p * 300}) rotate(${q * (40 + rnd(k + 9) * 30)} 540 420)`}>{sheet(2000 + k - 1)}</g>;
        })}
        <Stamp t={t} a={T.at(2, '捕') - 0.05} text="未解決" x={560} y={985} size={104} rot={-8} />
      </Cam>
    </g>
  );
};
// F — the map of the park: the houses cleared for it, four left; the Miyazawa house circled
const HOUSES = (() => {
  const out: {x: number; y: number; w: number; h: number; keep: boolean; mine?: boolean}[] = [];
  let k = 0;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    k++;
    const x = 330 + c * 82 + (rnd(k) - 0.5) * 18 + (r % 2) * 20, y = 470 + r * 78 + (rnd(k + 50) - 0.5) * 14;
    out.push({x, y, w: 46 + rnd(k + 9) * 14, h: 34 + rnd(k + 19) * 10, keep: false});
  }
  out[24].keep = out[24].mine = true;   // the Miyazawa house
  out[25].keep = true;                  // the house of her mother, next door
  out[9].keep = true;
  out[40].keep = true;
  return out;
})();
// the map is drawn at 1080 wide and shown smaller, so that it sits under the labels and above the words
const MS = 0.86, MY = 830;
const mapX = (x: number) => 540 + (x - 540) * MS, mapY = (y: number) => MY + (y - 760) * MS;
const ShotMap: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const zone = prog(t, T.at(3, '立ち退き') - 0.1, 0.9);
  const goA = T.at(3, '立ち退き') + 0.5, goB = T.at(3, 'まだ') - 0.1;
  const four = prog(t, T.at(3, '4軒') - 0.15, 0.4);
  const mine = HOUSES[24];
  const ring = prog(t, T.s(3) + 0.15, 0.7);
  return (
    <g>
      <rect width={W} height={H} fill="#5a4330" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M 0 ${i * 66 + rnd(i) * 30} Q 540 ${i * 66 + 30 + rnd(i + 5) * 40} ${W} ${i * 66 + rnd(i + 9) * 30}`} fill="none" stroke="#4d3929" strokeWidth={3 + rnd(i + 3) * 4} />)}
      <Glow x={560} y={760} r={640} ry={620} c="gAmber" o={0.22} />
      <Cam v={v} d={d} cx={mapX(mine.x + 20)} cy={mapY(mine.y)} s0={1} s1={1.12}>
        <g transform={`translate(540 ${MY}) scale(${MS}) translate(-540 -760)`}>
          <defs><clipPath id="paperClip"><rect x={90} y={300} width={900} height={900} /></clipPath></defs>
          <g transform="rotate(-2 540 760)" filter="url(#drop)">
            <rect x={90} y={300} width={900} height={900} fill={PAPER} />
          </g>
          <g transform="rotate(-2 540 760)">
            <g clipPath="url(#paperClip)">
              {Array.from({length: 10}, (_, i) => <line key={'g' + i} x1={90} x2={990} y1={300 + i * 100} y2={300 + i * 100} stroke="#ddd1b4" strokeWidth={1.5} />)}
              <line x1={540} x2={540} y1={300} y2={1200} stroke="#d4c6a6" strokeWidth={3} />
              <line x1={90} x2={990} y1={750} y2={750} stroke="#d4c6a6" strokeWidth={3} />
              <rect x={90} y={300} width={900} height={96} fill="#a7bc8f" />
              {Array.from({length: 26}, (_, i) => <circle key={'p' + i} cx={250 + (i % 13) * 58 + (rnd(i + 600) - 0.5) * 20} cy={322 + Math.floor(i / 13) * 44 + (rnd(i + 700) - 0.5) * 12} r={15 + rnd(i + 800) * 8} fill="#85a071" />)}
              <path d="M 200 280 C 170 450 250 560 190 700 C 140 820 230 960 180 1220" fill="none" stroke="#86a6bc" strokeWidth={34} />
              <path d="M 90 1110 L 990 1080" stroke="#c2b493" strokeWidth={22} />
            </g>
            <text x={128} y={560} fontFamily={MONO} fontWeight={700} fontSize={30} fill="#4b6a80" writingMode="vertical-rl">仙川</text>
            <Typed t={t} a={T.s(3) + 0.1} text="都立祖師谷公園" x={600} y={362} size={34} color="#2f3a26" edge={PAPER} anchor="middle" />
            <path d={`M 290 420 L 900 400 L 920 1010 L 300 1030 Z`} fill="#c8372d" opacity={0.07 * zone} />
            <path d={`M 290 420 L 900 400 L 920 1010 L 300 1030 Z`} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="22 14" opacity={zone} />
            {HOUSES.map((q, i) => {
              const at = lerp(goA, goB, rnd(i + 300));
              const gone = q.keep ? 0 : prog(t, at, 0.35);
              const lit = q.keep ? four : 0;
              return (
                <g key={i}>
                  <rect x={q.x} y={q.y} width={q.w} height={q.h} fill={lit > 0 ? `rgb(${lerp(110, 236, lit)},${lerp(98, 170, lit)},${lerp(80, 70, lit)})` : '#6e6250'} opacity={1 - gone * 0.85} />
                  {gone > 0 && <rect x={q.x} y={q.y} width={q.w} height={q.h} fill="none" stroke="#8d7f66" strokeWidth={2} strokeDasharray="6 5" opacity={gone} />}
                </g>
              );
            })}
            <circle cx={mine.x + mine.w / 2} cy={mine.y + mine.h / 2} r={58} fill="none" stroke={RED} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} strokeLinecap="round" />
            <Typed t={t} a={T.s(3) + 0.5} text="宮澤さん宅" x={mine.x + mine.w / 2} y={mine.y + 104} size={32} color={RED} edge={PAPER} anchor="middle" />
            <g opacity={zone}><Typed t={t} a={T.at(3, '立ち退き') + 0.2} text="立ち退き区域" x={850} y={1062} size={30} color={RED} edge={PAPER} anchor="middle" /></g>
            <g opacity={four}><Typed t={t} a={T.at(3, '4軒') - 0.05} text="残り4軒" x={840} y={455} size={40} color="#8a5a18" edge={PAPER} anchor="middle" /></g>
            {[[120, 330, '#c8372d'], [960, 330, '#d9a520'], [120, 1170, '#d9a520'], [960, 1170, '#c8372d']].map(([x, y, c], i) => (
              <g key={i}><ellipse cx={(x as number) + 6} cy={(y as number) + 8} rx={14} ry={6} fill="#000" opacity={0.25} /><circle cx={x as number} cy={y as number} r={15} fill={c as string} /><circle cx={(x as number) - 5} cy={(y as number) - 5} r={5} fill="#fff" opacity={0.5} /></g>
            ))}
          </g>
        </g>
        <g transform="translate(1000 930) rotate(-82)">
          <rect x={-150} y={-10} width={260} height={20} fill="#e8b84a" />
          <rect x={110} y={-10} width={26} height={20} fill="#d9c6a0" />
          <path d="M 136 -10 L 170 0 L 136 10 Z" fill="#e9d2a8" /><path d="M 158 -4 L 170 0 L 158 4 Z" fill="#333" />
          <rect x={-170} y={-10} width={22} height={20} rx={4} fill="#e59aa0" />
        </g>
      </Cam>
      <Where t={t} a={T.s(3) + 0.05} lines={['事件当時の周辺', '公園の拡張予定地']} />
    </g>
  );
};
// G1 — the evening of 30 December: the family walking home at sunset, seen from behind, hand in hand
const VX = 540, VY = 880;
const persp = (k: number) => 1 / (1 + k * 3);   // 1 near, smaller far
const ShotShopping: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const walk = (t - T.s(4)) * 6.2;
  const away = clamp(v / 4);
  const fam: {dx: number; h: number; kind: Kind; ph: number; bag: number}[] = [
    {dx: -160, h: 330, kind: 'man', ph: 0, bag: -1}, {dx: -62, h: 226, kind: 'girl', ph: 2.1, bag: 0},
    {dx: 22, h: 206, kind: 'boy', ph: 0.6, bag: 0}, {dx: 120, h: 305, kind: 'woman', ph: 1.2, bag: 1},
  ];
  const k = lerp(1, 0.86, away), fy = lerp(1250, 1185, away);
  const poles = [0, 1, 2, 3, 4];
  return (
    <g>
      <Cam v={v} d={d} cx={540} cy={820} s0={1} s1={1.05}>
        <rect width={W} height={H} fill="url(#sDusk)" />
        <Glow x={VX} y={VY - 20} r={520} ry={380} c="gSun" o={0.9} />
        <circle cx={VX} cy={VY - 46} r={62} fill="#fff0c4" />
        <g filter="url(#blur8)">
          {[[200, 420, 260, 22, '#f0a487'], [820, 360, 300, 20, '#e88f80'], [520, 560, 340, 18, '#f7b98a'], [120, 640, 220, 14, '#f9c48e'], [900, 620, 200, 14, '#f5b088']].map(([x, y, rx, ry, c], i) => (
            <ellipse key={i} cx={((x as number) + t * (8 + i * 3)) % 1300 - 100} cy={y as number} rx={rx as number} ry={ry as number} fill={c as string} opacity={0.75} />
          ))}
        </g>
        <rect x={0} y={VY} width={W} height={H - VY} fill="url(#duskGround)" />
        {[0, 1, 2].map(i => { const bx = (300 + i * 70 + t * 40) % 1300 - 100, by = 330 + i * 34 + Math.sin(t * 2 + i) * 6, w = 14 - i * 2, fl = Math.sin(t * 9 + i) * 4; return <path key={i} d={`M ${bx - w} ${by - fl} Q ${bx - w / 2} ${by - 4} ${bx} ${by} Q ${bx + w / 2} ${by - 4} ${bx + w} ${by - fl}`} fill="none" stroke="#3a2840" strokeWidth={3} />; })}
        {[-1, 1].map(side => (
          <g key={side}>
            {[0.95, 0.7, 0.5, 0.34, 0.22, 0.12].map((kk, i) => {
              const s = persp(kk), x0 = VX + side * (110 + 520 * s), wd = 300 * s, hgt = 360 * s, base = VY + 420 * s;
              const xa = side < 0 ? x0 - wd : x0, xb = side < 0 ? x0 : x0 + wd;
              const roof = i % 2 ? `M ${xa - 10 * s} ${base - hgt} L ${(xa + xb) / 2} ${base - hgt - 90 * s} L ${xb + 10 * s} ${base - hgt} Z` : `M ${xa - 8 * s} ${base - hgt} L ${xa + 30 * s} ${base - hgt - 60 * s} L ${xb - 30 * s} ${base - hgt - 60 * s} L ${xb + 8 * s} ${base - hgt} Z`;
              return (
                <g key={i}>
                  <rect x={xa} y={base - hgt} width={wd} height={hgt} fill={i % 2 ? '#3c2a44' : '#46304c'} />
                  <path d={roof} fill="#2c1f36" />
                  {[0.2, 0.6].map((wx, j) => (rnd(i * 7 + j + (side + 1) * 13) > 0.35 ? <rect key={j} x={xa + wd * wx} y={base - hgt * 0.72} width={wd * 0.22} height={hgt * 0.18} fill="#ffcf86" opacity={0.85} /> : null))}
                  {rnd(i + side * 5) > 0.4 && <rect x={xa + wd * 0.3} y={base - hgt * 0.34} width={wd * 0.26} height={hgt * 0.16} fill="#ffcf86" opacity={0.7} />}
                </g>
              );
            })}
          </g>
        ))}
        <path d={`M ${VX - 40} ${VY} L ${VX + 40} ${VY} L ${W + 260} ${H} L ${-260} ${H} Z`} fill="url(#duskRoad)" />
        <path d={`M ${VX} ${VY} L ${VX - 3} ${VY} L ${VX - 60} ${H} L ${VX + 60} ${H} L ${VX + 3} ${VY} Z`} fill="#f4d4a8" opacity={0.18} />
        {[-1, 1].map(side => {
          const pts = poles.map(i => { const kk = [1.1, 0.62, 0.38, 0.22, 0.11][i], s = persp(kk) * 1.25; return {x: VX + side * (150 + 560 * s), y: VY + 470 * s, h: 640 * s, s}; });
          return (
            <g key={'p' + side}>
              {pts.slice(0, -1).map((p, i) => <Wires key={i} a={[p.x, p.y - p.h + 22 * p.s]} b={[pts[i + 1].x, pts[i + 1].y - pts[i + 1].h + 22 * pts[i + 1].s]} n={3} gap={10 * p.s} sag={22 * p.s} c="#2a1c30" w={2} />)}
              {pts.map((p, i) => <Pole key={i} x={p.x} y={p.y} h={p.h} s={p.s} c="#2a1c30" />)}
            </g>
          );
        })}
        {fam.map((q, i) => (
          <path key={'s' + i} d={`M ${VX + q.dx * k - 16} ${fy} L ${VX + q.dx * k + 16} ${fy} L ${VX + q.dx * k * 1.5 + 40} ${fy + q.h * 1.4} L ${VX + q.dx * k * 1.5 - 40} ${fy + q.h * 1.4} Z`} fill="#2a1a28" opacity={0.35} filter="url(#blur3)" />
        ))}
        {fam.map((q, i) => {
          const L = i > 0 ? fam[i - 1] : undefined, R = i < 3 ? fam[i + 1] : undefined;
          const meet = (o: typeof q) => -Math.min(q.h, o.h) * 0.42 * k;
          return <Sil key={i} x={VX + q.dx * k} y={fy} h={q.h * k} kind={q.kind} walk={walk + q.ph} bag={q.bag} c="#1c1220" glow="#ffcf8a" glowO={0.55}
            armL={L ? [-(q.dx - L.dx) * k / 2, meet(L)] : undefined} armR={R ? [(R.dx - q.dx) * k / 2, meet(R)] : undefined} />;
        })}
      </Cam>
      <Where t={t} a={T.s(4) + 0.05} lines={['12月30日　夕方']} />
    </g>
  );
};
// G2 — at home: the four of them on the sofa, seen from behind, the television lighting the room
const ShotTV: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const fl = 0.82 + 0.18 * Math.sin(t * 9) * Math.sin(t * 3.3);
  const hue = Math.floor(t * 1.3) % 3;
  const scr = ['#8ec0ef', '#efcf8e', '#a9dcb3'][hue];
  return (
    <g>
      <Cam v={v} d={d} cx={540} cy={760} s0={1} s1={1.08}>
        <rect width={W} height={H} fill="url(#wallWarm)" />
        {Array.from({length: 18}, (_, i) => <line key={i} x1={i * 64 + 20} x2={i * 64 + 20} y1={0} y2={1000} stroke="#6e523e" strokeWidth={2} opacity={0.5} />)}
        <rect x={0} y={980} width={W} height={20} fill="#4a3426" />
        <rect x={0} y={1000} width={W} height={H - 1000} fill="#5a3e2c" />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={0} x2={W} y1={1030 + i * 50} y2={1030 + i * 50} stroke="#4c3424" strokeWidth={3} />)}
        <rect x={780} y={320} width={230} height={330} fill="#25355e" />
        <circle cx={930} cy={390} r={16} fill="#f6f1e2" opacity={0.9} />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={810 + i * 36} cy={560 + (i % 2) * 20} r={3} fill="#ffd58a" />)}
        <rect x={780} y={320} width={230} height={330} fill="none" stroke="#3a2a20" strokeWidth={12} />
        <line x1={895} y1={320} x2={895} y2={650} stroke="#3a2a20" strokeWidth={8} />
        <path d="M 750 300 Q 780 480 752 680 L 712 680 Q 724 480 712 300 Z" fill="#9a5a40" />
        <path d="M 1040 300 Q 1010 480 1038 680 L 1080 680 L 1080 300 Z" fill="#9a5a40" />
        <rect x={700} y={290} width={380} height={14} rx={6} fill="#3a2a20" />
        <rect x={60} y={420} width={170} height={130} fill="#efe4cc" />
        <rect x={60} y={420} width={170} height={130} fill="none" stroke="#5a3a26" strokeWidth={10} />
        <path d="M 74 540 L 120 480 L 150 515 L 175 490 L 216 540 Z" fill="#8aa06a" />
        <circle cx={190} cy={455} r={12} fill="#f0b46a" />
        <Glow x={160} y={700} r={260} c="gAmber" o={0.75} />
        <path d="M 120 650 L 200 650 L 222 730 L 98 730 Z" fill="#f2d39a" />
        <rect x={156} y={730} width={8} height={270} fill="#3a2a20" />
        <ellipse cx={160} cy={1000} rx={50} ry={10} fill="#3a2a20" />
        <rect x={330} y={760} width={420} height={140} rx={8} fill="#3d2a1e" />
        <rect x={350} y={780} width={180} height={100} rx={4} fill="#4a3324" /><rect x={550} y={780} width={180} height={100} rx={4} fill="#4a3324" />
        <rect x={360} y={500} width={360} height={270} rx={16} fill="#2d2a28" />
        <rect x={384} y={522} width={312} height={222} rx={10} fill={scr} opacity={fl} />
        <rect x={384} y={522} width={312} height={222} rx={10} fill="#fff" opacity={0.16 * fl} />
        <rect x={404} y={690} width={140} height={14} rx={4} fill="#fff" opacity={0.6 * fl} />
        <Glow x={540} y={640} r={520} ry={420} c="gTV" o={0.5 * fl} />
        <g transform="translate(830 900)">
          <path d="M -40 0 L 40 0 L 30 90 L -30 90 Z" fill="#b8643e" />
          {[[-50, -60, -30], [0, -110, 0], [50, -70, 30], [-20, -40, -50], [30, -30, 50]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={22} ry={60} fill="#4f7a42" transform={`rotate(${r} ${x} ${y + 50})`} />)}
        </g>
        <rect x={110} y={980} width={860} height={200} rx={40} fill="#8a4a36" />
        <Sil x={320} y={1250} h={420} kind="man" c="#1f1410" rim="#a9d0ff" rimDx={0} />
        <Sil x={492} y={1250} h={392} kind="woman" c="#1f1410" rim="#a9d0ff" rimDx={0} />
        <Sil x={640} y={1215} h={292} kind="girl" c="#1f1410" rim="#a9d0ff" rimDx={0} />
        <Sil x={772} y={1215} h={272} kind="boy" c="#1f1410" rim="#a9d0ff" rimDx={0} />
        <rect x={90} y={1060} width={900} height={200} rx={36} fill="#7a3e2c" />
        <rect x={90} y={1060} width={900} height={44} rx={22} fill="#93503a" />
        {[300, 540, 780].map(x => <line key={x} x1={x} x2={x} y1={1104} y2={1250} stroke="#6a3426" strokeWidth={4} />)}
      </Cam>
    </g>
  );
};

// H — 11 pm: the man climbs the tree by the side of the house towards the small window of the bathroom
const ShotWindow: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const up = ease(prog(t, T.s(5) + 0.2, T.at(5, '入り込') - T.s(5) - 0.2));
  const ring = prog(t, T.at(5, '窓') - 0.1, 0.5);
  const open = prog(t, T.at(5, '入り込') - 0.1, 0.5);
  const wx = 640, wy = 440;
  return (
    <g>
      <Cam v={v} d={d} cx={640} cy={640} s0={1} s1={1.1} dy={-20}>
        <rect width={W} height={H} fill="url(#sNight)" />
        <Stars t={t} n={40} y1={500} />
        <Glow x={180} y={330} r={200} c="gMoon" o={0.7} />
        <circle cx={180} cy={330} r={36} fill="#f6f1e2" />
        <rect x={500} y={300} width={580} height={900} fill="#77819a" />
        {Array.from({length: 44}, (_, i) => <line key={i} x1={500} x2={1080} y1={312 + i * 20} y2={312 + i * 20} stroke="#6c7690" strokeWidth={2} />)}
        <path d="M 470 300 L 1080 300 L 1080 250 L 520 250 Z" fill="#404a60" />
        <rect x={500} y={300} width={580} height={22} fill="#2e3546" opacity={0.6} />
        <rect x={wx} y={wy} width={150} height={110} fill="#4a5672" />
        <rect x={wx} y={wy} width={150} height={110} fill="#c8d3e6" opacity={0.35} />
        {open > 0 && <rect x={wx + 75 * (1 - open)} y={wy} width={75 * open} height={110} fill="#141a28" />}
        <rect x={wx} y={wy} width={150} height={110} fill="none" stroke="#3a3f4c" strokeWidth={8} />
        <line x1={wx + 75} y1={wy} x2={wx + 75} y2={wy + 110} stroke="#3a3f4c" strokeWidth={5} />
        <rect x={wx - 8} y={wy + 110} width={166} height={8} fill="#4a5163" />
        <circle cx={wx + 75} cy={wy + 55} r={110} fill="none" stroke={RED} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} strokeLinecap="round" />
        <path d="M 230 1200 Q 250 900 240 640 Q 236 520 260 420" fill="none" stroke="#1c2416" strokeWidth={46} strokeLinecap="round" />
        <path d="M 246 860 Q 400 790 600 770" fill="none" stroke="#1c2416" strokeWidth={22} strokeLinecap="round" />
        <path d="M 250 560 Q 160 480 90 470" fill="none" stroke="#1c2416" strokeWidth={16} strokeLinecap="round" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={120 + rnd(i + 40) * 330} cy={300 + rnd(i + 60) * 330} r={60 + rnd(i + 80) * 50} fill={i % 3 ? '#21372b' : '#2f4d3a'} opacity={0.95} />)}
        <Sil x={lerp(359, 580, up)} y={lerp(817, 772, up)} h={300} kind="killer" armL={[-50, -210]} armR={[72, -262]} rim="#c7dbff" rimDx={4} />
        <rect x={0} y={1200} width={W} height={H - 1200} fill="#262d3e" />
        <Mist t={t} y={1190} o={0.35} seed={4} />
      </Cam>
      <Where t={t} a={T.s(5) + 0.05} lines={['12月30日　午後11時すぎ', '浴室の小さな窓']} />
    </g>
  );
};
// I1 — the four of them, one candle each, lit as each is named
const CANDLES: {x: number; h: number; who: string; at: string}[] = [
  {x: 225, h: 300, who: '父　44歳', at: '44歳'}, {x: 435, h: 270, who: '母　41歳', at: '41歳'},
  {x: 645, h: 210, who: '長女　8歳', at: '8歳'}, {x: 855, h: 190, who: '長男　6歳', at: '6歳'},
];
const ShotCandles: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => (
  <g>
    <rect width={W} height={H} fill="url(#wallBrown)" />
    <Cam v={v} d={d} cx={540} cy={900} s0={1.06} s1={1}>
      <rect x={60} y={1040} width={960} height={40} fill="#3b2a1e" />
      <rect x={60} y={1080} width={960} height={140} fill="#2a1d14" />
      {CANDLES.map((c, i) => {
        const a = T.at(6, c.at) - 0.1, on = prog(t, a, 0.35);
        const fl = 0.88 + 0.12 * Math.sin(t * 11 + i * 2) * Math.sin(t * 4.7 + i);
        const top = 1040 - c.h;
        return (
          <g key={i}>
            <Glow x={c.x} y={top - 40} r={260} ry={320} c="gFlame" o={0.55 * on * fl} />
            <rect x={c.x - 34} y={top} width={68} height={c.h} rx={6} fill="#efe6d2" />
            <path d={`M ${c.x - 34} ${top + 10} Q ${c.x - 30} ${top + 40} ${c.x - 24} ${top + 26} Q ${c.x - 20} ${top + 6} ${c.x - 34} ${top + 4} Z`} fill="#e2d6bc" />
            <line x1={c.x} y1={top} x2={c.x} y2={top - 14} stroke="#3a2a20" strokeWidth={3} />
            {on > 0 && (
              <g opacity={on}>
                <path d={`M ${c.x} ${top - 12} Q ${c.x - 13 + Math.sin(t * 9 + i) * 2} ${top - 38} ${c.x} ${top - 62 - fl * 10} Q ${c.x + 13 + Math.sin(t * 7 + i) * 2} ${top - 38} ${c.x} ${top - 12} Z`} fill="#ffd27a" />
                <path d={`M ${c.x} ${top - 14} Q ${c.x - 5} ${top - 28} ${c.x} ${top - 40} Q ${c.x + 5} ${top - 28} ${c.x} ${top - 14} Z`} fill="#fff6d8" />
              </g>
            )}
            <Typed t={t} a={a} text={c.who} x={c.x} y={1150} size={34} color="#f1e6d0" anchor="middle" cps={16} />
          </g>
        );
      })}
    </Cam>
  </g>
);
// I2 — 「4人とも、命を奪われました」: the house in the night again; the light of the window goes out
const ShotLightsOut: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const out = prog(t, T.at(6, '奪') - 0.05, 0.6);
  return (
    <g>
      <Cam v={v} d={d} cx={540} cy={760} s0={1.04} s1={1.12}>
        <rect width={W} height={H} fill="url(#sNight)" />
        <Stars t={t} />
        <Glow x={820} y={560} r={260} c="gMoon" o={0.7} />
        <circle cx={820} cy={560} r={46} fill="#f6f1e2" />
        <Trees y={985} seed={7} n={14} r0={56} c1="#3a4e66" c2="#4b6080" />
        <Trees y={1005} seed={2} n={15} r0={80} />
        <rect x={0} y={1000} width={W} height={H - 1000} fill="#2b3346" />
        <Wires a={[-20, 640]} b={[1100, 600]} n={3} gap={14} sag={60} />
        <Pole x={150} y={1085} h={560} s={1.05} />
        <House t={t} on={1 - out} porch={1 - out} />
        <BlockWall x0={250} x1={830} y={1085} gap={[560, 640]} />
        <rect x={0} y={1080} width={W} height={26} fill="#4c5466" />
        <rect x={0} y={1104} width={W} height={H - 1104} fill="url(#road)" />
        <Mist t={t} y={1080} o={0.45} />
        <rect width={W} height={H} fill="#05070d" opacity={0.25 * out} />
      </Cam>
    </g>
  );
};
// J — his hand, hurt, crushing the cup of ice cream in the light of the fridge
const ShotHand: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const p = ease(prog(t, T.at(7, '握り') - 0.15, 0.7));
  const pinch = 46 * p, tw = 190 - 50 * p;
  const cup = `M ${540 - tw / 2} 620 L ${540 + tw / 2} 620 Q ${540 + 72 - pinch} 720 ${540 + 66} 840 L ${540 - 66} 840 Q ${540 - 72 + pinch} 720 ${540 - tw / 2} 620 Z`;
  const hand = (c: string) => (
    <g>
      <path d="M 700 1300 Q 690 1060 650 930 L 760 880 Q 840 1040 900 1300 Z" fill={c} />
      <path d={`M 600 700 Q ${650 - pinch * 0.3} 640 700 680 Q 740 760 720 880 Q 690 940 620 930 Q 580 860 600 700 Z`} fill={c} />
      {[0, 1, 2, 3].map(i => {
        const y = 680 + i * 52, x0 = 690, x1 = 450 + pinch * 0.9 + i * 10 + (i === 3 ? 30 : 0);
        return <path key={i} d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y - 18 + pinch * 0.2} ${x1} ${y + 10}`} stroke={c} strokeWidth={44 - i * 3} strokeLinecap="round" fill="none" />;
      })}
    </g>
  );
  return (
    <g>
      <Cam v={v} d={d} cx={560} cy={760} s0={1} s1={1.1}>
        <rect width={W} height={H} fill="#1e2538" />
        <Glow x={980} y={520} r={700} ry={760} c="gCool" o={0.65} />
        <rect x={860} y={180} width={260} height={900} fill="#e8f0f8" opacity={0.25} filter="url(#blur20)" />
        <Dust t={t} x={300} y={400} w={600} h={700} n={20} c="#eef4ff" seed={5} />
        <g transform="translate(540 620) rotate(-6) translate(-540 -620)">
          <path d={cup} fill="#f2f0ea" />
          {p > 0.05 && [0, 1, 2, 3].map(i => <path key={i} d={`M ${540 - 60 + i * 38} ${650 + (i % 2) * 30} l ${-14 + i * 8} ${80 + (i % 2) * 40}`} stroke="#c9c3b6" strokeWidth={3} opacity={p} fill="none" />)}
          <path d={`M ${540 - tw / 2 - 8} 612 Q 540 ${596 + pinch * 0.3} ${540 + tw / 2 + 8} 612 L ${540 + tw / 2 + 4} 632 L ${540 - tw / 2 - 4} 632 Z`} fill="#9a2b30" />
          <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill="#9a2b30" opacity={0.75}>ICE</text>
        </g>
        <g transform="translate(-5 0)" filter="url(#blur3)">{hand('#d6e6ff')}</g>
        {hand(SIL)}
      </Cam>
      <Where t={t} a={T.s(7) + 0.05} lines={['台所', '握りつぶされたカップ']} />
    </g>
  );
};
// K — the next morning: her mother, from the house next door, comes to the door
const ShotMorning: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const go = clamp(v / 3.2);
  return (
    <g>
      <Cam v={v} d={d} cx={560} cy={860} s0={1} s1={1.06}>
        <rect width={W} height={H} fill="#a9c6e6" />
        <rect width={W} height={1000} fill="url(#sMorning)" />
        <Glow x={120} y={620} r={420} c="gSun" o={0.55} />
        <Trees y={985} seed={7} n={14} r0={56} c1="#6d8a7a" c2="#86a28c" />
        <Trees y={1005} seed={2} n={15} r0={80} c1="#4c6a52" c2="#62845f" />
        <rect x={0} y={1000} width={W} height={H - 1000} fill="#9aa0a8" />
        <Wires a={[-20, 640]} b={[1100, 600]} n={3} gap={14} sag={60} c="#3a4050" />
        <House t={t} x={-300} on={0} porch={0} />
        <House t={t} x={330} on={0} porch={0} />
        <rect width={W} height={1100} fill="#fff4e0" opacity={0.18} style={{mixBlendMode: 'soft-light'}} />
        <BlockWall x0={-40} x1={860} y={1085} gap={[612, 702]} />
        <rect x={0} y={1080} width={W} height={26} fill="#b3b7bf" />
        <rect x={0} y={1104} width={W} height={H - 1104} fill="#8a909a" />
        <Sil x={lerp(330, 650, go)} y={1170} h={300} kind="woman" walk={(t - T.s(8)) * 5.5} c="#2b2f3a" />
        {[0, 1].map(i => { const bx = (200 + i * 120 + t * 50) % 1300 - 100, by = 420 + i * 40 + Math.sin(t * 2 + i) * 6, fl = Math.sin(t * 9 + i) * 4; return <path key={i} d={`M ${bx - 12} ${by - fl} Q ${bx - 6} ${by - 4} ${bx} ${by} Q ${bx + 6} ${by - 4} ${bx + 12} ${by - fl}`} fill="none" stroke="#3a4050" strokeWidth={3} />; })}
      </Cam>
      <Where t={t} a={T.s(8) + 0.05} lines={['12月31日　朝', '隣に住む妻の母親']} />
    </g>
  );
};
// L1 — what he left: the sweatshirt (light grey body, light purple raglan sleeves), laid out as evidence
const ShotShirt: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => (
  <g>
    <rect width={W} height={H} fill="#4a505c" />
    {Array.from({length: 20}, (_, i) => <line key={i} x1={0} x2={W} y1={i * 100 + 40} y2={i * 100 + 40} stroke="#454b57" strokeWidth={2} />)}
    <Glow x={540} y={760} r={620} ry={560} c="gCool" o={0.3} />
    <Cam v={v} d={d} cx={540} cy={780} s0={1.08} s1={1}>
      <g filter="url(#drop)">
        <path d="M 400 480 Q 540 520 680 480 L 820 560 L 930 840 L 840 880 L 760 700 L 760 1080 L 320 1080 L 320 700 L 240 880 L 150 840 L 260 560 Z" fill="#c9ccd2" />
      </g>
      <path d="M 400 480 L 260 560 L 150 840 L 240 880 L 320 700 L 330 620 Z" fill="#b9a7cf" />
      <path d="M 680 480 L 820 560 L 930 840 L 840 880 L 760 700 L 750 620 Z" fill="#b9a7cf" />
      <path d="M 400 480 Q 540 520 680 480 Q 650 560 540 566 Q 430 560 400 480 Z" fill="#9fa3ab" />
      <path d="M 420 490 Q 540 530 660 490" fill="none" stroke="#b5b9c1" strokeWidth={10} />
      <rect x={320} y={1040} width={440} height={40} fill="#b4b8c0" />
      <path d="M 150 840 L 240 880 L 228 906 L 140 864 Z M 930 840 L 840 880 L 852 906 L 940 864 Z" fill="#a693bd" />
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M ${380 + i * 80} ${640 + (i % 2) * 120} q 30 40 10 120`} stroke="#b9bcc3" strokeWidth={4} fill="none" />)}
      <g transform="translate(800 1110) rotate(8)">
        <path d="M -30 -10 L 150 -10 L 170 30 L 150 70 L -30 70 Z" fill="#e5cf9a" />
        <circle cx={-12} cy={30} r={8} fill="#4a505c" />
        <path d="M -12 30 Q -60 -10 -110 -60" stroke="#d8d2c4" strokeWidth={3} fill="none" />
        <text x={70} y={22} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={24} fill="#7a2b20">遺留品</text>
        <text x={70} y={54} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={22} fill="#3a3020">Lサイズ</text>
      </g>
    </Cam>
    <Where t={t} a={T.s(9) + 0.05} lines={['犯人が残したトレーナー']} />
  </g>
);
// L2 — 130 sold in the whole country; 12 of the buyers found
const shirtIcon = (x: number, y: number, s: number, c: string, sl: string) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 -14 Q 0 -11 10 -14 L 20 -8 L 26 6 L 19 9 L 15 0 L 15 16 L -15 16 L -15 0 L -19 9 L -26 6 L -20 -8 Z" fill={c} />
    <path d="M -10 -14 L -20 -8 L -26 6 L -19 9 L -15 0 L -14 -6 Z M 10 -14 L 20 -8 L 26 6 L 19 9 L 15 0 L 14 -6 Z" fill={sl} />
  </g>
);
const ShotCount: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const a = T.at(9, '全国') - 0.1, k12 = prog(t, T.at(9, '12枚') - 0.1, 0.35);
  const shown = Math.round(lerp(0, 130, easeOut(prog(t, a, 1.1))));
  const pick = new Set(Array.from({length: 130}, (_, i) => i).sort((p, q) => rnd(p + 900) - rnd(q + 900)).slice(0, 12));
  return (
    <g>
      <rect width={W} height={H} fill="#3a3f4b" />
      <Glow x={540} y={760} r={640} ry={600} c="gCool" o={0.22} />
      <Cam v={v} d={d} cx={540} cy={800} s0={1} s1={1.05}>
        <text x={540} y={450} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={84} fill="#f1f3f7">{`全国で ${shown}枚`}</text>
        {Array.from({length: 130}, (_, i) => {
          if (i >= shown) return null;
          const c = i % 13, r = Math.floor(i / 13), x = 130 + c * 68, y = 540 + r * 64;
          const hit = pick.has(i);
          return <g key={i} opacity={hit ? 1 : lerp(1, 0.28, k12)}>{shirtIcon(x, y, 1.3, hit && k12 > 0 ? '#ffd36a' : '#c9ccd2', hit && k12 > 0 ? '#ffb347' : '#b9a7cf')}</g>;
        })}
        <g opacity={k12}><Typed t={t} a={T.at(9, '12枚')} text="購入者が判明　12枚" x={540} y={1240} size={52} color="#ffd36a" anchor="middle" font={SANS} cps={18} /></g>
      </Cam>
      <Where t={t} a={a + 0.05} lines={['トレーナーの販売数']} />
    </g>
  );
};
// M1 — the footprint: a Korean shoe, 27.5 cm
const ShotFoot: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const tape = prog(t, T.s(10) + 0.3, 0.9);
  const sole = 'M 540 470 Q 640 470 650 600 Q 660 720 630 800 Q 610 860 620 960 Q 630 1060 540 1070 Q 450 1060 460 960 Q 470 860 450 800 Q 420 720 430 600 Q 440 470 540 470 Z';
  return (
    <g>
      <rect width={W} height={H} fill="#7a5a40" />
      {Array.from({length: 14}, (_, i) => <rect key={i} x={i * 80} y={0} width={78} height={H} fill={i % 2 ? '#86654a' : '#7f5e44'} />)}
      {Array.from({length: 14}, (_, i) => <line key={'j' + i} x1={i * 80 + (i % 3) * 7} x2={i * 80 + (i % 3) * 7} y1={0} y2={H} stroke="#6a4c36" strokeWidth={3} />)}
      <Glow x={540} y={760} r={600} ry={560} c="gAmber" o={0.25} />
      <Cam v={v} d={d} cx={540} cy={770} s0={1.08} s1={1}>
        <g transform="rotate(8 540 770)">
          <path d={sole} fill="#3a2c22" opacity={0.75} />
          <clipPath id="soleClip"><path d={sole} /></clipPath>
          <g clipPath="url(#soleClip)">
            {Array.from({length: 26}, (_, i) => <path key={i} d={`M 420 ${490 + i * 23} l 30 10 l 30 -10 l 30 10 l 30 -10 l 30 10 l 30 -10 l 30 10`} stroke="#7a5a40" strokeWidth={6} fill="none" />)}
          </g>
          <path d={sole} fill="none" stroke="#2a1e16" strokeWidth={6} opacity={0.6} />
        </g>
        <g opacity={tape}>
          <rect x={720} y={470} width={70} height={600 * tape} fill="#f2c73a" />
          {Array.from({length: Math.floor(28 * tape)}, (_, i) => <line key={i} x1={720} x2={i % 5 ? 738 : 752} y1={470 + i * 21.5} y2={470 + i * 21.5} stroke="#3a2c10" strokeWidth={2.5} />)}
          {tape > 0.95 && <g><line x1={690} x2={800} y1={1061} y2={1061} stroke={RED} strokeWidth={5} /><text x={810} y={1074} fontFamily={SANS} fontWeight={900} fontSize={48} fill="#fff3d0" stroke="#2a1e16" strokeWidth={8} paintOrder="stroke">27.5cm</text></g>}
        </g>
        <g transform="translate(250 1000) rotate(-6)">
          <path d="M -40 30 L 0 -40 L 40 30 Z" fill="#f2c73a" stroke="#3a2c10" strokeWidth={3} />
          <text x={0} y={22} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={30} fill="#3a2c10">1</text>
        </g>
      </Cam>
      <Where t={t} a={T.s(10) + 0.05} lines={['現場に残された足跡', '韓国製の靴　27.5cm']} />
    </g>
  );
};
// M2 — the shoe shop: every size but that one
const ShotShelf: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const x = prog(t, T.at(10, 'その') + 0.3, 0.3);
  const sizes = ['25.5', '26.0', '26.5', '27.0', '27.5', '28.0'];
  return (
    <g>
      <rect width={W} height={H} fill="#e8dfcf" />
      <rect x={0} y={1200} width={W} height={H - 1200} fill="#b9a68a" />
      <Glow x={540} y={500} r={600} c="gAmber" o={0.3} />
      <Cam v={v} d={d} cx={540} cy={800} s0={1} s1={1.07}>
        {[0, 1, 2].map(r => (
          <g key={r}>
            <rect x={70} y={560 + r * 220} width={940} height={16} fill="#8a6a4a" />
            {sizes.map((s, i) => {
              const bx = 90 + i * 152, by = 560 + r * 220 - 120, empty = s === '27.5';
              return (
                <g key={i}>
                  {empty ? <rect x={bx} y={by} width={130} height={116} fill="none" stroke="#a08a6a" strokeWidth={4} strokeDasharray="12 9" />
                    : <g><rect x={bx} y={by} width={130} height={116} fill={['#d0563f', '#3f6fb0', '#e0a43a', '#4f8a5a'][(i + r) % 4]} /><rect x={bx} y={by} width={130} height={22} fill="#000" opacity={0.15} /><rect x={bx + 30} y={by + 50} width={70} height={36} fill="#fff" opacity={0.85} /></g>}
                  <text x={bx + 65} y={by + 76} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={28} fill={empty ? '#8a7558' : '#2a2420'}>{s}</text>
                </g>
              );
            })}
          </g>
        ))}
        {x > 0 && <g opacity={x}>{[0, 1, 2].map(r => <path key={r} d={`M ${90 + 4 * 152 + 20} ${440 + r * 220 + 18} l 90 80 M ${90 + 4 * 152 + 110} ${440 + r * 220 + 18} l -90 80`} stroke={RED} strokeWidth={12} strokeLinecap="round" />)}</g>}
        <Stamp t={t} a={T.at(10, '日本') - 0.05} text="日本で販売なし" x={540} y={1105} size={70} rot={-6} />
      </Cam>
      <Where t={t} a={T.at(10, 'その') + 0.05} lines={['靴売り場', 'このサイズは日本で売られていない']} />
    </g>
  );
};
// N1 — 280,000 investigators, all told
const ShotPolice: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const a = T.s(11) - 0.05, n = Math.round(lerp(0, 280000, ease(prog(t, a, 1.4))));
  const rows = [{y: 820, h: 120, n: 12}, {y: 930, h: 150, n: 10}, {y: 1060, h: 185, n: 8}, {y: 1210, h: 230, n: 6}];
  return (
    <g>
      <rect width={W} height={H} fill="#5b6478" />
      <rect width={W} height={760} fill="url(#sNight)" opacity={0.6} />
      <Glow x={540} y={560} r={600} c="gCool" o={0.3} />
      <Cam v={v} d={d} cx={540} cy={900} s0={1} s1={1.06}>
        <text x={540} y={520} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={44} fill="#e8ecf3">捜査員　延べ</text>
        <text x={540} y={650} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={120} fill="#ffffff" stroke="#1a1f2b" strokeWidth={10} paintOrder="stroke">{`${n.toLocaleString('ja-JP')}人`}</text>
        {rows.map((r, ri) => Array.from({length: r.n}, (_, i) => {
          const k = ri * 12 + i, at = a + 0.1 + rnd(k + 500) * 1.0;
          const o = prog(t, at, 0.25);
          return o > 0 ? <Sil key={k} x={60 + (i + 0.5) * (960 / r.n) + (rnd(k) - 0.5) * 20} y={r.y} h={r.h} kind="man" c={ri === 3 ? '#151a24' : ['#3a4152', '#2b3140', '#1f2430'][ri]} o={o} /> : null;
        }))}
      </Cam>
    </g>
  );
};
// N2 — and still no name: the board of the investigation, the unknown man in the middle
const ShotBoard: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const q = prog(t, T.at(11, '名前') + 0.1, 0.4);
  const cards: {x: number; y: number; s: string; r: number}[] = [
    {x: 230, y: 520, s: 'トレーナー', r: -5}, {x: 850, y: 520, s: '靴　27.5cm', r: 4}, {x: 230, y: 1080, s: '帽子', r: 3}, {x: 850, y: 1080, s: 'ヒップバッグ', r: -4},
  ];
  return (
    <g>
      <rect width={W} height={H} fill="#9a7550" />
      {Array.from({length: 160}, (_, i) => <circle key={i} cx={rnd(i + 1000) * W} cy={rnd(i + 2000) * 1400} r={2 + rnd(i + 3000) * 3} fill="#7f5f3f" opacity={0.6} />)}
      <Cam v={v} d={d} cx={540} cy={800} s0={1.05} s1={1}>
        {cards.map((c, i) => <line key={'l' + i} x1={c.x} y1={c.y} x2={540} y2={800} stroke={RED} strokeWidth={4} />)}
        {cards.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`} filter="url(#drop)">
            <rect x={-130} y={-60} width={260} height={120} fill="#f4efe2" />
            <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={36} fill="#2a2420">{c.s}</text>
            <circle cx={0} cy={-48} r={11} fill={RED} />
          </g>
        ))}
        <g transform="translate(540 800) rotate(-2)" filter="url(#drop)">
          <rect x={-190} y={-250} width={380} height={480} fill="#f4efe2" />
          <rect x={-160} y={-220} width={320} height={330} fill="#c9ced8" />
          <Sil x={0} y={210} h={420} kind="killer" c="#2a2f3a" />
          <rect x={-160} y={110} width={320} height={10} fill="#f4efe2" />
          <rect x={-190} y={120} width={380} height={110} fill="#f4efe2" />
          <text x={0} y={190} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={50} fill="#2a2420">氏名不詳</text>
          <circle cx={0} cy={-236} r={13} fill="#d9a520" />
          <text x={0} y={-10} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={240} fill={RED} opacity={q} transform={`translate(0 ${-10}) scale(${lerp(1.4, 1, easeOut(q))}) translate(0 ${10})`}>?</text>
        </g>
      </Cam>
    </g>
  );
};
// the white jizo, small, on the far bank
const Jizo: React.FC<{x: number; y: number; s: number; glow?: number}> = ({x, y, s, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <Glow x={0} y={-40} r={110} c="gMoon" o={glow} />}
    <ellipse cx={0} cy={2} rx={34} ry={7} fill="#000" opacity={0.25} />
    <path d="M -26 0 L -24 -52 Q -24 -66 0 -66 Q 24 -66 24 -52 L 26 0 Z" fill="#f3f1ea" />
    <circle cx={0} cy={-82} r={19} fill="#f6f4ee" />
    <path d="M -10 -34 Q 0 -26 10 -34" stroke="#d6d2c8" strokeWidth={3} fill="none" />
    <path d="M -24 -52 Q 0 -40 24 -52" stroke="#e0ddd4" strokeWidth={3} fill="none" />
  </g>
);
// the little river with concrete walls; the far bank at y0, the near bank below
const River: React.FC<{t: number; night?: boolean}> = ({t, night}) => (
  <g>
    <rect x={0} y={700} width={W} height={180} fill={night ? '#2f3a2e' : '#7fa86a'} />
    {Array.from({length: 40}, (_, i) => <path key={i} d={`M ${rnd(i + 70) * W} ${720 + rnd(i + 90) * 150} l 6 -18 l 6 18`} stroke={night ? '#243022' : '#5f8a4f'} strokeWidth={3} fill="none" />)}
    <rect x={0} y={880} width={W} height={70} fill={night ? '#4a505c' : '#b9b5ab'} />
    {Array.from({length: 14}, (_, i) => <line key={i} x1={i * 80} x2={i * 80} y1={880} y2={950} stroke={night ? '#3d424c' : '#a6a298'} strokeWidth={3} />)}
    <rect x={0} y={950} width={W} height={190} fill={night ? '#26324a' : '#6f93a8'} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={((rnd(i + 30) * W + t * 60) % (W + 200)) - 100} y={970 + rnd(i + 40) * 150} width={60 + rnd(i + 50) * 80} height={4} rx={2} fill="#ffffff" opacity={night ? 0.25 : 0.45} />)}
    <rect x={0} y={1140} width={W} height={80} fill={night ? '#3a404c' : '#a9a59b'} />
    <rect x={0} y={1220} width={W} height={H - 1220} fill={night ? '#20262f' : '#8d8a82'} />
  </g>
);
// O — 100 days after: across the river, a white jizo
const ShotJizo: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const ring = prog(t, T.at(12, '白い') - 0.1, 0.6);
  return (
    <g>
      <Cam v={v} d={d} cx={720} cy={760} s0={1} s1={1.25}>
        <rect width={W} height={H} fill="#b8d6ee" />
        <rect width={W} height={720} fill="url(#sSpring)" />
        <Trees y={705} seed={11} n={13} r0={70} c1="#6f9a62" c2="#8fbb7a" />
        <River t={t} />
        <Jizo x={720} y={850} s={0.9} />
        <circle cx={720} cy={790} r={80} fill="none" stroke={RED} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} strokeLinecap="round" />
        {Array.from({length: 18}, (_, i) => { const px = ((rnd(i + 5) * W + t * (30 + rnd(i) * 30)) % (W + 100)) - 50, py = ((rnd(i + 8) * 1200 + t * (50 + rnd(i + 2) * 40)) % 1250); return <ellipse key={i} cx={px} cy={py} rx={7} ry={4} fill="#f7d9e0" opacity={0.85} transform={`rotate(${t * 90 + i * 40} ${px} ${py})`} />; })}
      </Cam>
      <Where t={t} a={T.s(12) + 0.05} lines={['事件から100日目', '仙川の対岸']} />
    </g>
  );
};
// P1 — someone kneeling before it, hands together
const ShotPray: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => (
  <g>
    <Cam v={v} d={d} cx={600} cy={820} s0={1.05} s1={1.12}>
      <rect width={W} height={H} fill="#e9d7c0" />
      <rect width={W} height={900} fill="url(#sSpring)" />
      <Glow x={700} y={600} r={500} c="gSun" o={0.4} />
      <rect x={0} y={900} width={W} height={H - 900} fill="#7fa86a" />
      {Array.from({length: 60}, (_, i) => <path key={i} d={`M ${rnd(i + 170) * W} ${920 + rnd(i + 190) * 350} l 8 -26 l 8 26`} stroke="#5f8a4f" strokeWidth={4} fill="none" />)}
      <Jizo x={720} y={1040} s={2.6} />
      <g transform="translate(400 1180)">
        <ellipse cx={0} cy={0} rx={110} ry={16} fill="#000" opacity={0.2} />
        <path d="M -105 0 Q -112 -40 -88 -60 Q -98 -120 -66 -156 Q -34 -180 0 -182 Q 34 -180 66 -156 Q 98 -120 88 -60 Q 112 -40 105 0 Z" fill="#3a3540" />
        <circle cx={0} cy={-196} r={40} fill="#3a3540" />
        <path d="M -40 -200 Q 0 -252 40 -200" fill="#3a3540" />
      </g>
      {[0, 1, 2].map(i => { const p = ((t * 0.25 + i * 0.33) % 1); return <path key={i} d={`M ${860 + Math.sin(p * 6 + i) * 10} ${1000 - p * 260} q 10 -20 0 -40`} stroke="#ffffff" strokeWidth={4} opacity={0.5 * (1 - p)} fill="none" />; })}
      <rect x={852} y={1000} width={6} height={70} fill="#7a5a3a" />
      <circle cx={855} cy={998} r={5} fill="#ff9a4a" />
    </Cam>
  </g>
);
// P2 — or the man of that night, standing beside it in the dark
const ShotHim: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => {
  const man = prog(t, T.at(13, 'あの夜') - 0.1, 0.6);
  return (
    <g>
      <Cam v={v} d={d} cx={720} cy={780} s0={1.2} s1={1.3}>
        <rect width={W} height={H} fill="url(#sNight)" />
        <Stars t={t} n={50} y1={600} />
        <Glow x={300} y={380} r={220} c="gMoon" o={0.7} />
        <circle cx={300} cy={380} r={40} fill="#f6f1e2" />
        <Trees y={705} seed={11} n={13} r0={70} c1="#1d3027" c2="#2c4a37" />
        <River t={t} night />
        <Jizo x={720} y={850} s={0.9} glow={0.6} />
        <Sil x={800} y={860} h={240} kind="killer" o={man} rim="#c7dbff" rimDx={-3} />
        <Mist t={t} y={880} o={0.4} seed={6} />
      </Cam>
    </g>
  );
};
// Q — back to the house, the window dark; the case still open
const ShotEnd: React.FC<{t: number; v: number; d: number}> = ({t, v, d}) => (
  <g>
    <Cam v={v} d={d} cx={540} cy={900} s0={1.12} s1={1.02}>
      <rect width={W} height={H} fill="url(#sNight)" />
      <Stars t={t} />
      <Glow x={820} y={560} r={260} c="gMoon" o={0.8} />
      <circle cx={820} cy={560} r={46} fill="#f6f1e2" />
      <Trees y={985} seed={7} n={14} r0={56} c1="#3a4e66" c2="#4b6080" />
      <Trees y={1005} seed={2} n={15} r0={80} />
      <rect x={0} y={1000} width={W} height={H - 1000} fill="#2b3346" />
      <Wires a={[-20, 640]} b={[1100, 600]} n={3} gap={14} sag={60} />
      <Pole x={150} y={1085} h={560} s={1.05} />
      <House t={t} on={0} porch={0} />
      <BlockWall x0={250} x1={830} y={1085} gap={[560, 640]} />
      <rect x={0} y={1080} width={W} height={26} fill="#4c5466" />
      <rect x={0} y={1104} width={W} height={H - 1104} fill="url(#road)" />
      <Mist t={t} y={1080} o={0.45} />
    </Cam>
    <rect x={0} y={0} width={W} height={520} fill="url(#topShade)" />
    <rect x={(W - 470) / 2} y={176} width={470} height={54} fill={RED} />
    <text x={W / 2} y={215} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#fff" letterSpacing={5}>日本を震撼させた事件</text>
    <text x={W / 2} y={334} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={92} fill="#fbfaf6" stroke="#05060a" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={4}>世田谷一家殺害事件</text>
    <text x={W / 2} y={410} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#dfe5ee" stroke="#05060a" strokeWidth={6} paintOrder="stroke">2000.12.30 ― 現在</text>
    <Stamp t={t} a={T.at(14, '出て') - 0.1} text="未解決" x={540} y={525} size={84} rot={-7} />
    <text x={W / 2} y={1500} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={28} fill="#dfe5ee" stroke="#05060a" strokeWidth={6} paintOrder="stroke" opacity={prog(t, T.s(14) + 0.3, 0.5)}>情報提供：成城警察署 特別捜査本部　03-3482-0110</text>
  </g>
);

// ---------- the order of the pictures ----------
type Shot = {a: number; draw: (t: number, v: number, d: number) => React.ReactNode};
const shots: Shot[] = [
  {a: 0, draw: (t, v, d) => <ShotNight t={t} v={v} d={d} />},
  {a: T.at(0, '一家') - 0.08, draw: (t, v, d) => <ShotFamily t={t} v={v} d={d} />},
  {a: T.s(1) - 0.02, draw: (t, v, d) => <ShotStays t={t} v={v} d={d} />},
  {a: T.at(1, '冷蔵庫') - 0.1, draw: (t, v, d) => <ShotFridge t={t} v={v} d={d} />},
  {a: T.s(2) - 0.02, draw: (t, v, d) => <ShotYears t={t} v={v} d={d} />},
  {a: T.s(3) - 0.1, draw: (t, v, d) => <ShotMap t={t} v={v} d={d} />},
  {a: T.s(4) - 0.1, draw: (t, v, d) => <ShotShopping t={t} v={v} d={d} />},
  {a: T.at(4, '家で') - 0.08, draw: (t, v, d) => <ShotTV t={t} v={v} d={d} />},
  {a: T.s(5) - 0.1, draw: (t, v, d) => <ShotWindow t={t} v={v} d={d} />},
  {a: T.s(6) - 0.05, draw: (t, v, d) => <ShotCandles t={t} v={v} d={d} />},
  {a: T.at(6, '4人とも') - 0.1, draw: (t, v, d) => <ShotLightsOut t={t} v={v} d={d} />},
  {a: T.s(7) - 0.05, draw: (t, v, d) => <ShotHand t={t} v={v} d={d} />},
  {a: T.s(8) - 0.1, draw: (t, v, d) => <ShotMorning t={t} v={v} d={d} />},
  {a: T.s(9) - 0.1, draw: (t, v, d) => <ShotShirt t={t} v={v} d={d} />},
  {a: T.at(9, '全国') - 0.1, draw: (t, v, d) => <ShotCount t={t} v={v} d={d} />},
  {a: T.s(10) - 0.1, draw: (t, v, d) => <ShotFoot t={t} v={v} d={d} />},
  {a: T.at(10, 'その') - 0.05, draw: (t, v, d) => <ShotShelf t={t} v={v} d={d} />},
  {a: T.s(11) - 0.1, draw: (t, v, d) => <ShotPolice t={t} v={v} d={d} />},
  {a: T.at(11, '名前') - 0.1, draw: (t, v, d) => <ShotBoard t={t} v={v} d={d} />},
  {a: T.s(12) - 0.1, draw: (t, v, d) => <ShotJizo t={t} v={v} d={d} />},
  {a: T.s(13) - 0.05, draw: (t, v, d) => <ShotPray t={t} v={v} d={d} />},
  {a: T.at(13, 'それとも') - 0.05, draw: (t, v, d) => <ShotHim t={t} v={v} d={d} />},
  {a: T.s(14) - 0.05, draw: (t, v, d) => <ShotEnd t={t} v={v} d={d} />},
];

// ---------- the words, one phrase at a time ----------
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
for (let i = phrases.length - 2; i >= 0; i--) {
  if ([...phrases[i].s].length <= 4 && phrases[i + 1].a - phrases[i].b < 0.4) { phrases[i + 1] = {a: phrases[i].a, b: phrases[i + 1].b, s: phrases[i].s + '、' + phrases[i + 1].s}; phrases.splice(i, 1); }
}
const Words: React.FC<{t: number}> = ({t}) => {
  let ph: Phrase | undefined;
  phrases.forEach(p => { if (t >= p.a - 0.05) ph = p; });   // the latest phrase begun; it stays a little after its last sound
  if (!ph || t >= ph.b + 0.3) return null;
  const n = [...ph.s].length, size = Math.min(62, 940 / n);
  return <text x={W / 2} y={1330} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={size} fill="#fbfaf6" stroke="#05060a" strokeWidth={11} paintOrder="stroke" strokeLinejoin="round" opacity={clamp((t - ph.a + 0.05) / 0.1)}>{ph.s}</text>;
};

// the hook: what the case is, from the very first frame, while the first sentence is read
const Title: React.FC<{t: number}> = ({t}) => {
  const o = 1 - prog(t, T.e(0) + 0.05, 0.35);
  if (o <= 0) return null;
  const w = 470;
  return (
    <g opacity={o}>
      <rect x={0} y={0} width={W} height={420} fill="url(#topShade)" />
      <rect x={(W - w) / 2} y={176} width={w} height={54} fill={RED} />
      <text x={W / 2} y={215} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={32} fill="#fff" letterSpacing={5}>日本を震撼させた事件</text>
      <text x={W / 2} y={334} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={92} fill="#fbfaf6" stroke="#05060a" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={4}>世田谷一家殺害事件</text>
    </g>
  );
};
const Picture: React.FC<{i: number; t: number}> = ({i, t}) => {
  const s = shots[i], next = i + 1 < shots.length ? shots[i + 1].a : T.total;
  return <>{s.draw(t, t - s.a, Math.max(1, next - s.a))}</>;
};

export const SetagayaVideo: React.FC<{end?: number}> = ({end = SETAGAYA_SECONDS}) => {
  const f = useCurrentFrame(), t = f / 30;
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const all: Promise<unknown>[] = [];
    document.fonts.forEach(ff => { all.push(ff.load().catch(() => null)); });
    Promise.all(all).then(() => document.fonts.ready).then(() => continueRender(handle));
  }, [handle]);
  let i = 0;
  shots.forEach((s, k) => { if (t >= s.a) i = k; });
  const fade = clamp((t - shots[i].a) / 0.25);
  const out = prog(t, end - 0.6, 0.6);
  return (
    <AbsoluteFill style={{backgroundColor: '#1a1f2b'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Defs f={f} />
        {fade < 1 && i > 0 && <Picture i={i - 1} t={t} />}
        <g opacity={i === 0 ? 1 : fade}><Picture i={i} t={t} /></g>
        <rect width={W} height={H} fill="url(#vig)" />
        <rect width={W} height={H} filter="url(#grain)" opacity={0.07} style={{mixBlendMode: 'overlay'}} />
        <rect x={0} y={1120} width={W} height={H - 1120} fill="url(#foot)" />
        <Title t={t} />
        <Words t={t} />
        {out > 0 && <rect width={W} height={H} fill="#000" opacity={out} />}
      </svg>
    </AbsoluteFill>
  );
};
export const SetagayaTrial: React.FC = () => <SetagayaVideo end={SETAGAYA_TRIAL_SECONDS} />;
