// The photo frame of channel 8's job kind (stopped on 9/12/2026; 9/12/2026, the first trial with searched pictures in place of drawings): the picture
// fills the screen and drifts slowly (a push towards its `focus`, or a slow pan), a dark veil keeps the words legible,
// and the voice's words stand big in the middle, one phrase at a time, keywords in yellow. No other text on screen
// (the voice and the picture credits are in the caption and in credits.txt, as the owner wants for full-screen frames).
// The phrases and their rows are data: src/timings/<story>.rows.json, made from the voice's timing.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, continueRender, delayRender} from 'remotion';
import {useEffect, useState} from 'react';

export type Photo = {
  a: number;                 // when it comes in (seconds of the voice)
  src: string;               // a file under public/
  focus?: [number, number];  // the point kept in view, 0–1 of the picture (default the middle)
  zoom?: [number, number];   // the scale at the start and at the end (default 1.04 → 1.16)
  pan?: [number, number];    // a slow sideways drift, in pixels of the frame, start → end (default none)
  veil?: number;             // how dark the whole picture is made, 0–1 (default 0.34)
  fit?: 'contain';           // shown whole across the width, high on the screen, over a blurred copy of itself
                             // (a family photo or a group that the tall crop would cut through)
};
export type Phrase = {a: number; b: number; s: string; rows: string[]};

const SANS = '"Noto Sans CJK JP", sans-serif';
const YEL = '#ffd23f';
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => x * x * (3 - 2 * x);
const FADE = 0.35;

const Shot: React.FC<{p: Photo; t: number; end: number}> = ({p, t, end}) => {
  const k = ease(clamp((t - p.a) / Math.max(0.5, end - p.a)));
  const [z0, z1] = p.zoom ?? [1.04, 1.16];
  const z = z0 + (z1 - z0) * k;
  const [f0, f1] = p.focus ?? [0.5, 0.5];
  const dx = p.pan ? p.pan[0] + (p.pan[1] - p.pan[0]) * k : 0;
  if (p.fit === 'contain') return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(p.src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(34px) brightness(0.5)', transform: 'scale(1.15)'}} />
      <div style={{position: 'absolute', left: 0, top: 640, width: 1080, transform: `translateY(-50%) scale(${1 + 0.07 * k})`, transformOrigin: `${f0 * 100}% ${f1 * 100}%`}}>
        <Img src={staticFile(p.src)} style={{width: 1080, display: 'block', boxShadow: '0 18px 60px rgba(0,0,0,0.6)'}} />
      </div>
      <AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${(p.veil ?? 0.34) * 0.4})`}} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(p.src)} style={{
        width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${f0 * 100}% ${f1 * 100}%`,
        transform: `translateX(${dx}px) scale(${z})`, transformOrigin: `${f0 * 100}% ${f1 * 100}%`,
      }} />
      <AbsoluteFill style={{backgroundColor: `rgba(0,0,0,${p.veil ?? 0.34})`}} />
    </AbsoluteFill>
  );
};

// a row of words with its keywords coloured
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
    <text x={540} y={y} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={size}
      stroke="#08080b" strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke" fill="#fbfaf4">
      {parts.map((q, i) => <tspan key={i} fill={q.key ? YEL : '#fbfaf4'}>{q.s}</tspan>)}
    </text>
  );
};

export const PhotoVideo: React.FC<{photos: Photo[]; phrases: Phrase[]; total: number; keys: string[]; mid?: number}> = ({photos, phrases, total, keys, mid = 1150}) => {
  const t = useCurrentFrame() / 30;
  const [handle] = useState(() => delayRender('fonts and pictures'));
  useEffect(() => {
    const all: Promise<unknown>[] = [];
    document.fonts.forEach(f => { all.push(f.load().catch(() => null)); });
    Promise.all(all).then(() => document.fonts.ready).then(() => continueRender(handle));
  }, [handle]);
  let i = 0;
  photos.forEach((p, k) => { if (t >= p.a) i = k; });
  const endOf = (k: number) => (k + 1 < photos.length ? photos[k + 1].a + FADE : total);
  const fadeIn = i > 0 ? clamp((t - photos[i].a) / FADE) : 1;
  const ph = phrases.find(p => t >= p.a - 0.06 && t < p.b + 0.3) || null;
  const longest = ph ? Math.max(...ph.rows.map(r => [...r].length)) : 1;
  const size = Math.min(88, Math.floor(980 / longest));
  const gap = size * 1.32;
  const top = mid - ((ph ? ph.rows.length : 1) - 1) * gap / 2 + size * 0.35;
  const pop = ph ? clamp((t - ph.a + 0.06) / 0.14) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {fadeIn < 1 && <Shot p={photos[i - 1]} t={t} end={endOf(i - 1)} />}
      <AbsoluteFill style={{opacity: fadeIn}}><Shot p={photos[i]} t={t} end={endOf(i)} /></AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) ${(mid - 330) / 19.2}%, rgba(0,0,0,0.4) ${(mid - 160) / 19.2}%, rgba(0,0,0,0.4) ${(mid + 160) / 19.2}%, rgba(0,0,0,0) ${(mid + 330) / 19.2}%)`}} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {ph && (
          <g opacity={pop} transform={`translate(540 ${mid}) scale(${0.94 + 0.06 * ease(pop)}) translate(-540 ${-mid})`}>
            {ph.rows.map((r, k) => <Row key={k} s={r} y={top + k * gap} size={size} keys={keys} />)}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
