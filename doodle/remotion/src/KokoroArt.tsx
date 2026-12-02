// The drawing kit of the psychology channel (channel 14 of japan-news-video-factory), second form (2/12/2026).
// The owner, of the first form drawn on the kit of the drawn videos, chose to have it redrawn ("A, cải thiện cẩn thận
// vào"): adult people instead of round cartoon faces, rooms with light and shade instead of flat colour, the camera
// at many places, the ideas drawn as things inside the room. Everything is drawn in the picture's own space,
// 1080 × 608 (the 16:9 stage of the lay-out).
import React from 'react';

export const SW = 1080, SH = 608;
export const OUT = '#15171e';
export const SKIN = '#e8c2a0', SKIN2 = '#cf9f7e';
export const RED = '#d8453b';
export const HANDF = '"Zen Maru Gothic", "Noto Sans CJK JP", sans-serif';
export const PEN = '"Klee One", "Zen Maru Gothic", sans-serif';
export const SANSF = '"Noto Sans CJK JP", sans-serif';

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const prog = (t: number, a: number, d: number) => clamp((t - a) / d);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
// a pop that settles: 0 before a, a little over 1, then 1
export const pop = (t: number, a: number, d = 0.35) => { if (t < a) return 0; const x = clamp((t - a) / d); return x >= 1 ? 1 : 1 + Math.sin(x * Math.PI) * 0.12 * (1 - x) - Math.pow(1 - x, 3); };
const ln = (w: number, c = OUT) => ({stroke: c, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});
// width of a line of text: a Japanese character is one em, a Latin letter or digit about half
export const tw = (s: string, size: number) => [...s].reduce((w, ch) => w + (/[\x20-\x7e]/.test(ch) ? 0.58 : 1), 0) * size;

export const ArtDefs: React.FC = () => (
  <defs>
    <radialGradient id="aAmber"><stop offset="0" stopColor="#ffcf86" stopOpacity="0.95" /><stop offset="0.45" stopColor="#ffbf6a" stopOpacity="0.35" /><stop offset="1" stopColor="#ffbf6a" stopOpacity="0" /></radialGradient>
    <radialGradient id="aCool"><stop offset="0" stopColor="#c9e0ff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#9cc0f0" stopOpacity="0.3" /><stop offset="1" stopColor="#9cc0f0" stopOpacity="0" /></radialGradient>
    <radialGradient id="aWhite"><stop offset="0" stopColor="#fff6dc" stopOpacity="1" /><stop offset="0.5" stopColor="#fff0c8" stopOpacity="0.35" /><stop offset="1" stopColor="#fff0c8" stopOpacity="0" /></radialGradient>
    <radialGradient id="aRed"><stop offset="0" stopColor="#ff4a3a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff4a3a" stopOpacity="0" /></radialGradient>
    <radialGradient id="aMoon"><stop offset="0" stopColor="#dfe9ff" stopOpacity="0.8" /><stop offset="1" stopColor="#dfe9ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="aVig" cx="50%" cy="46%" r="72%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.6" /></radialGradient>
    <linearGradient id="aBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.8" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0.16" /></linearGradient>
    <linearGradient id="aBeamX" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0.1" /></linearGradient>
    <linearGradient id="aScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef3f9" /><stop offset="1" stopColor="#c3d2e4" /></linearGradient>
    <linearGradient id="aWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a5240" /><stop offset="1" stopColor="#3c2d23" /></linearGradient>
    <linearGradient id="aWoodTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4636" /><stop offset="1" stopColor="#7a604b" /></linearGradient>
    <linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1430" /><stop offset="1" stopColor="#243a6a" /></linearGradient>
    <linearGradient id="aDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2a65a" /><stop offset="0.6" stopColor="#f6c98a" /><stop offset="1" stopColor="#f9dfb0" /></linearGradient>
    <linearGradient id="aWallN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#222a44" /><stop offset="1" stopColor="#2f3a5a" /></linearGradient>
    <linearGradient id="aFloorN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262d45" /><stop offset="1" stopColor="#161a2a" /></linearGradient>
    <linearGradient id="aGlassB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff3ff" stopOpacity="0.55" /><stop offset="1" stopColor="#9fd0ee" stopOpacity="0.25" /></linearGradient>
    <filter id="aBlur3"><feGaussianBlur stdDeviation="3" /></filter>
    <filter id="aBlur8"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="aBlur18"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id="aShadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.45" /></filter>
  </defs>
);

