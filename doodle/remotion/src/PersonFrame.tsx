// The frame of a real person's story (a trial of 9/12/2026, after the owner's sample video of José Mujica,
// 「一国の大統領が給料を受け取らない「深すぎる」理由」): the picture fills the screen and drifts slowly, barely darkened;
// the title stands in a white card with black Mincho letters for the first line; then the voice's words come phrase by
// phrase a little under the middle, white Mincho with a soft dark glow, the words that matter in red with a white edge.
// A picture can be shown in black and white (`bw`, for the old days) or come in through a white flash (`flash`).
// The frame of channel 8, Chuyện người nổi tiếng thế giới, since 9/12/2026 (CLAUDE.md, first section). Built on
// src/PhotoFrame.tsx (the frame of the job kind, stopped on 9/12/2026): the same pictures, phrases and timing.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, continueRender, delayRender} from 'remotion';

export type Shot = {
  a: number;                 // when it comes in (seconds of the voice)
  src: string;               // a file under public/
  focus?: [number, number];  // the point kept in view, 0–1 of the picture (default the middle)
  zoom?: [number, number];   // the scale at the start and at the end (default 1.03 → 1.12)
  pan?: [number, number];    // a slow sideways drift, in pixels of the frame, start → end
  travel?: [[number, number], [number, number]];  // the point kept in view moves from the first to the second (in
                             // place of focus): a pan along a wide picture, kept wide (not cut to 9:16), or a rise
                             // or fall along a tall one (12/12/2026, channel 8's picture rule 5)
  veil?: number;             // how dark the picture is made, 0–1 (default 0.06)
  bw?: boolean;              // black and white
  flash?: boolean;           // comes in through a white flash
  textY?: number;            // where the words stand while this picture is on (default the frame's `mid`). Not to
                             // be used (owner, 9/12/2026, on the trial): the words keep one height on every picture,
                             // and a picture whose face would be under them is reframed or left out
};
export type Phrase = {a: number; b: number; s: string; rows: string[]};
// the title card: its rows, with {…} around the characters set smaller (「一国{の}大統領{が}」)
export type Title = {a: number; b: number; rows: string[]};

const MINCHO = '"Shippori Mincho B1", serif';
const RED = '#e3121b';
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => x * x * (3 - 2 * x);
const FADE = 0.35;

const Picture: React.FC<{p: Shot; t: number; end: number}> = ({p, t, end}) => {
  const k = ease(clamp((t - p.a) / Math.max(0.5, end - p.a)));
  const [z0, z1] = p.zoom ?? [1.03, 1.12];
  const z = z0 + (z1 - z0) * k;
  const [f0, f1] = p.travel
    ? [0, 1].map(j => p.travel![0][j] + (p.travel![1][j] - p.travel![0][j]) * k)
    : p.focus ?? [0.5, 0.5];
  const dx = p.pan ? p.pan[0] + (p.pan[1] - p.pan[0]) * k : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(p.src)} style={{
        width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${f0 * 100}% ${f1 * 100}%`,
        transform: `translateX(${dx}px) scale(${z})`, transformOrigin: `${f0 * 100}% ${f1 * 100}%`,
        filter: p.bw ? 'grayscale(1) contrast(1.08)' : undefined,
      }} />
      <AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${p.veil ?? 0.06})`}} />
    </AbsoluteFill>
  );
};

// a row of the title: {…} smaller
const TitleRow: React.FC<{s: string; y: number; size: number}> = ({s, y, size}) => {
  const parts = s.split(/(\{[^}]*\})/).filter(Boolean).map(q => q.startsWith('{') ? {s: q.slice(1, -1), small: true} : {s: q, small: false});
  return (
    <text x={540} y={y} textAnchor="middle" fontFamily={MINCHO} fontWeight={800} fontSize={size} fill="#111">
      {parts.map((q, i) => <tspan key={i} fontSize={q.small ? size * 0.68 : size}>{q.s}</tspan>)}
    </text>
  );
};

