// The lay-out of the psychology channel (channel 14 of japan-news-video-factory), shared by its videos after the
// first (src/Kokoro.tsx has its own copy): a dark page, the channel line with a short red rule, the title in two big
// rows, the picture 16:9 across the middle (1080 × 608 from y 700) with the chapter at its corner and the words at its
// foot phrase by phrase, the chips of the points under it, the lower third empty for the apps' buttons.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {useEffect, useState} from 'react';
import '@fontsource/klee-one/600.css';
import {W, H, Timing} from './kit';
import {ArtDefs, SW, SH, RED, clamp, prog, lerp, ease, tw} from './KokoroArt';

export type V3 = [number, number, number];
export type PShot = {a: number; chapter: string; cam?: [V3, V3]; draw: (t: number) => React.ReactNode};

const BG = '#111319';
const SANS = '"Noto Sans CJK JP", "Zen Maru Gothic", sans-serif';
const SERIF = '"Noto Serif CJK JP", serif';
const SY = 700;

type Phrase = {a: number; b: number; s: string};
// the words of the voice, one phrase at a time (cut at 、 and 。, a piece of four characters or fewer joins the next)
export const phrasesOf = (tm: Timing): Phrase[] => {
  const out: Phrase[] = [];
  tm.lines.forEach((line) => {
    const chars = [...line.text];
    let from = 0, depth = 0;
    chars.forEach((ch, i) => {
      if (ch === '「') depth++;
      if (ch === '」') depth--;
      if (ch === '、' || ch === '。' || i === chars.length - 1) {
        const s = chars.slice(from, i + 1).join('').replace(/[、。]$/, '');
        if (s) out.push({a: line.start + line.chars[from][0], b: line.start + line.chars[i][1], s});
        from = i + 1;
      }
    });
  });
  for (let i = out.length - 2; i >= 0; i--) {
    if ([...out[i].s].length <= 4 && out[i + 1].a - out[i].b < 0.4) { out[i + 1] = {a: out[i].a, b: out[i + 1].b, s: out[i].s + '、' + out[i + 1].s}; out.splice(i, 1); }
  }
  return out;
};

const camOf = (c: V3) => {
  const z = c[2], x = clamp(c[0], 540 / z, SW - 540 / z), y = clamp(c[1], 304 / z, SH - 304 / z);
  return `translate(540 304) scale(${z}) translate(${-x} ${-y})`;
};
const Picture: React.FC<{shots: PShot[]; i: number; t: number; total: number}> = ({shots, i, t, total}) => {
  const s = shots[i], end = i + 1 < shots.length ? shots[i + 1].a : total;
  const p = ease(clamp((t - s.a) / Math.max(0.5, end - s.a)));
  const c: V3 = s.cam ? [lerp(s.cam[0][0], s.cam[1][0], p), lerp(s.cam[0][1], s.cam[1][1], p), lerp(s.cam[0][2], s.cam[1][2], p)] : [540, 304, 1];
  return <g transform={camOf(c)}>{s.draw(t)}</g>;
};

export const PsyVideo: React.FC<{
  shots: PShot[]; timing: Timing; total: number; channel: string; title: [string, string, string]; titleSize?: number;
  chips: string[]; chip: (t: number) => number; creditAt: number; credit: string;
}> = ({shots, timing, total, channel, title, titleSize = 84, chips, chip, creditAt, credit}) => {
  const t = useCurrentFrame() / 30;
  const [handle] = useState(() => delayRender('fonts'));
  const [phrases] = useState(() => phrasesOf(timing));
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
  const n = chip(t), gap = 12, cw = (960 - gap * (chips.length - 1)) / chips.length;
  const chW = tw(cur.chapter, 28) + 34;
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <ArtDefs />
        <rect width={W} height={H} fill={BG} />
        <text x={60} y={300} fontFamily={SANS} fontWeight={400} fontSize={34} fill="#9c9ca6">{channel}</text>
        <rect x={60} y={322} width={60} height={7} fill={RED} />
        <text x={60} y={455} fontFamily={SANS} fontWeight={700} fontSize={titleSize} fill="#fbfaf4">{title[0]}</text>
        <text x={60} y={568} fontFamily={SANS} fontWeight={700} fontSize={titleSize} fill="#fbfaf4">{title[1]}<tspan fill="#e8383d">{title[2]}</tspan></text>
        <defs><clipPath id="stage"><rect x={0} y={SY} width={SW} height={SH} /></clipPath>
          <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.66" /></linearGradient></defs>
        <g clipPath="url(#stage)">
          <g transform={`translate(0 ${SY})`}>
            {fadeIn < 1 && i > 0 && <Picture shots={shots} i={i - 1} t={t} total={total} />}
            <g opacity={fadeIn}><Picture shots={shots} i={i} t={t} total={total} /></g>
            <rect width={SW} height={SH} fill="url(#foot)" />
            <rect x={14} y={14} width={chW} height={44} rx={6} fill="#0b0d14" opacity={0.72} />
            <text x={31} y={45} fontFamily={SERIF} fontWeight={700} fontSize={28} fill="#f4f1ea">{cur.chapter}</text>
            {ph && <text x={SW / 2} y={SH - 34} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={Math.min(50, 1010 / [...ph.s].length)} fill="#fbfaf4" stroke="#0b0b0f" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - ph.a + 0.05) / 0.12)}>{ph.s}</text>}
          </g>
        </g>
        <rect x={0} y={SY} width={SW} height={SH} fill="none" stroke="#2a2d38" strokeWidth={2} />
        {chips.map((label, k) => (
          <g key={label} transform={`translate(${60 + k * (cw + gap)} 1376)`}>
            <rect width={cw} height={56} rx={28} fill={n === k + 1 ? RED : 'none'} stroke={n >= k + 1 ? RED : '#4a4d5a'} strokeWidth={3} />
            <text x={cw / 2} y={37} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={Math.min(27, (cw - 18) / Math.max(1, [...label].length))} fill={n === k + 1 ? '#fff' : n > k + 1 ? '#e8686a' : '#6d7080'}>{label}</text>
          </g>
        ))}
        {t > creditAt && <text x={W / 2} y={1500} textAnchor="middle" fontFamily={SANS} fontSize={28} fill="#6d7080" opacity={prog(t, creditAt, 0.5)}>{credit}</text>}
      </svg>
    </AbsoluteFill>
  );
};