// light that adds itself to what is under it
export const Glow: React.FC<{x: number; y: number; r: number; o?: number; c?: 'aAmber' | 'aCool' | 'aWhite' | 'aRed' | 'aMoon'; ry?: number}> = ({x, y, r, o = 1, c = 'aAmber', ry}) =>
  o <= 0 ? null : <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${c})`} opacity={o} style={{mixBlendMode: 'screen'}} />;
export const Vignette: React.FC<{o?: number}> = ({o = 1}) => <rect width={SW} height={SH} fill="url(#aVig)" opacity={o} />;
export const Tint: React.FC<{c: string; o: number}> = ({c, o}) => (o <= 0 ? null : <rect width={SW} height={SH} fill={c} opacity={o} style={{mixBlendMode: 'multiply'}} />);

// ---------- people ----------
export type Mood = 'calm' | 'tense' | 'worried' | 'shock' | 'smile' | 'sleep' | 'stern' | 'down' | 'soft';
export type Look = {suit: string; pants: string; hair: string; style: 'side' | 'short' | 'grey' | 'bob'; tie?: string; glasses?: boolean; shirt?: string; female?: boolean; sweater?: boolean};
export const YOU: Look = {suit: '#2f5189', pants: '#243150', hair: '#2a221d', style: 'side', tie: '#9fb3d6'};
export const SATO: Look = {suit: '#5d5445', pants: '#3a342c', hair: '#1f1b18', style: 'short', tie: '#3e5b78', glasses: true};
export const KATO: Look = {suit: '#474c55', pants: '#30333a', hair: '#b4b0a8', style: 'grey', tie: '#8a3a32'};
export const MIKI: Look = {suit: '#6a5157', pants: '#2f2a31', hair: '#3b2a22', style: 'bob', female: true, shirt: '#f1ece4'};
// the couple of the second video (嘘をつく人に…): she at home in a sweater, he back from "work" in a suit
export const HANA: Look = {suit: '#8c5d6b', pants: '#3a3340', hair: '#2e211b', style: 'bob', female: true, sweater: true};
export const KENJI: Look = {suit: '#3f4552', pants: '#2b2f38', hair: '#211c19', style: 'short', tie: '#7a3b45'};

const rad = (d: number) => (d * Math.PI) / 180;
export const handAt = (side: number, a: [number, number]) => {
  const sx = 47 * side, sy = -328;
  const ex = sx + Math.sin(rad(a[0])) * 108 * side, ey = sy + Math.cos(rad(a[0])) * 108;
  return {sx, sy, ex, ey, hx: ex + Math.sin(rad(a[1])) * 98 * side, hy: ey + Math.cos(rad(a[1])) * 98};
};

const hairPath = (style: Look['style'], back: boolean) => {
  if (back) {
    if (style === 'bob') return 'M -36 -392 C -40 -440 40 -440 36 -392 L 37 -360 C 20 -350 -20 -350 -37 -360 Z';
    if (style === 'grey') return 'M -30 -396 C -32 -430 32 -430 30 -396 C 30 -376 20 -366 0 -366 C -20 -366 -30 -376 -30 -396 Z';
    return 'M -31 -396 C -34 -438 34 -438 31 -396 C 30 -376 20 -368 0 -368 C -20 -368 -30 -376 -31 -396 Z';
  }
  if (style === 'side') return 'M -31 -394 C -36 -436 30 -446 32 -396 C 30 -404 26 -410 18 -412 C 4 -416 -14 -418 -22 -404 C -25 -400 -28 -397 -31 -394 Z';
  if (style === 'short') return 'M -31 -396 C -34 -438 34 -438 31 -396 C 28 -408 16 -414 0 -414 C -16 -414 -28 -408 -31 -396 Z';
  if (style === 'grey') return 'M -30 -392 C -33 -420 -22 -428 -12 -425 C -4 -432 22 -430 30 -416 C 33 -408 32 -398 30 -390 C 27 -402 22 -408 14 -410 C 2 -414 -18 -412 -24 -404 C -27 -400 -29 -396 -30 -392 Z';
  return 'M -37 -388 C -42 -444 42 -444 37 -388 L 37 -356 C 32 -350 27 -352 25 -360 L 25 -398 C 12 -414 -12 -414 -25 -398 L -25 -360 C -27 -352 -32 -350 -37 -356 Z';
};

const face = (mood: Mood, lx: number, ly: number, glasses?: boolean, female?: boolean) => {
  const ex = 11, ey = -394 + ly * 3, dx = lx * 3;
  const eyes = (() => {
    if (mood === 'sleep') return <path d={`M ${-ex - 5} ${ey} Q ${-ex} ${ey + 3} ${-ex + 5} ${ey} M ${ex - 5} ${ey} Q ${ex} ${ey + 3} ${ex + 5} ${ey}`} fill="none" {...ln(2.2)} />;
    if (mood === 'smile' || mood === 'soft') return <path d={`M ${-ex - 5} ${ey + 1} Q ${-ex} ${ey - 3} ${-ex + 5} ${ey + 1} M ${ex - 5} ${ey + 1} Q ${ex} ${ey - 3} ${ex + 5} ${ey + 1}`} fill="none" {...ln(2.4)} />;
    if (mood === 'down') return <path d={`M ${-ex - 5} ${ey + 2} Q ${-ex} ${ey + 5} ${-ex + 5} ${ey + 2} M ${ex - 5} ${ey + 2} Q ${ex} ${ey + 5} ${ex + 5} ${ey + 2}`} fill="none" {...ln(2.4)} />;
    const r = mood === 'shock' ? 4.2 : 3.1;
    return <g>{[-ex, ex].map(x => <g key={x}>{mood === 'shock' && <circle cx={x} cy={ey} r={5.6} fill="#f6f1ea" />}<ellipse cx={x + dx} cy={ey} rx={r * 0.85} ry={r} fill={OUT} /></g>)}</g>;
  })();
  const brow = ({calm: [-404, -405], soft: [-405, -406], smile: [-406, -407], tense: [-407, -402], stern: [-409, -400], worried: [-402, -408], shock: [-409, -411], sleep: [-403, -404], down: [-403, -404]} as Record<Mood, number[]>)[mood];
  const mouth = ({
    calm: 'M -6 -368 L 6 -368', soft: 'M -7 -369 Q 0 -365 7 -369', smile: 'M -8 -370 Q 0 -362 8 -370', tense: 'M -7 -367 Q 0 -369 7 -367',
    stern: 'M -7 -366 L 7 -367', worried: 'M -7 -365 Q 0 -370 7 -365', sleep: 'M -5 -368 Q 0 -366 5 -368', down: 'M -5 -368 L 5 -368', shock: '',
  } as Record<Mood, string>)[mood];
  return (
    <g>
      {eyes}
      <path d={`M -17 ${brow[0]} L -6 ${brow[1]} M 17 ${brow[0]} L 6 ${brow[1]}`} fill="none" {...ln(mood === 'stern' ? 3.6 : 2.6, female ? '#3b2a22' : OUT)} />
      <path d="M 1 -390 Q 4 -381 -1 -378" fill="none" {...ln(2, SKIN2)} />
      {mood === 'shock' ? <ellipse cx={0} cy={-367} rx={4} ry={5.4} fill="#5a2a24" {...ln(1.6)} /> : <path d={mouth} fill="none" {...ln(2.4, '#6a3a30')} />}
      {glasses && <g fill="rgba(220,235,255,0.12)" {...ln(2)}><rect x={-21} y={ey - 7} width={17} height={13} rx={4} /><rect x={4} y={ey - 7} width={17} height={13} rx={4} /><path d={`M -4 ${ey - 2} L 4 ${ey - 2}`} /></g>}
    </g>
  );
};

export type FigProps = {
  x: number; y: number; s?: number; look: Look; view?: 'front' | 'back'; mood?: Mood; lx?: number; ly?: number;
  armL?: [number, number]; armR?: [number, number]; legs?: boolean; tilt?: number; glass?: boolean; op?: number;
  holdR?: React.ReactNode; holdL?: React.ReactNode; shade?: number; flip?: boolean;
};
// an adult in a suit, about 440 units from the feet (0) to the top of the hair
export const Fig: React.FC<FigProps> = (p) => {
  const {x, y, s = 1, look, view = 'front', mood = 'calm', lx = 0, ly = 0, armL = [7, 3], armR = [7, 3], legs = true, tilt = 0, glass, op = 1, holdR, holdL, shade = 0.2, flip} = p;
  const back = view === 'back';
  const sh = look.female ? 43 : 49;
  const fill = (c: string) => (glass ? 'url(#aGlassB)' : c);
  const stroke = glass ? '#e8f7ff' : OUT;
  const L = (w: number) => ln(w, stroke);
  const arm = (side: number, a: [number, number], hold?: React.ReactNode) => {
    const h = handAt(side, a);
    const pts = `${h.sx},${h.sy} ${h.ex},${h.ey} ${h.hx},${h.hy}`;
    return (
      <g key={side}>
        <polyline points={pts} fill="none" {...L(29)} />
        <polyline points={pts} fill="none" stroke={glass ? '#cfeaf8' : look.suit} strokeOpacity={glass ? 0.5 : 1} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        {hold ? <g transform={`translate(${h.hx} ${h.hy})`}>{hold}</g> : null}
        <ellipse cx={h.hx} cy={h.hy + 4} rx={8} ry={10} fill={fill(SKIN)} {...L(2)} />
      </g>
    );
  };
  const torso = `M ${-sh - 3} -334 C ${-sh - 9} -300 ${-sh + 1} -250 ${-sh + 9} -194 L ${sh - 9} -194 C ${sh - 1} -250 ${sh + 9} -300 ${sh + 3} -334 C ${sh - 20} -350 ${-sh + 20} -350 ${-sh - 3} -334 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={op}>
      <g transform={`rotate(${tilt} 0 -200)`}>
        {legs && <g>
          <path d="M -36 -196 L -8 -196 L -11 -10 L -33 -10 Z" fill={fill(look.pants)} {...L(2.4)} />
          <path d="M 36 -196 L 8 -196 L 11 -10 L 33 -10 Z" fill={fill(look.pants)} {...L(2.4)} />
          <path d="M 0 -150 L 0 -60" stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
          <ellipse cx={-24} cy={-6} rx={20} ry={7} fill={glass ? 'none' : '#1a1a1e'} {...L(2)} />
          <ellipse cx={24} cy={-6} rx={20} ry={7} fill={glass ? 'none' : '#1a1a1e'} {...L(2)} />
        </g>}
        {back && arm(-1, armL, holdL)}{back && arm(1, armR, holdR)}
        <path d={torso} fill={fill(look.suit)} {...L(2.6)} />
        {!glass && <path d={`M 6 -346 C 24 -348 ${sh} -342 ${sh + 3} -334 C ${sh + 9} -300 ${sh - 1} -250 ${sh - 9} -194 L 12 -194 Z`} fill="#000" opacity={shade} />}
        {!back && look.sweater && <g>
          <path d="M -18 -344 Q 0 -326 18 -344" fill="none" {...L(2.4)} />
          <path d="M -40 -212 L 40 -212" stroke="#000" strokeOpacity={0.18} strokeWidth={8} />
        </g>}
        {!back && !look.sweater && <g>
          <path d="M -16 -343 L 0 -290 L 16 -343 Z" fill={glass ? 'none' : (look.shirt || '#eef0f2')} {...L(2)} />
          {look.tie && !look.female && <path d="M -5 -339 L 5 -339 L 7 -300 L 0 -287 L -7 -300 Z" fill={glass ? 'none' : look.tie} {...L(1.8)} />}
          <path d="M -19 -342 L -3 -284 M 19 -342 L 3 -284" fill="none" {...L(2)} />
          {!look.female && !glass && <g fill="#1c1d22"><circle cx={0} cy={-258} r={2.6} /><circle cx={0} cy={-230} r={2.6} /></g>}
        </g>}
        {back && <path d="M -16 -344 Q 0 -337 16 -344 M 0 -334 L 0 -200" fill="none" {...ln(2, glass ? '#e8f7ff' : 'rgba(0,0,0,0.35)')} />}
        <rect x={-9} y={-362} width={18} height={24} fill={fill(SKIN)} {...L(2)} />
        <rect x={-9} y={-352} width={18} height={10} fill="#000" opacity={glass ? 0 : 0.12} />
        <ellipse cx={-29} cy={-391} rx={5} ry={8.5} fill={fill(SKIN)} {...L(2)} />
        <ellipse cx={29} cy={-391} rx={5} ry={8.5} fill={fill(SKIN)} {...L(2)} />
        <path d="M -29 -400 C -29 -432 29 -432 29 -400 C 29 -372 18 -355 0 -354 C -18 -355 -29 -372 -29 -400 Z" fill={fill(SKIN)} {...L(2.4)} />
        {!glass && !back && <path d="M 14 -420 C 26 -410 29 -396 28 -384 C 26 -370 18 -360 8 -356 C 18 -372 20 -396 14 -420 Z" fill="#000" opacity={0.08} />}
        <path d={hairPath(look.style, back)} fill={glass ? 'rgba(230,246,255,0.35)' : look.hair} {...L(2.2)} />
        {!back && !glass && look.style === 'side' && <path d="M -12 -430 C -2 -422 12 -416 26 -414" fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={2} />}
        {!back && !glass && face(mood, lx, ly, look.glasses, look.female)}
        {!back && glass && <g opacity={0.8}>{face(mood, lx, ly, false)}</g>}
        {!back && arm(-1, armL, holdL)}{!back && arm(1, armR, holdR)}
      </g>
    </g>
  );
};

