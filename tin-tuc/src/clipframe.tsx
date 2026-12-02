// Khung "cảnh quay ở trên, tiêu đề ở dưới" (chủ kênh, 1/12/2026: giữ bố cục của video mẫu, đổi sang khung của mình,
// màu đậm hơn): đầu bản tin đen, cảnh quay chuyển động 1080×762 (hoặc ảnh tĩnh tiến lại chậm), nhãn địa điểm ở góc trên,
// phụ đề kiểu テロップ ở chân cảnh quay, vạch đỏ, nhãn 「社会｜数字で読むニュース」, tiêu đề to đứng yên trên giấy kem.
// Video đầu: `bakurocho` (bản 2), rồi `bakurocho2`.
import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from './fonts';
import { FPS, Time } from './time';
import { C, SANS, SERIF } from './kit';

const F = (sec: number) => Math.round(sec * FPS);

/** Vùng cảnh quay. */
export const V = { y: 232, h: 762 };

/** Một cảnh: `clip` = tên một đoạn trong `clips` (chậm lại khi đoạn ngắn hơn chỗ của nó), hoặc `still` = ảnh
 * `public/images/<still>.jpg`. `side` = phía của nhãn địa điểm (phải nếu không ghi). */
export type ClipShot = { from: number; to: number; badge: string; side?: 'left' | 'right' } & (
  | { clip: string; rate?: number }
  | { still: string; focus?: [number, number]; zoom?: [number, number] }
);

const Footage: React.FC<{ shot: ClipShot; dur: number; foot: string; clips: Record<string, readonly [number, number]> }> = ({ shot, dur, foot, clips }) => {
  const f = useCurrentFrame();
  if ('clip' in shot) {
    const [a, b] = clips[shot.clip];
    const rate = shot.rate ?? Math.min(1, Math.max(0.5, (b - a) / (dur / FPS)));
    return (
      <OffthreadVideo src={staticFile(foot)} startFrom={F(a)} playbackRate={rate} muted
        style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: V.h, objectFit: 'cover' }} />
    );
  }
  const [z0, z1] = shot.zoom ?? [1.04, 1.2];
  const z = interpolate(f, [0, dur], [z0, z1]);
  const [x, y] = shot.focus ?? [0.5, 0.5];
  return (
    <Img src={staticFile(`images/${shot.still}.jpg`)}
      style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: V.h, objectFit: 'cover', objectPosition: `${x * 100}% ${y * 100}%`, transform: `scale(${z})`, transformOrigin: `${x * 100}% ${y * 100}%`, filter: 'saturate(1.3) contrast(1.08)' }} />
  );
};

/** Nhãn địa điểm ở góc trên của cảnh quay. */
const Badge: React.FC<{ text: string; side?: 'left' | 'right' }> = ({ text, side = 'right' }) => (
  <div style={{ position: 'absolute', [side]: 18, top: V.y + 96, height: 62, display: 'flex', alignItems: 'stretch', boxShadow: '0 4px 0 rgba(0,0,0,0.35)' }}>
    <div style={{ width: 12, background: C.red }} />
    <div style={{ background: 'rgba(22,20,18,0.88)', padding: '0 22px', display: 'flex', alignItems: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, color: '#fff', letterSpacing: 1, whiteSpace: 'nowrap', minWidth: 300, justifyContent: 'center' }}>
      {text}
    </div>
  </div>
);

/** Phụ đề kiểu テロップ ở chân cảnh quay: chữ trắng viền đen, từ khóa vàng, sáng lên theo giọng đọc. */
const Telop: React.FC<{ time: Time; hot: string[] }> = ({ time, hot: HOT }) => {
  const t = useCurrentFrame() / FPS;
  const { chunks, LINES } = time;
  let cur = -1;
  for (let i = 0; i < chunks.length; i++) {
    const next = chunks[i + 1];
    if (t >= chunks[i].start - 0.05 && t < (next ? next.start - 0.05 : chunks[i].end + 3)) cur = i;
  }
  if (cur < 0) return null;
  const c = chunks[cur];
  const line = LINES[c.li];
  const hot = new Set<number>();
  for (const w of HOT) {
    let k = c.text.indexOf(w);
    while (k >= 0) {
      for (let j = 0; j < w.length; j++) hot.add(k + j);
      k = c.text.indexOf(w, k + 1);
    }
  }
  return (
    <div style={{ position: 'absolute', left: 30, width: 1020, top: V.y + V.h - 150, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: c.text.length > 34 ? 44 : c.text.length > 17 ? 52 : 60, lineHeight: 1.25 }}>
      <div>
        {[...c.text].map((ch, i) => {
          const said = t >= line.start + line.chars[c.b + i][0];
          return (
            <span key={i} style={{ color: said ? (hot.has(i) ? '#ffd23f' : '#fff') : '#d9d2c4', WebkitTextStroke: '12px #161412', paintOrder: 'stroke fill' }}>{ch}</span>
          );
        })}
      </div>
    </div>
  );
};

