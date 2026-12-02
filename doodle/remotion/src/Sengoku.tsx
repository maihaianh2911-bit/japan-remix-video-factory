// 島津の退き口 — a 10-second trial of a 2D drawn history video for channel 5 (owner, 2/12/2026: "hay là mình vẽ lại nhân
// vật lịch sử bằng hình 2d mang nét đặc trưng, sau đó dựng video 2d", "dựng bằng remotion luôn", "phải tạo shimazu theo
// tranh vẽ, kiểu mang nét đặc trưng"). Shimazu Yoshihiro is drawn after his portrait (尚古集成館): the tall topknot on a
// shaved crown, a long pale face, narrow eyes, no beard, the black robe with a red collar; here in black armour with
// the Shimazu crest (丸に十字). Ieyasu after his: a round plump face, a thin moustache, in his fern-crested helmet.
// Timed on the voice (src/timings/sengoku-shimazu-thu.json, from doodle/voice.py).
import React from 'react';
import {W, INK, RED, HAND, MARK, clamp, prog, lerp, easeOut, easeInOut, pop, makeT, Timing, Shot, Movie, Label, Tag, Stamp, blinkAt} from './kit';
import {Arrow, XMark} from './parts';
import timing from './timings/sengoku-shimazu-thu.json';

const T = makeT(timing as Timing);
export const SENGOKU_SECONDS = T.total;
const S = (o: Record<string, unknown> = {}) => ({stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const, ...o});
const PALE = '#f4e0c8', SHAVE = '#d9d6cf', LACQ = '#25242b', LACE = '#2e3f78', EAST = '#2f5fb3';

// ---------- crests ----------
const Shimazu: React.FC<{r: number; c?: string; bg?: string}> = ({r, c = INK, bg = 'none'}) => (
  <g><circle r={r} fill={bg} stroke={c} strokeWidth={r * 0.2} /><path d={`M ${-r * 0.9} 0 H ${r * 0.9} M 0 ${-r * 0.9} V ${r * 0.9}`} stroke={c} strokeWidth={r * 0.22} /></g>
);
const Aoi: React.FC<{r: number; c?: string}> = ({r, c = INK}) => (
  <g><circle r={r} fill="none" stroke={c} strokeWidth={r * 0.14} />
    {[0, 120, 240].map(a => <g key={a} transform={`rotate(${a})`}><path d={`M 0 ${-r * 0.08} C ${-r * 0.55} ${-r * 0.2}, ${-r * 0.45} ${-r * 0.85}, 0 ${-r * 0.72} C ${r * 0.45} ${-r * 0.85}, ${r * 0.55} ${-r * 0.2}, 0 ${-r * 0.08} Z`} fill={c} /></g>)}
  </g>
);