// a head lying on a pillow, seen from the side and a little above: the face turned to the ceiling
export const LyingHead: React.FC<{x: number; y: number; s?: number; look: Look; mood: Mood; rot?: number}> = ({x, y, s = 1, look, mood, rot = -78}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot}) translate(0 390)`}>
    <ellipse cx={-29} cy={-391} rx={5} ry={8.5} fill={SKIN} {...ln(2)} />
    <ellipse cx={29} cy={-391} rx={5} ry={8.5} fill={SKIN} {...ln(2)} />
    <path d="M -29 -400 C -29 -432 29 -432 29 -400 C 29 -372 18 -355 0 -354 C -18 -355 -29 -372 -29 -400 Z" fill={SKIN} {...ln(2.4)} />
    <path d={hairPath(look.style, false)} fill={look.hair} {...ln(2.2)} />
    {face(mood, 0, mood === 'sleep' ? 0 : -1, look.glasses && mood !== 'sleep', look.female)}
  </g>
);

// a big face, for the close shots: centre of the head at (0, 0), 230 wide
export const BigFace: React.FC<{look: Look; heat?: number; sweat?: number; t?: number; mood?: 'worried' | 'calm' | 'doubt' | 'shock'}> = ({look, heat = 0, sweat = 0, t = 0, mood = 'worried'}) => {
  const eye = (side: number) => (
    <g key={side}>
      <path d={mood === 'doubt' ? `M ${side * 22} -8 Q ${side * 46} -22 ${side * 72} -10 Q ${side * 46} 2 ${side * 22} -8 Z` : mood === 'shock' ? `M ${side * 22} -6 Q ${side * 46} -40 ${side * 72} -8 Q ${side * 46} 12 ${side * 22} -6 Z` : `M ${side * 22} -6 Q ${side * 46} -30 ${side * 72} -8 Q ${side * 46} 6 ${side * 22} -6 Z`} fill="#f7f3ee" {...ln(3)} />
      <circle cx={side * 47 + Math.sin(t * 13) * 2} cy={-11} r={11} fill="#3b2b22" />
      <circle cx={side * 47 + Math.sin(t * 13) * 2} cy={-11} r={5} fill="#0e0b09" />
      <circle cx={side * 50 + Math.sin(t * 13) * 2} cy={-15} r={3} fill="#fff" />
      <path d={mood === 'worried' ? `M ${side * 20} -46 Q ${side * 44} -60 ${side * 76} -40` : mood === 'doubt' ? (side < 0 ? `M -20 -36 Q -44 -40 -76 -34` : `M 20 -50 Q 46 -64 76 -52`) : mood === 'shock' ? `M ${side * 20} -58 Q ${side * 46} -74 ${side * 76} -56` : `M ${side * 20} -44 Q ${side * 46} -52 ${side * 76} -44`} fill="none" {...ln(6.5, look.female ? '#3b2a22' : OUT)} />
    </g>
  );
  return (
    <g>
      <path d="M -360 430 C -330 300 -210 232 -70 214 L 70 214 C 210 232 330 300 360 430 Z" fill={look.suit} {...ln(4)} />
      <path d="M 40 216 C 200 236 320 300 352 430 L 120 430 Z" fill="#000" opacity={0.18} />
      <rect x={-42} y={128} width={84} height={96} fill={SKIN} {...ln(3.5)} />
      <rect x={-42} y={128} width={84} height={40} fill="#000" opacity={0.13} />
      {look.sweater ? <path d="M -70 214 Q 0 270 70 214" fill="none" {...ln(4)} /> : <g>
      <path d="M -64 206 L -6 300 L 0 262 L 6 300 L 64 206 L 40 200 L 0 250 L -40 200 Z" fill="#eef0f2" {...ln(3)} />
      <path d="M -12 262 L 12 262 L 17 350 L 0 380 L -17 350 Z" fill={look.tie || '#556'} {...ln(3)} />
      <path d="M -64 206 L -110 260 L -40 330 M 64 206 L 110 260 L 40 330" fill="none" {...ln(3.5)} /></g>}
      <ellipse cx={-112} cy={10} rx={18} ry={32} fill={SKIN} {...ln(3.5)} />
      <ellipse cx={112} cy={10} rx={18} ry={32} fill={SKIN} {...ln(3.5)} />
      <path d="M -112 -20 C -114 -150 114 -150 112 -20 C 110 70 70 150 0 158 C -70 150 -110 70 -112 -20 Z" fill={SKIN} {...ln(4)} />
      <path d="M 60 -120 C 100 -90 112 -30 108 20 C 102 80 70 130 30 150 C 70 100 88 0 60 -120 Z" fill="#000" opacity={0.07} />
      <g filter="url(#aBlur18)"><ellipse cx={0} cy={20} rx={96} ry={104} fill="#e2453a" opacity={0.3 * heat} />
      <ellipse cx={-62} cy={44} rx={36} ry={24} fill="#e2453a" opacity={0.5 * heat} />
      <ellipse cx={62} cy={44} rx={36} ry={24} fill="#e2453a" opacity={0.5 * heat} />
      <ellipse cx={-112} cy={14} rx={16} ry={28} fill="#e2453a" opacity={0.6 * heat} /><ellipse cx={112} cy={14} rx={16} ry={28} fill="#e2453a" opacity={0.6 * heat} /></g>
      {[-1, 1].map(eye)}
      <path d="M 4 0 Q 16 46 -4 56" fill="none" {...ln(4, SKIN2)} />
      {mood === 'shock' ? <ellipse cx={0} cy={98} rx={16} ry={20} fill="#5a2a24" {...ln(4)} /> : <path d={mood === 'worried' ? 'M -26 96 Q 0 86 26 96' : mood === 'doubt' ? 'M -22 96 Q 4 92 26 88' : 'M -24 94 L 24 94'} fill="none" {...ln(5, look.female ? '#a0463e' : '#7a3a30')} />}
      {look.style === 'bob' ? <g>
        <path d="M -136 120 C -160 -40 -140 -176 0 -180 C 140 -176 160 -40 136 120 C 120 136 100 132 94 112 L 96 -30 C 70 -80 30 -96 -10 -98 C -40 -80 -80 -70 -96 -40 L -94 112 C -100 132 -120 136 -136 120 Z" fill={look.hair} {...ln(4)} />
        <path d="M -60 -150 C -20 -128 40 -122 100 -110" fill="none" stroke="#000" strokeOpacity={0.28} strokeWidth={3} />
      </g> : <g>
      <path d="M -117 -6 C -132 -150 -40 -182 20 -174 C 96 -166 132 -110 121 -18 C 115 -52 104 -74 86 -86 C 60 -72 22 -72 -8 -94 C -30 -72 -70 -64 -100 -52 C -108 -40 -113 -24 -117 -6 Z" fill={look.hair} {...ln(4)} />
      <path d="M -40 -150 C -10 -130 30 -118 80 -110 M -70 -120 C -40 -104 -20 -98 0 -96" fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={3} />
      </g>}
      {sweat > 0 && [[-96, -60, 0], [100, -40, 0.4], [-104, 40, 0.8]].map(([sx, sy, ph], i) => {
        const f = ((t * 0.8 + ph) % 1);
        return <path key={i} d={`M ${sx} ${sy + f * 40} q 9 14 0 22 q -9 -8 0 -22 Z`} fill="#bfe6fb" opacity={sweat * (1 - f * 0.6)} {...ln(2.2)} />;
      })}
    </g>
  );
};

// ---------- labels ----------
// a card pinned in the scene, as the model videos write their words into the picture
export const Tag: React.FC<{x: number; y: number; text: string; size?: number; rot?: number; k?: number; color?: string; bg?: string; font?: string; pin?: boolean; o?: number}> = ({x, y, text, size = 30, rot = -2, k = 1, color = '#2a2420', bg = '#f2ead6', font = HANDF, pin = true, o = 1}) => {
  if (k <= 0 || o <= 0) return null;
  const w = tw(text, size) + size * 1.1, h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={o} filter="url(#aShadow)">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={bg} />
      {pin && <circle cx={0} cy={-h / 2 + 8} r={5} fill="#c0392b" {...ln(1.5)} />}
      <text x={0} y={size * 0.36 + (pin ? 4 : 0)} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};
// a speech bubble with its tail towards (tx, ty)
export const Bubble: React.FC<{x: number; y: number; text: string; size?: number; tx: number; ty: number; k?: number; color?: string; shake?: number}> = ({x, y, text, size = 34, tx, ty, k = 1, color = '#2a2420', shake = 0}) => {
  if (k <= 0) return null;
  const w = tw(text, size) + size * 1.2, h = size * 1.8;
  const bx = tx - x, by = ty - y;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${k})`} filter="url(#aShadow)">
      <path d={`M ${-w / 2 + 16} ${-h / 2} H ${w / 2 - 16} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 16} V ${h / 2 - 16} Q ${w / 2} ${h / 2} ${w / 2 - 16} ${h / 2} H ${bx > 0 ? 26 : -6} L ${bx} ${by} L ${bx > 0 ? 4 : -28} ${h / 2} H ${-w / 2 + 16} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 16} V ${-h / 2 + 16} Q ${-w / 2} ${-h / 2} ${-w / 2 + 16} ${-h / 2} Z`} fill="#f7f4ee" {...ln(2.5)} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={HANDF} fontWeight={700} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