const Header: React.FC<{ date: string }> = ({ date }) => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: V.y, background: C.ink }} />
      <div style={{ position: 'absolute', left: 40, top: 150, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 32, color: '#fff', background: C.red, padding: '2px 14px 6px', letterSpacing: 2 }}>NEWS</span>
        <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 36, color: '#fff', letterSpacing: 2 }}>数字で読むニュース</span>
      </div>
      <div style={{ position: 'absolute', right: 40, top: 158, display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: '#e6ddcd' }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: blink ? '#ff3b30' : '#5a1512' }} />
        {date}
      </div>
    </>
  );
};

/** Tiêu đề lớn đứng yên dưới cảnh quay: mỗi phần tử một dòng, `{…}` tô đỏ. */
const Title: React.FC<{ headline: string[]; sources: string; tag: string }> = ({ headline, sources, tag }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: V.y + V.h, width: 1080, height: 10, background: C.red }} />
    <div style={{ position: 'absolute', left: 40, top: V.y + V.h + 46, display: 'flex', alignItems: 'stretch', height: 66, boxShadow: `6px 6px 0 ${C.ink}` }}>
      <span style={{ background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 36, padding: '0 22px', display: 'flex', alignItems: 'center', letterSpacing: 4 }}>{tag}</span>
      <span style={{ background: C.ink, color: '#fff', fontFamily: SERIF, fontWeight: 900, fontSize: 34, padding: '0 26px', display: 'flex', alignItems: 'center', letterSpacing: 2 }}>数字で読むニュース</span>
    </div>
    <div style={{ position: 'absolute', left: 48, right: 48, top: V.y + V.h + 145, fontFamily: SERIF, fontWeight: 900, fontSize: 60, lineHeight: 1.4, color: C.ink }}>
      {headline.map((row, r) => (
        <div key={r} style={{ whiteSpace: 'nowrap' }}>
          {row.split(/(\{[^}]*\})/).filter(Boolean).map((part, i) => (
            <span key={i} style={{ color: part.startsWith('{') ? C.red : C.ink }}>{part.startsWith('{') ? part.slice(1, -1) : part}</span>
          ))}
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 48, right: 48, top: V.y + V.h + 590, fontFamily: SANS, fontWeight: 500, fontSize: 24, color: C.grey }}>{sources}</div>
  </>
);

export const ClipFrame: React.FC<{
  time: Time; shots: ClipShot[]; foot: string; clips: Record<string, readonly [number, number]>;
  headline: string[]; sources: string; hot: string[]; date: string; tag?: string;
}> = ({ time, shots, foot, clips, headline, sources, hot, date, tag = '社会' }) => {
  useFonts(time.LINES.map((l) => l.text).join('') + headline.join('') + sources + shots.map((x) => x.badge).join('') + 'NEWS数字で読むニュース' + tag + date);
  const span = (x: ClipShot) => {
    const from = F(x.from);
    return { from, dur: Math.max(1, F(Math.min(x.to, time.DURATION + 1)) - from) };
  };
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {/* giấy: vân rất nhẹ cho đỡ phẳng */}
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(22,20,18,0.05) 1.2px, transparent 1.3px)', backgroundSize: '14px 14px' }} />
      <div style={{ position: 'absolute', left: 0, top: V.y, width: 1080, height: V.h, overflow: 'hidden', background: '#000' }}>
        {shots.map((x, i) => {
          const { from, dur } = span(x);
          return (
            <Sequence key={i} from={from} durationInFrames={dur} layout="none">
              <Footage shot={x} dur={dur} foot={foot} clips={clips} />
            </Sequence>
          );
        })}
        {/* chân cảnh quay tối dần cho phụ đề dễ đọc */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 230, background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.55))' }} />
      </div>
      {shots.map((x, i) => {
        const { from, dur } = span(x);
        return (
          <Sequence key={`b${i}`} from={from} durationInFrames={dur} layout="none">
            <Badge text={x.badge} side={x.side} />
          </Sequence>
        );
      })}
      <Header date={date} />
      <Telop time={time} hot={hot} />
      <Title headline={headline} sources={sources} tag={tag} />
    </AbsoluteFill>
  );
};