// ---------- banners, spears ----------
const Nobori: React.FC<{x: number; y: number; h?: number; s?: number; team?: 'shimazu' | 'east' | 'west'; sway?: number; rot?: number}> = ({x, y, h = 520, s = 1, team = 'shimazu', sway = 0, rot = 0}) => {
  const cloth = team === 'shimazu' ? '#f6f1e3' : team === 'east' ? EAST : '#b8382b';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-h} stroke="#4a3a2a" strokeWidth={10} />
      <path d={`M 4 ${-h + 20} L 120 ${-h + 20 + sway} L 120 ${-h * 0.25 + sway} L 4 ${-h * 0.25} Z`} fill={cloth} {...S({strokeWidth: 5})} />
      <line x1={0} y1={-h + 20} x2={124} y2={-h + 20 + sway} stroke="#4a3a2a" strokeWidth={8} />
      {team === 'shimazu' && <g transform={`translate(62 ${-h * 0.62 + sway * 0.5})`}><Shimazu r={34} /></g>}
      {team === 'east' && <g transform={`translate(62 ${-h * 0.62 + sway * 0.5})`}><circle r={30} fill="#f6f1e3" stroke={INK} strokeWidth={4} /></g>}
    </g>
  );
};
// a foot soldier: cone hat, a spear, a little flag on the back with the crest; run 0–1 moves the legs
const Ashigaru: React.FC<{x: number; y: number; s?: number; flip?: boolean; team?: 'shimazu' | 'east' | 'west'; t: number; run?: number; lean?: number; spear?: number; id?: string}> = ({x, y, s = 1, flip, team = 'shimazu', t, run = 0, lean = 0, spear = -30, id = 'a'}) => {
  const phase = (id.charCodeAt(id.length - 1) % 7) * 0.9;
  const sw = Math.sin(t * 14 + phase) * 32 * run;
  const flag = team === 'shimazu' ? '#f6f1e3' : team === 'east' ? EAST : '#b8382b';
  const body = team === 'east' ? '#273b6e' : team === 'west' ? '#5a2a26' : '#2b2a30';
  return (
    <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 14 + phase)) * -10 * run}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={4} rx={60} ry={10} fill="#3a2a14" opacity={0.2} />
      <g transform={`rotate(${lean} 0 -120)`}>
        {/* the flag on the back */}
        <line x1={-18} y1={-150} x2={-18} y2={-330} stroke="#4a3a2a" strokeWidth={6} />
        <rect x={-62} y={-330} width={44} height={86} fill={flag} {...S({strokeWidth: 3.5})} />
        {team === 'shimazu' && <g transform="translate(-40 -287)"><Shimazu r={14} /></g>}
        {/* legs */}
        {[-1, 1].map(side => <polyline key={side} points={`${side * 14},-110 ${side * 14 + sw * side * 0.6},-60 ${side * 18 + sw * side},-6`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />)}
        {[-1, 1].map(side => <polyline key={'i' + side} points={`${side * 14},-110 ${side * 14 + sw * side * 0.6},-60 ${side * 18 + sw * side},-6`} fill="none" stroke={body} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />)}
        {/* body */}
        <path d="M -34 -196 Q -40 -150 -30 -104 L 30 -104 Q 40 -150 34 -196 Q 0 -206 -34 -196 Z" fill={body} {...S({strokeWidth: 4})} />
        <path d="M -30 -150 H 30" stroke={team === 'east' ? '#7fa3e0' : '#b3372b'} strokeWidth={8} />
        {/* spear */}
        <g transform={`translate(22 -160) rotate(${spear})`}><line x1={0} y1={60} x2={0} y2={-230} stroke="#5a4632" strokeWidth={7} /><path d="M -7 -228 L 0 -266 L 7 -228 Z" fill="#d9dde2" stroke={INK} strokeWidth={3} /></g>
        <circle cx={22} cy={-158} r={11} fill={PALE} stroke={INK} strokeWidth={3} />
        {/* head and hat */}
        <circle cx={0} cy={-222} r={26} fill={PALE} stroke={INK} strokeWidth={4} />
        <circle cx={-8} cy={-222} r={3} fill={INK} /><circle cx={9} cy={-222} r={3} fill={INK} />
        <path d="M -60 -236 L 0 -276 L 60 -236 Q 0 -226 -60 -236 Z" fill={team === 'east' ? '#3a4a70' : '#3b3832'} {...S({strokeWidth: 4})} />
      </g>
    </g>
  );
};