// ---------- places ----------
// night windows of a city: buildings and their lit windows, drawn in (x, y, w, h)
export const City: React.FC<{x: number; y: number; w: number; h: number; seed?: number; warm?: boolean}> = ({x, y, w, h, seed = 1, warm}) => {
  const b: React.ReactNode[] = [];
  let cx = x - 10, i = 0;
  while (cx < x + w) {
    const bw = 50 + rnd(seed * 31 + i) * 90, bh = h * (0.25 + rnd(seed * 17 + i) * 0.6);
    const top = y + h - bh;
    b.push(<rect key={'b' + i} x={cx} y={top} width={bw} height={bh} fill={warm ? '#5a3a3a' : '#141d38'} />);
    for (let r = 0; r < bh / 22 - 1; r++) for (let c = 0; c < bw / 18 - 1; c++) {
      if (rnd(seed * 101 + i * 13 + r * 7 + c * 3) > 0.62) b.push(<rect key={`w${i}-${r}-${c}`} x={cx + 8 + c * 18} y={top + 10 + r * 22} width={8} height={10} fill={rnd(i + r + c) > 0.3 ? '#f5d58c' : '#cfe0ff'} opacity={0.85} />);
    }
    cx += bw + 6; i++;
  }
  return (
    <g>
      <defs><clipPath id={`city${seed}`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <g clipPath={`url(#city${seed})`}>
        <rect x={x} y={y} width={w} height={h} fill={warm ? 'url(#aDusk)' : 'url(#aSky)'} />
        {b}
      </g>
    </g>
  );
};

// the meeting room seen from its back: the screen on the far wall, two people's backs at the near corners
export const RoomBack: React.FC<{screen?: React.ReactNode; dim?: number; children?: React.ReactNode; fore?: React.ReactNode}> = ({screen, dim = 0, children, fore}) => (
  <g>
    <rect width={SW} height={SH} fill="#1a2136" />
    <path d="M 0 0 L 1080 0 L 870 74 L 210 74 Z" fill="#1e2640" />
    {[300, 640].map(lx => <path key={lx} d={`M ${lx} 26 L ${lx + 140} 26 L ${lx + 128} 48 L ${lx + 12} 48 Z`} fill="#dfe6f2" opacity={0.55 * (1 - dim)} />)}
    <path d="M 0 0 L 210 74 L 210 370 L 0 608 Z" fill="#232c47" />
    <path d="M 1080 0 L 870 74 L 870 370 L 1080 608 Z" fill="#202842" />
    <path d="M 900 120 L 1040 78 L 1040 430 L 900 372 Z" fill="#0d1428" />
    <g transform="translate(900 120) skewY(-16.7) scale(0.14 0.74)"><City x={0} y={0} w={1000} h={340} seed={3} /></g>
    <path d="M 900 120 L 1040 78 M 970 99 L 970 401 M 900 372 L 1040 430" stroke="#0a0f1d" strokeWidth={6} />
    <rect x={210} y={74} width={660} height={296} fill="#2c3655" />
    <path d="M 210 370 L 870 370 L 1080 608 L 0 608 Z" fill="url(#aFloorN)" />
    <rect x={430} y={98} width={330} height={190} fill="url(#aScreen)" {...ln(3, '#0c101c')} />
    <g transform="translate(430 98)">{screen}</g>
    <Glow x={595} y={200} r={330} c="aCool" o={0.32 * (1 - dim * 0.5)} />
    {children}
    <rect width={SW} height={SH} fill="#05070d" opacity={0.45 * dim} />
    {fore}
  </g>
);

// the meeting room seen from the front, where the speaker stands: the night windows behind, the table in front
export const RoomFront: React.FC<{children?: React.ReactNode; dim?: number; table?: React.ReactNode}> = ({children, dim = 0, table}) => (
  <g>
    <rect width={SW} height={SH} fill="#29324e" />
    <City x={0} y={34} w={SW} h={300} seed={7} />
    {[0, 270, 540, 810, 1080].map(wx => <rect key={wx} x={wx - 7} y={30} width={14} height={310} fill="#151b2c" />)}
    <rect x={0} y={28} width={SW} height={12} fill="#151b2c" /><rect x={0} y={330} width={SW} height={14} fill="#151b2c" />
    <rect x={0} y={0} width={SW} height={28} fill="#1d2439" />
    <rect x={0} y={344} width={SW} height={120} fill="#2a3350" />
    {children}
    <path d="M -20 440 L 1100 440 L 1100 608 L -20 608 Z" fill="url(#aWoodTop)" />
    <path d="M -20 440 L 1100 440" stroke="#2b2119" strokeWidth={5} />
    {table}
    <Glow x={540} y={-60} r={700} ry={360} c="aWhite" o={0.22 * (1 - dim)} />
    <rect width={SW} height={SH} fill="#05070d" opacity={0.5 * dim} />
  </g>
);

// a sheet of paper lying on a table, seen a little from above
export const Sheet: React.FC<{x: number; y: number; w?: number; r?: number; lines?: number}> = ({x, y, w = 120, r = 0, lines = 4}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(1 0.55)`}>
    <rect x={-w / 2} y={-w * 0.65} width={w} height={w * 1.3} rx={3} fill="#f1ede3" {...ln(2)} />
    {Array.from({length: lines}).map((_, i) => <path key={i} d={`M ${-w / 2 + 14} ${-w * 0.45 + i * 22} H ${i === lines - 1 ? 0 : w / 2 - 14}`} stroke="#9a958c" strokeWidth={5} />)}
  </g>
);

// a bedroom at night; who lies in it is drawn by the caller
export const Bedroom: React.FC<{warm?: boolean; children?: React.ReactNode; ceiling?: React.ReactNode}> = ({warm, children, ceiling}) => (
  <g>
    <rect width={SW} height={SH} fill={warm ? '#2b2230' : '#18203a'} />
    <rect y={420} width={SW} height={SH - 420} fill={warm ? '#231b24' : '#121830'} />
    <g transform="translate(800 46)">
      <rect x={0} y={0} width={210} height={240} fill="#0b1226" {...ln(6, '#0a0d18')} />
      <circle cx={150} cy={70} r={30} fill="#f3efd8" /><circle cx={140} cy={62} r={30} fill="#0b1226" opacity={0} />
      <Glow x={150} y={70} r={120} c="aMoon" o={0.5} />
      <path d="M 105 0 V 240 M 0 120 H 210" stroke="#0a0d18" strokeWidth={6} />
      <path d="M -20 -10 C 10 60 -6 160 18 256 L -30 256 L -30 -10 Z" fill={warm ? '#5a3c46' : '#2c3a66'} />
      <path d="M 230 -10 C 200 60 216 160 192 256 L 240 256 L 240 -10 Z" fill={warm ? '#5a3c46' : '#2c3a66'} />
    </g>
    <path d="M 860 300 L 1000 300 L 760 608 L 420 608 Z" fill="#dfe9ff" opacity={0.06} />
    {ceiling}
    {children}
  </g>
);

// a futon on the floor with someone in it; the head is drawn by the caller at (hx, hy)
export const Futon: React.FC<{c: string; children?: React.ReactNode}> = ({c, children}) => (
  <g>
    <path d="M 90 470 L 960 470 L 990 540 L 60 540 Z" fill="#e9e3d6" {...ln(2.4)} />
    <path d="M 60 540 L 990 540 L 990 560 L 60 560 Z" fill="#bdb5a5" {...ln(2)} />
    <path d="M 140 420 C 130 396 160 388 220 390 C 300 390 330 400 330 424 C 330 446 300 452 230 452 C 160 452 140 444 140 420 Z" fill="#f3efe6" {...ln(2.4)} />
    {children}
    <path d="M 330 400 C 360 370 520 362 700 364 C 860 366 940 380 950 420 L 960 500 C 760 520 480 520 330 500 C 300 470 300 430 330 400 Z" fill={c} {...ln(2.6)} />
    <path d="M 420 392 C 520 420 640 410 760 384 M 380 470 C 520 486 720 484 900 470" fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={5} />
  </g>
);

// a desk under a lamp, seen from a chair: the wood in front, the lamp on the right
export const Desk: React.FC<{lamp?: number; children?: React.ReactNode}> = ({lamp = 1, children}) => (
  <g>
    <rect width={SW} height={SH} fill="#111521" />
    <rect width={SW} height={250} fill="#1a2032" />
    <path d="M -40 250 L 1120 250 L 1180 608 L -100 608 Z" fill="url(#aWood)" />
    <path d="M -40 250 L 1120 250" stroke="#2a1f17" strokeWidth={5} />
    <g transform="translate(930 250)">
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#2a2a30" {...ln(2.5)} />
      <path d="M 0 -6 L -40 -150 L -150 -206" fill="none" {...ln(12, '#2a2a30')} />
      <path d="M -172 -222 L -128 -222 L -100 -164 L -200 -164 Z" fill="#3a3a44" {...ln(2.5)} />
      <ellipse cx={-150} cy={-164} rx={50} ry={9} fill="#fff3cf" opacity={lamp} {...ln(2)} />
    </g>
    <Glow x={640} y={430} r={560} ry={300} o={0.75 * lamp} />
    <Glow x={780} y={92} r={110} c="aWhite" o={0.7 * lamp} />
    {children}
    <Vignette o={0.8} />
  </g>
);

// the back of an office chair, put behind a seated person (x, y as the person's, same scale)
export const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -62 -150 L -66 -330 C -66 -372 66 -372 66 -330 L 62 -150 Z" fill="#191c25" {...ln(2.4)} />
    <path d="M -50 -330 C -50 -356 50 -356 50 -330" fill="none" stroke="#fff" strokeOpacity={0.08} strokeWidth={6} />
  </g>
);
// a ghostly picture of a memory, its edges melting into the dark
export const Memory: React.FC<{id: string; x: number; y: number; w: number; h: number; o: number; children: React.ReactNode}> = ({id, x, y, w, h, o, children}) => (
  o <= 0 ? null : <g opacity={o}>
    <defs><mask id={id}><rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={30} fill="#fff" filter="url(#aBlur8)" /></mask></defs>
    <g mask={`url(#${id})`}>{children}</g>
  </g>
);

// ---------- the home of the second video ----------
// a wall clock: minutes past the hour (0–60, may run on), the second hand optional
export const Clock: React.FC<{x: number; y: number; r: number; min: number; hour?: number; sec?: number}> = ({x, y, r, min, hour = 9, sec}) => {
  const hand = (a: number, len: number, w: number, c = OUT) => <path d={`M 0 0 L ${Math.sin(a) * len} ${-Math.cos(a) * len}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 8} fill="#2a2420" />
      <circle r={r} fill="#f3eee2" {...ln(3)} />
      {Array.from({length: 12}).map((_, i) => { const a = i * Math.PI / 6; return <path key={i} d={`M ${Math.sin(a) * r * 0.82} ${-Math.cos(a) * r * 0.82} L ${Math.sin(a) * r * 0.92} ${-Math.cos(a) * r * 0.92}`} stroke={OUT} strokeWidth={i % 3 ? 2.5 : 5} />; })}
      {hand(((hour % 12) + min / 60) * Math.PI / 6, r * 0.5, r * 0.08)}
      {hand(min * Math.PI / 30, r * 0.76, r * 0.05)}
      {sec !== undefined && hand(sec * Math.PI / 30, r * 0.84, 2.5, RED)}
      <circle r={r * 0.06} fill={OUT} />
    </g>
  );
};
// the living room at night: a window on the city at the left, a floor lamp at the right
export const Home: React.FC<{children?: React.ReactNode; table?: React.ReactNode; lamp?: number; clock?: number}> = ({children, table, lamp = 1, clock}) => (
  <g>
    <rect width={SW} height={SH} fill="#332d38" />
    <rect y={430} width={SW} height={SH - 430} fill="#241f28" />
    <path d="M 0 430 H 1080" stroke="#1a161d" strokeWidth={6} />
    <City x={50} y={60} w={290} h={250} seed={41} />
    <path d="M 50 60 H 340 V 310 H 50 Z M 195 60 V 310" fill="none" stroke="#1a161d" strokeWidth={9} />
    <path d="M 30 44 C 60 120 40 240 64 330 L 20 330 L 20 44 Z M 360 44 C 330 120 350 240 326 330 L 370 330 L 370 44 Z" fill="#5a4652" />
    <rect x={610} y={90} width={150} height={110} fill="#4a4250" {...ln(5, '#1e1a22')} />
    <path d="M 625 180 L 670 130 L 700 160 L 720 140 L 745 180 Z" fill="#6f6680" />
    {clock !== undefined && <Clock x={850} y={120} r={52} min={clock} />}
    <g transform="translate(990 430)">
      <path d="M 0 0 V -300" stroke="#2a2626" strokeWidth={8} />
      <ellipse cx={0} cy={0} rx={40} ry={9} fill="#2a2626" />
      <path d="M -46 -300 L 46 -300 L 30 -360 L -30 -360 Z" fill="#e9d2a6" {...ln(2.5)} />
    </g>
    <Glow x={990} y={150} r={300} o={0.7 * lamp} />
    <Glow x={700} y={440} r={520} ry={200} o={0.3 * lamp} />
    {children}
    {table}
    <Vignette o={0.85} />
  </g>
);
// the dining table across the foot of the picture, two cups on it
export const HomeTable: React.FC<{cups?: boolean}> = ({cups = true}) => (
  <g>
    <path d="M -20 470 L 1100 470 L 1100 608 L -20 608 Z" fill="url(#aWoodTop)" />
    <path d="M -20 470 L 1100 470" stroke="#2b2119" strokeWidth={5} />
    {cups && [[300, 500], [780, 506]].map(([cx, cy], i) => <g key={i} transform={`translate(${cx} ${cy})`}><ellipse cx={0} cy={18} rx={34} ry={8} fill="#000" opacity={0.25} /><path d="M -22 -24 L 22 -24 L 18 16 L -18 16 Z" fill="#efe9de" {...ln(2)} /><ellipse cx={0} cy={-24} rx={22} ry={6} fill="#7a4a2a" {...ln(2)} /></g>)}
  </g>
);
// the entrance of the flat: the door open on the dark corridor
export const Genkan: React.FC<{children?: React.ReactNode; fore?: React.ReactNode; open?: number}> = ({children, fore, open = 1}) => (
  <g>
    <rect width={SW} height={SH} fill="#3a3238" />
    <rect x={380} y={40} width={300} height={440} fill="#0f1220" />
    <path d="M 380 480 L 680 480 L 600 400 L 460 400 Z" fill="#191c28" />
    <rect x={470} y={60} width={120} height={8} fill="#c9d6ef" opacity={0.6} />
    <Glow x={530} y={80} r={160} c="aCool" o={0.35} />
    <path d={`M 380 40 L ${380 - 150 * open} ${70} L ${380 - 150 * open} ${470} L 380 480 Z`} fill="#6d5a4c" {...ln(3)} />
    <circle cx={380 - 128 * open} cy={280} r={7} fill="#c9b27a" />
    <rect x={366} y={30} width={328} height={16} fill="#4e413a" /><rect x={366} y={30} width={14} height={452} fill="#4e413a" /><rect x={680} y={30} width={14} height={452} fill="#4e413a" />
    <rect y={480} width={SW} height={SH - 480} fill="#4a4045" />
    <path d="M 0 480 H 1080" stroke="#241e22" strokeWidth={6} />
    <g transform="translate(860 300)"><rect x={-90} y={0} width={180} height={180} fill="#5b4a40" {...ln(2.5)} /><path d="M -90 60 H 90 M -90 120 H 90" stroke="#3a2e27" strokeWidth={5} /></g>
    <Glow x={540} y={-20} r={520} ry={300} o={0.55} />
    {children}
    {fore}
    <Vignette o={0.8} />
  </g>
);