// a row of the words: white with a dark glow, the keys red with a white edge
const Row: React.FC<{s: string; y: number; size: number; keys: string[]}> = ({s, y, size, keys}) => {
  const parts: {s: string; key: boolean}[] = [];
  let rest = s;
  while (rest) {
    let at = -1, hit = '';
    keys.forEach(k => { const i = rest.indexOf(k); if (i >= 0 && (at < 0 || i < at)) { at = i; hit = k; } });
    if (at < 0) { parts.push({s: rest, key: false}); break; }
    if (at > 0) parts.push({s: rest.slice(0, at), key: false});
    parts.push({s: hit, key: true});
    rest = rest.slice(at + hit.length);
  }
  return (
    <text x={540} y={y} textAnchor="middle" fontFamily={MINCHO} fontWeight={800} fontSize={size}
      strokeLinejoin="round" paintOrder="stroke" filter="url(#glow)">
      {parts.map((q, i) => q.key
        ? <tspan key={i} fill={RED} stroke="#fff" strokeWidth={size * 0.1}>{q.s}</tspan>
        : <tspan key={i} fill="#fff" stroke="#1a1a1a" strokeWidth={size * 0.05}>{q.s}</tspan>)}
    </text>
  );
};

export const PersonVideo: React.FC<{shots: Shot[]; phrases: Phrase[]; title?: Title; total: number; keys: string[]; mid?: number}> = (
  {shots, phrases, title, total, keys, mid = 1190}) => {
  const t = useCurrentFrame() / 30;
  const [handle] = useState(() => delayRender('the Mincho typeface'));
  useEffect(() => {
    const face = new FontFace('Shippori Mincho B1', `url(${staticFile('fonts/ShipporiMinchoB1-ExtraBold.ttf')})`, {weight: '800'});
    face.load().then(f => { document.fonts.add(f); return document.fonts.ready; })
      .then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);

  let i = 0;
  shots.forEach((p, k) => { if (t >= p.a) i = k; });
  const endOf = (k: number) => (k + 1 < shots.length ? shots[k + 1].a + FADE : total);
  const cur = shots[i];
  const fadeIn = i > 0 && !cur.flash ? clamp((t - cur.a) / FADE) : 1;
  // the white flash: up in 0.25 s before the picture, down in 0.5 s after it
  const next = shots[i + 1];
  const white = Math.max(
    cur.flash ? 1 - clamp((t - cur.a) / 0.5) : 0,
    next?.flash ? clamp((t - (next.a - 0.25)) / 0.25) : 0,
  );

  const showTitle = title && t < title.b + 0.25;
  const titleOn = title ? clamp((t - title.a + 0.05) / 0.2) * (1 - clamp((t - title.b) / 0.25)) : 0;
  const ph = phrases.find(p => (!title || p.a >= title.b - 0.05) && t >= p.a - 0.06 && t < p.b + 0.3) || null;
  let under = 0;             // the picture on when the phrase began gives the height of its words
  shots.forEach((p, k) => { if (ph && ph.a + 0.01 >= p.a) under = k; });
  const y = (ph && shots[under].textY) || mid;
  const longest = ph ? Math.max(...ph.rows.map(r => [...r].length)) : 1;
  const size = Math.min(68, Math.floor(900 / longest));
  const gap = size * 1.42;
  const top = y - ((ph ? ph.rows.length : 1) - 1) * gap / 2 + size * 0.35;
  const pop = ph ? clamp((t - ph.a + 0.06) / 0.16) : 0;

  const tSize = 76, tGap = tSize * 1.5;
  const tRows = title ? title.rows.length : 0;
  const tH = tRows * tGap + 70;
  const tTop = 960 - tH / 2;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {fadeIn < 1 && <Picture p={shots[i - 1]} t={t} end={endOf(i - 1)} />}
      <AbsoluteFill style={{opacity: fadeIn}}><Picture p={cur} t={t} end={endOf(i)} /></AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="glow" x="-10%" y="-60%" width="120%" height="220%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={3} result="thick" />
            <feGaussianBlur in="thick" stdDeviation={9} result="soft" />
            <feFlood floodColor="#000" floodOpacity={0.8} />
            <feComposite in2="soft" operator="in" result="shade" />
            <feMerge><feMergeNode in="shade" /><feMergeNode in="shade" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {showTitle && (
          <g opacity={titleOn}>
            <rect x={130} y={tTop} width={820} height={tH} fill="rgba(255,255,255,0.88)" />
            {title!.rows.map((r, k) => <TitleRow key={k} s={r} y={tTop + 35 + tGap * k + tGap * 0.68} size={tSize} />)}
          </g>
        )}
        {ph && (
          <g opacity={pop} transform={`translate(540 ${y}) scale(${0.96 + 0.04 * ease(pop)}) translate(-540 ${-y})`}>
            {ph.rows.map((r, k) => <Row key={k} s={r} y={top + k * gap} size={size} keys={keys} />)}
          </g>
        )}
      </svg>
      {white > 0 && <AbsoluteFill style={{backgroundColor: '#fff', opacity: white * 0.92}} />}
    </AbsoluteFill>
  );
};