// ---------- the generals, after their portraits ----------
type Mood = 'stern' | 'grim' | 'shout' | 'wow' | 'calm';
type Gen = {x: number; y: number; s?: number; t: number; mood?: Mood; look?: number; armR?: [number, number]; armL?: [number, number]; hold?: 'gunbai' | 'none'; shake?: number; id?: string; lean?: number};
const rad = (d: number) => (d * Math.PI) / 180;
const limb = (sx: number, sy: number, side: number, a1: number, a2: number, l1: number, l2: number) => {
  const ex = sx + Math.sin(rad(a1)) * l1 * side, ey = sy + Math.cos(rad(a1)) * l1;
  return {ex, ey, hx: ex + Math.sin(rad(a2)) * l2 * side, hy: ey + Math.cos(rad(a2)) * l2};
};
const Gunbai: React.FC = () => (
  <g transform="rotate(-20)"><line x1={0} y1={30} x2={0} y2={-70} stroke="#5a4632" strokeWidth={10} /><ellipse cx={0} cy={-120} rx={52} ry={60} fill="#1f1e24" {...S({strokeWidth: 5})} /><circle cx={0} cy={-120} r={26} fill={RED} /></g>
);
// the armour of both: lacquered plates laced in rows, shoulder plates, the skirt; crest on the chest
const Armour: React.FC<{plate: string; lace: string; crest: React.ReactNode}> = ({plate, lace, crest}) => (
  <g>
    {/* the skirt (kusazuri) */}
    {[-66, -22, 22].map(x => <g key={x}><rect x={x} y={-250} width={44} height={96} rx={6} fill={plate} {...S({strokeWidth: 4})} />{[0, 1, 2].map(r => <line key={r} x1={x + 4} y1={-226 + r * 26} x2={x + 40} y2={-226 + r * 26} stroke={lace} strokeWidth={7} />)}</g>)}
    {/* the body (dō) */}
    <path d="M -84 -446 C -96 -370, -88 -300, -76 -246 L 76 -246 C 88 -300, 96 -370, 84 -446 C 30 -470, -30 -470, -84 -446 Z" fill={plate} {...S()} />
    {[0, 1, 2, 3].map(r => <path key={r} d={`M -80 ${-370 + r * 30} Q 0 ${-362 + r * 30} 80 ${-370 + r * 30}`} fill="none" stroke={lace} strokeWidth={8} />)}
    <g transform="translate(0 -410)">{crest}</g>
    {/* the red collar of the robe under it */}
    <path d="M -34 -462 L 0 -412 L 34 -462" fill="none" stroke="#c0392b" strokeWidth={14} strokeLinejoin="round" />
  </g>
);
const Sode: React.FC<{side: number; plate: string; lace: string}> = ({side, plate, lace}) => (
  <g transform={`translate(${side * 94} -446) rotate(${side * 10})`}>
    <rect x={-34} y={0} width={68} height={112} rx={6} fill={plate} {...S({strokeWidth: 4})} />
    {[0, 1, 2, 3].map(r => <line key={r} x1={-30} y1={22 + r * 24} x2={30} y2={22 + r * 24} stroke={lace} strokeWidth={7} />)}
  </g>
);
const face = (mood: Mood, look: number, blink: boolean, narrow: boolean) => {
  const brows = {stern: 'M -48 -556 L -14 -544 M 48 -556 L 14 -544', grim: 'M -46 -546 L -14 -552 M 46 -546 L 14 -552', shout: 'M -48 -560 L -12 -542 M 48 -560 L 12 -542', wow: 'M -46 -566 Q -30 -578 -14 -566 M 14 -566 Q 30 -578 46 -566', calm: 'M -46 -552 Q -30 -558 -14 -552 M 14 -552 Q 30 -558 46 -552'}[mood];
  const eyes = blink ? <path d="M -42 -526 H -16 M 16 -526 H 42" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    : mood === 'wow' ? <g>{[-29, 29].map(ex => <g key={ex}><ellipse cx={ex} cy={-526} rx={12} ry={14} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={ex + look} cy={-525} r={5} fill={INK} /></g>)}</g>
    : narrow ? <g>{[-29, 29].map(ex => <g key={ex}><path d={`M ${ex - 17} -525 Q ${ex} -537 ${ex + 17} -525 Q ${ex} -517 ${ex - 17} -525 Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><circle cx={ex + look} cy={-526} r={5.5} fill={INK} /><path d={`M ${ex - 19} -527 Q ${ex} -541 ${ex + 19} -527`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>)}</g>
    : <g>{[-29, 29].map(ex => <g key={ex}><ellipse cx={ex} cy={-526} rx={11} ry={9} fill="#fff" stroke={INK} strokeWidth={3.5} /><circle cx={ex + look} cy={-525} r={5} fill={INK} /></g>)}</g>;
  const mouth = mood === 'shout' ? <g><path d="M -30 -482 Q 0 -490 30 -482 Q 28 -440 0 -434 Q -28 -440 -30 -482 Z" fill="#6e221c" {...S({strokeWidth: 4})} /><path d="M -24 -480 Q 0 -486 24 -480 L 22 -472 Q 0 -477 -22 -472 Z" fill="#fff" /></g>
    : mood === 'wow' ? <ellipse cx={0} cy={-466} rx={12} ry={16} fill="#6e221c" {...S({strokeWidth: 4})} />
    : mood === 'grim' ? <path d="M -18 -464 Q 0 -474 18 -464" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    : <path d="M -16 -468 H 16" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
  const sweat = mood === 'grim' ? <path d="M 74 -560 Q 64 -540 74 -534 Q 84 -540 74 -560 Z" fill="#9fd0ef" stroke={INK} strokeWidth={3} /> : null;
  return <g>{sweat}<path d={brows} fill="none" stroke={INK} strokeWidth={6.5} strokeLinecap="round" />{eyes}<path d="M -3 -512 Q 8 -500 -2 -494" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />{mouth}</g>;
};
// arms (kote): dark sleeves laced, the hands bare
const arm = (side: number, a: [number, number], plate: string, hold?: React.ReactNode) => {
  const {ex, ey, hx, hy} = limb(84 * side, -430, side, a[0], a[1], 110, 100);
  return (
    <g key={side}>
      <polyline points={`${84 * side},-430 ${ex},${ey} ${hx},${hy}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`${84 * side},-430 ${ex},${ey} ${hx},${hy}`} fill="none" stroke={plate} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      {hold ? <g transform={`translate(${hx} ${hy})`}>{hold}</g> : null}
      <circle cx={hx} cy={hy} r={21} fill={PALE} stroke={INK} strokeWidth={4} />
    </g>
  );
};
const legs = (plate: string) => (
  <g>{[-1, 1].map(side => <g key={side}><path d={`M ${side * 10} -160 L ${side * 64} -150 L ${side * 58} -6 L ${side * 14} -6 Z`} fill="#2a2430" {...S({strokeWidth: 4})} /><rect x={side > 0 ? 20 : -56} y={-110} width={36} height={100} rx={6} fill={plate} {...S({strokeWidth: 3.5})} /><path d={`M ${side * 14} -6 L ${side * 64} -6 L ${side * 70} 6 L ${side * 10} 6 Z`} fill="#c9a46a" {...S({strokeWidth: 3})} /></g>)}</g>
);
// Shimazu Yoshihiro: the topknot standing on a shaved crown, a long pale face, narrow eyes, no beard
const Yoshihiro: React.FC<Gen> = ({x, y, s = 1, t, mood = 'stern', look = 0, armR = [40, -40], armL = [40, -40], hold = 'none', shake = 0, id = 'yoshihiro', lean = 0}) => {
  const jx = shake ? Math.sin(t * 60) * shake : 0;
  return (
    <g transform={`translate(${x + jx} ${y}) scale(${s}) rotate(${lean} 0 -250)`}>
      <ellipse cx={0} cy={4} rx={110} ry={16} fill="#3a2a14" opacity={0.22} />
      {legs(LACQ)}
      {arm(-1, armL, LACQ)}
      <Sode side={-1} plate={LACQ} lace={LACE} /><Sode side={1} plate={LACQ} lace={LACE} />
      <Armour plate={LACQ} lace={LACE} crest={<g><circle r={30} fill="#d8b45a" stroke={INK} strokeWidth={4} /><Shimazu r={20} c={INK} /></g>} />
      {arm(1, armR, LACQ, hold === 'gunbai' ? <Gunbai /> : undefined)}
      {/* neck, ears, face */}
      <rect x={-20} y={-478} width={40} height={30} fill={PALE} stroke={INK} strokeWidth={4} />
      <ellipse cx={-64} cy={-520} rx={12} ry={18} fill={PALE} stroke={INK} strokeWidth={4} />
      <ellipse cx={64} cy={-520} rx={12} ry={18} fill={PALE} stroke={INK} strokeWidth={4} />
      <path d="M -64 -540 C -66 -620, 66 -620, 64 -540 C 64 -480, 40 -446, 0 -444 C -40 -446, -64 -480, -64 -540 Z" fill={PALE} {...S()} />
      {/* the shaved crown (sakayaki), the hair at the sides, the tall topknot */}
      <path d="M -54 -582 C -40 -616, 40 -616, 54 -582 C 30 -594, -30 -594, -54 -582 Z" fill={SHAVE} stroke={INK} strokeWidth={3} />
      <path d="M -66 -540 C -70 -572, -62 -588, -52 -584 C -56 -566, -56 -552, -54 -536 Z" fill="#1d1b20" stroke={INK} strokeWidth={3} />
      <path d="M 66 -540 C 70 -572, 62 -588, 52 -584 C 56 -566, 56 -552, 54 -536 Z" fill="#1d1b20" stroke={INK} strokeWidth={3} />
      <rect x={-13} y={-676} width={26} height={70} rx={8} fill="#1d1b20" {...S({strokeWidth: 4})} />
      <rect x={-16} y={-624} width={32} height={14} rx={3} fill="#f6f1e3" stroke={INK} strokeWidth={3} />
      <ellipse cx={0} cy={-604} rx={22} ry={10} fill="#1d1b20" stroke={INK} strokeWidth={3} />
      {/* the lines of his sixty-six years */}
      <path d="M -36 -486 Q -30 -472 -22 -468 M 36 -486 Q 30 -472 22 -468" fill="none" stroke="#b9967a" strokeWidth={3} />
      {face(mood, look, mood !== 'shout' && blinkAt(t, id), true)}
    </g>
  );
};
// Tokugawa Ieyasu: a round plump face, a thin moustache and a tuft on the chin, the helmet with its fern crest
const Ieyasu: React.FC<Gen> = ({x, y, s = 1, t, mood = 'calm', look = 0, armR = [24, 40], armL = [18, 30], shake = 0, id = 'ieyasu'}) => {
  const jx = shake ? Math.sin(t * 55) * shake : 0;
  const plate = '#3b2e24', lace = '#c9a24a';
  return (
    <g transform={`translate(${x + jx} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={16} fill="#3a2a14" opacity={0.22} />
      {legs(plate)}
      {arm(-1, armL, plate)}
      <Sode side={-1} plate={plate} lace={lace} /><Sode side={1} plate={plate} lace={lace} />
      <Armour plate={plate} lace={lace} crest={<g><circle r={30} fill="#d8b45a" stroke={INK} strokeWidth={4} /><Aoi r={22} /></g>} />
      {arm(1, armR, plate)}
      <rect x={-22} y={-476} width={44} height={30} fill={PALE} stroke={INK} strokeWidth={4} />
      <ellipse cx={-80} cy={-516} rx={13} ry={18} fill={PALE} stroke={INK} strokeWidth={4} />
      <ellipse cx={80} cy={-516} rx={13} ry={18} fill={PALE} stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-512} rx={82} ry={78} fill={PALE} {...S()} />
      <path d="M -40 -446 Q 0 -432 40 -446" fill="none" stroke={INK} strokeWidth={3.5} />
      {face(mood, look, mood === 'calm' && blinkAt(t, id), false)}
      <path d="M -30 -486 Q -14 -494 0 -488 Q 14 -494 30 -486" fill="none" stroke="#2a2420" strokeWidth={5} strokeLinecap="round" />
      <path d="M -6 -446 L 0 -428 L 6 -446 Z" fill="#2a2420" />
      {/* the helmet (kabuto) and its neck guard, the golden fern crest (shida) */}
      <path d="M -112 -548 Q -120 -500 -104 -470 L -84 -486 Q -96 -520 -90 -552 Z" fill={plate} {...S({strokeWidth: 4})} />
      <path d="M 112 -548 Q 120 -500 104 -470 L 84 -486 Q 96 -520 90 -552 Z" fill={plate} {...S({strokeWidth: 4})} />
      <path d="M -92 -552 C -96 -650, 96 -650, 92 -552 Z" fill="#1f1e24" {...S()} />
      <path d="M -100 -556 H 100" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      {[-60, -36, -12, 12, 36, 60].map((a, i) => <path key={a} d={`M 0 -640 Q ${Math.sin(rad(a)) * 60} ${-700 - Math.cos(rad(a)) * 20} ${Math.sin(rad(a)) * 120} ${-640 - Math.cos(rad(a)) * 90}`} fill="none" stroke="#d8b45a" strokeWidth={i % 2 ? 12 : 16} strokeLinecap="round" />)}
      <circle cx={0} cy={-640} r={14} fill="#d8b45a" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ---------- the land ----------
const Field: React.FC<{t: number; horizon?: number; fog?: number}> = ({t, horizon = 1020, fog = 1}) => (
  <g>
    <defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9c1ad" /><stop offset="1" stopColor="#ece2c8" /></linearGradient></defs>
    <rect x={-200} y={0} width={1480} height={1920} fill="url(#dawn)" />
    <path d={`M -200 ${horizon - 60} Q 120 ${horizon - 220} 360 ${horizon - 90} Q 560 ${horizon - 200} 760 ${horizon - 80} Q 980 ${horizon - 230} 1280 ${horizon - 70} V 1920 H -200 Z`} fill="#8e9a7e" opacity={0.75} />
    <path d={`M -200 ${horizon} Q 260 ${horizon - 110} 540 ${horizon - 20} Q 840 ${horizon - 120} 1280 ${horizon - 10} V 1920 H -200 Z`} fill="#a9a77d" />
    <rect x={-200} y={horizon + 40} width={1480} height={1920} fill="#b8a77a" />
    {[0, 1, 2].map(i => <ellipse key={i} cx={((i * 430 + t * 30) % 1500) - 200} cy={horizon - 40 + i * 30} rx={420} ry={44} fill="#f5efe0" opacity={0.55 * fog} />)}
  </g>
);
const Speed: React.FC<{t: number; y0: number; y1: number; n?: number}> = ({t, y0, y1, n = 9}) => (
  <g stroke="#fbf6ea" strokeWidth={7} strokeLinecap="round" opacity={0.8}>{Array.from({length: n}).map((_, i) => { const y = lerp(y0, y1, (i + 0.5) / n), x = ((i * 271 + t * 1800) % 1500) - 200; return <line key={i} x1={x} y1={y} x2={x - 160 - (i % 3) * 60} y2={y} />; })}</g>
);
const Dust: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => (
  <g opacity={clamp(1 - prog(t, a + 0.6, 1.2))}>{[0, 1, 2, 3].map(i => { const p = prog(t, a + i * 0.12, 0.9); return <circle key={i} cx={x - i * 46 - p * 60} cy={y - p * 30} r={30 + p * 40} fill="#d9c9a2" opacity={0.7 * (1 - p)} />; })}</g>
);
const Curtain: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-200} y={y} width={1480} height={300} fill="#f6f1e3" {...S({strokeWidth: 5})} />
    <rect x={-200} y={y + 40} width={1480} height={22} fill="#2a2420" /><rect x={-200} y={y + 240} width={1480} height={22} fill="#2a2420" />
    {[-60, 230, 520, 810, 1100].map(x => <g key={x} transform={`translate(${x} ${y + 150})`}><Aoi r={56} /></g>)}
    {[-120, 380, 880].map(x => <line key={x} x1={x} y1={y - 60} x2={x} y2={y + 320} stroke="#4a3a2a" strokeWidth={14} />)}
  </g>
);
const GoldFan: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-640} stroke="#4a3a2a" strokeWidth={14} />
    <path d="M 0 -560 L -150 -720 A 210 210 0 0 1 150 -720 Z" fill="#e5b63c" {...S({strokeWidth: 6})} />
    {[-110, -55, 0, 55, 110].map(dx => <line key={dx} x1={0} y1={-560} x2={dx * 1.3} y2={-760 + Math.abs(dx) * 0.35} stroke="#b3862a" strokeWidth={4} />)}
  </g>
);

// ---------- the pictures ----------
const L0 = 0, L1 = 1;
const shots: Shot[] = [
  // 1. 戦場に残ったのは: Yoshihiro from the first frame; behind him the West runs off, its banners down
  {a: 0, draw: (t, v) => (
    <g>
      <Field t={t} horizon={1000} />
      {[[120, 1130, -64], [930, 1150, 60], [380, 1170, -80]].map(([x, y, r], i) => <Nobori key={i} x={x} y={y} h={300} s={0.7} team="west" rot={r} />)}
      {[0, 1, 2, 3, 4, 5].map(i => <Ashigaru key={'w' + i} id={'w' + i} x={980 - i * 170 - t * 260} y={1110 + (i % 2) * 40} s={0.42} flip team="west" t={t} run={1} lean={-10} spear={-70} />)}
      <Nobori x={130} y={1640} h={900} s={1} sway={Math.sin(t * 3) * 10} />
      <Nobori x={830} y={1640} h={880} s={1} sway={Math.sin(t * 3 + 1) * 10} />
      <Yoshihiro x={540} y={2000} s={1.62} t={t} mood="stern" look={v < 0.6 ? 7 : -5} />
    </g>
  )},
  // 2. 島津の兵、千五百だけ: his men in rows under the crest
  {a: T.at(L0, '島津の兵、'), draw: (t, v) => (
    <g>
      <Field t={t} horizon={900} />
      {[0, 1, 2, 3, 4].map(i => <Nobori key={'n' + i} x={30 + i * 250} y={1180} h={560} s={0.8} sway={Math.sin(t * 3 + i) * 8} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <Ashigaru key={'r1' + i} id={'r1' + i} x={40 + i * 145} y={1150} s={0.55} t={t} spear={-6} />)}
      {[0, 1, 2, 3, 4, 5, 6].map(i => <Ashigaru key={'r2' + i} id={'r2' + i} x={80 + i * 160} y={1360} s={0.75} t={t} spear={-6} />)}
      {[0, 1, 2, 3, 4, 5].map(i => <Ashigaru key={'r3' + i} id={'r3' + i} x={60 + i * 195} y={1640} s={1.0} t={t} spear={-6} />)}
      <Stamp t={t} text="1500" x={760} y={700} size={110} a={T.at(L0, '千五百')} rot={-8} />
    </g>
  )},
  // 3. まわりは: blue banners and spears close in from every side round the small Shimazu band
  {a: T.at(L0, 'まわりは'), draw: (t, v) => {
    const k = easeInOut(clamp(v / 0.8));
    const ring = Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2; const r = lerp(620, 330, k); return {x: 540 + Math.cos(a) * r, y: 1130 + Math.sin(a) * r * 0.5, i}; });
    return (
      <g>
        <Field t={t} horizon={760} />
        <ellipse cx={540} cy={1130} rx={lerp(400, 250, k)} ry={lerp(200, 125, k)} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="30 20" opacity={k} />
        {ring.filter(r => r.y < 1130).map(r => <Nobori key={'b' + r.i} x={r.x} y={r.y + 40} h={300} s={0.7} team="east" />)}
        {ring.filter(r => r.y < 1130).map(r => <Ashigaru key={'e' + r.i} id={'e' + r.i} x={r.x + 30} y={r.y + 50} s={0.55} team="east" t={t} flip={r.x > 540} spear={r.x > 540 ? -50 : 50} />)}
        {[0, 1, 2].map(i => <Nobori key={'n' + i} x={470 + i * 70} y={1150} h={300} s={0.55} />)}
        {[0, 1, 2].map(i => <Ashigaru key={'s' + i} id={'s' + i} x={480 + i * 60} y={1170} s={0.45} t={t} />)}
        {ring.filter(r => r.y >= 1130).map(r => <Nobori key={'f' + r.i} x={r.x} y={r.y + 60} h={360} s={0.85} team="east" />)}
        {ring.filter(r => r.y >= 1130).map(r => <Ashigaru key={'g' + r.i} id={'g' + r.i} x={r.x + 30} y={r.y + 80} s={0.75} team="east" t={t} flip={r.x > 540} spear={r.x > 540 ? -50 : 50} />)}
      </g>
    );
  }},
  // 4. すべて敵: his face, spears pointing in from both sides
  {a: T.at(L0, 'すべて敵'), draw: (t, v) => {
    const k = easeOut(clamp(v / 0.6));
    return (
      <g>
        <Field t={t} horizon={1200} fog={0.5} />
        <Yoshihiro x={540} y={2240} s={2.3} t={t} mood="grim" look={Math.sin(v * 6) * 6} />
        {[0, 1, 2].map(i => <g key={'l' + i} transform={`translate(${lerp(-420, -80, k)} ${760 + i * 210}) rotate(${-6 + i * 6})`}><line x1={0} y1={0} x2={380} y2={0} stroke="#5a4632" strokeWidth={12} /><path d="M 380 -12 L 440 0 L 380 12 Z" fill="#d9dde2" stroke={INK} strokeWidth={4} /></g>)}
        {[0, 1, 2].map(i => <g key={'r' + i} transform={`translate(${lerp(1500, 1160, k)} ${700 + i * 230}) rotate(${186 - i * 6})`}><line x1={0} y1={0} x2={380} y2={0} stroke="#5a4632" strokeWidth={12} /><path d="M 380 -12 L 440 0 L 380 12 Z" fill="#d9dde2" stroke={INK} strokeWidth={4} /></g>)}
        <g transform={`translate(${lerp(-60, 60, k)} 600)`}><Nobori x={0} y={1000} h={700} team="east" /></g>
        <g transform={`translate(${lerp(1080, 900, k)} 600)`}><Nobori x={0} y={1000} h={700} team="east" /></g>
      </g>
    );
  }},
  // 5. 島津の兵は: he raises his war fan and shouts the order
  {a: T.s(L1), draw: (t, v) => {
    const up = easeOut(clamp(v / 0.35));
    return (
      <g>
        <Field t={t} horizon={1080} />
        {[0, 1, 2, 3].map(i => <Nobori key={i} x={60 + i * 300} y={1500} h={760} s={0.95} sway={Math.sin(t * 4 + i) * 12} />)}
        {[0, 1].map(i => <Ashigaru key={i} id={'r' + i} x={150 + i * 780} y={1690} s={1.15} flip={i === 1} t={t} spear={lerp(-6, -40, up) * (i ? -1 : 1)} />)}
        <Yoshihiro x={540} y={1960} s={1.6} t={t} mood="shout" armR={[lerp(14, 150, up), lerp(10, 170, up)]} hold="gunbai" shake={v > 0.3 ? 3 : 0} />
      </g>
    );
  }},
  // 6. 逃げずに、前へ: the way back struck out, a big arrow forward; his men run forward
  {a: T.at(L1, '逃げずに'), draw: (t, v) => {
    const fwd = T.at(L1, '前へ');
    return (
      <g>
        <Field t={t} horizon={900} />
        <g opacity={t < fwd ? 1 : clamp(1 - prog(t, fwd, 0.3)) * 0.5 + 0.5}>
          <Arrow x1={470} y1={820} x2={150} y2={820} p={easeOut(clamp(v / 0.4))} c="#8a8274" w={22} />
          <text x={320} y={760} textAnchor="middle" fontFamily={MARK} fontSize={60} fill="#6b6356">退却</text>
          <XMark x={310} y={820} r={90} t={t} a={T.at(L1, '逃げずに') + 0.35} />
        </g>
        {t >= fwd && <Arrow x1={560} y1={820} x2={960} y2={820} p={easeOut(prog(t, fwd, 0.35))} c={RED} w={34} />}
        {t >= fwd && <text x={760} y={740} textAnchor="middle" fontFamily={MARK} fontSize={72} fill={RED} opacity={prog(t, fwd + 0.2, 0.2)}>前へ</text>}
        {[0, 1, 2, 3, 4].map(i => <Ashigaru key={i} id={'c' + i} x={150 + i * 170 + Math.max(0, t - fwd) * 260} y={1290 + (i % 2) * 70} s={0.8} t={t} run={t >= fwd ? 1 : 0} lean={t >= fwd ? 12 : 0} spear={t >= fwd ? 75 : -10} />)}
        <Yoshihiro x={300 + Math.max(0, t - fwd) * 220} y={1560} s={0.62} t={t} mood="shout" armR={[150, 160]} hold="gunbai" lean={t >= fwd ? 8 : 0} />
        {t >= fwd && <Dust x={260 + Math.max(0, t - fwd) * 260} y={1500} t={t} a={fwd} />}
      </g>
    );
  }},
  // 7. 家康の本陣の目の前を: Ieyasu's camp; the Shimazu rush across right in front of him
  {a: T.at(L1, '家康の本陣'), draw: (t, v) => {
    const pass = T.at(L1, '目の前を');
    return (
      <g>
        <rect x={-200} y={0} width={1480} height={1920} fill="#d7ccb0" />
        <Curtain y={620} />
        <GoldFan x={190} y={1220} s={0.9} />
        <Ieyasu x={640} y={1500} s={1.18} t={t} mood={t >= pass + 0.15 ? 'wow' : 'calm'} shake={t >= pass + 0.15 ? 4 : 0} look={t >= pass ? -6 : 0} />
        <rect x={-200} y={1380} width={1480} height={540} fill="#b8a77a" />
        {t >= pass - 0.25 && [0, 1, 2, 3, 4, 5].map(i => <Ashigaru key={i} id={'p' + i} x={-300 + i * 170 + (t - pass + 0.25) * 900} y={1560 + (i % 2) * 60} s={0.95} t={t} run={1} lean={14} spear={78} />)}
        {t >= pass - 0.25 && <Speed t={t} y0={1420} y1={1660} />}
      </g>
    );
  }},
  // 8. 駆け抜けます: out through the enemy, dust behind them
  {a: T.at(L1, '駆け抜け'), draw: (t, v) => (
    <g>
      <Field t={t} horizon={980} />
      {[0, 1, 2].map(i => <Nobori key={'e' + i} x={-40 + i * 120 - v * 120} y={1180} h={360} s={0.7} team="east" rot={-12} />)}
      {[0, 1, 2, 3].map(i => <Ashigaru key={i} id={'x' + i} x={120 + i * 150 + v * 300} y={1330 + (i % 2) * 60} s={0.8} t={t} run={1} lean={14} spear={78} />)}
      <Nobori x={760 + v * 300} y={1440} h={620} s={0.9} rot={10} sway={Math.sin(t * 6) * 10} />
      <Yoshihiro x={700 + v * 300} y={1600} s={0.7} t={t} mood="shout" armR={[150, 160]} hold="gunbai" lean={10} />
      <Dust x={300 + v * 300} y={1480} t={t} a={T.at(L1, '駆け抜け')} />
      <Speed t={t} y0={1250} y1={1550} n={7} />
      <Stamp t={t} text="敵中突破" x={540} y={760} size={110} a={T.at(L1, '駆け抜け') + 0.2} rot={-6} />
    </g>
  )},
];

const words = (t: number) => {
  const turn = T.at(L0, 'まわりは') - 0.05;
  return (
    <g>
      {t < T.s(L1) - 0.08 && <Tag t={t} text="1600年・関ヶ原" a={0} />}
      {t < turn && <g>
        <Label t={t} text="戦場に残ったのは" x={540} y={300} size={60} a={0} b={T.to(L0, '残ったのは')} />
        <Label t={t} text="{島津の兵、1500}だけ" x={540} y={440} size={68} a={T.at(L0, '島津の兵、')} b={T.to(L0, '千五百だけ')} bold font={MARK} />
      </g>}
      {t >= turn && t < T.s(L1) - 0.08 && <Label t={t} text="まわりは{すべて敵}" x={540} y={400} size={76} a={turn} b={T.e(L0)} bold font={MARK} />}
      {t >= T.s(L1) - 0.08 && <g>
        <Label t={t} text="{逃げずに、前へ}" x={540} y={300} size={70} a={T.s(L1)} b={T.to(L1, '前へ')} bold font={MARK} />
        {t >= T.at(L1, '家康の本陣') - 0.1 && <Label t={t} text="{家康の本陣}の目の前を" x={540} y={440} size={62} a={T.at(L1, '家康の本陣')} b={T.to(L1, '目の前を')} />}
      </g>}
    </g>
  );
};

export const SengokuThu: React.FC = () => <Movie shots={shots} words={words} credit="VOICEVOX:青山龍星" end={T.e(L1)} />;
void W; void HAND; void pop;
