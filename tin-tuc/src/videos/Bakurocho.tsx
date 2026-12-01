// JR馬喰町駅で19歳女子大学生が突き落とされ死亡（2026年11月30日夕方）— kênh 11 Tin xã hội, phiếu #33.
//
// Bản 2 (chủ kênh, 1/12/2026, gửi một video tiếng Việt về cùng vụ: "làm như thế này đc ko, chuyển thành khung nhật, che
// tên kênh đi", chọn "giữ bố cục, đổi sang Nhật", rồi "cho màu đậm hơn, và cái phần khung xanh đổi thành của mình nhé,
// vẫn giữ bố cục đấy"): cảnh quay chuyển động chạy ở trên (1080×762, như video nguồn), tiêu đề to đứng yên ở dưới,
// nhưng là khung của mình: đầu bản tin đen, giấy kem, chữ đen đỏ của 「数字で読むニュース」. Cảnh quay lấy từ video
// chủ kênh gửi (public/clips/bakurocho/foot.mp4: cắt vùng hình, xoá chữ TruongThonJP bằng delogo, màu đậm hơn); nhãn
// địa điểm ở góc trên phải phủ đúng chỗ chữ ấy. Chỉ dùng các đoạn không thấy mặt người (sân ga, tàu, biển ga, lưng
// cảnh sát, chân người đi); không dùng đoạn phóng viên, ảnh chụp bài báo, đoạn có chữ 「20代くらいの女性」.
// Bản 1 (khung mẩu báo, ảnh tĩnh) nằm trong lịch sử git. Không nêu tên nạn nhân và nghi phạm.
import React from 'react';
import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from '../fonts';
import { FPS, makeTime } from '../time';
import timing from './bakurocho.timing.json';
import { C, SANS, SERIF } from '../kit';

const time = makeTime(timing);
const { s, at, chunks, LINES, DURATION } = time;
const F = (sec: number) => Math.round(sec * FPS);

/** Vùng cảnh quay: đúng chỗ của video nguồn. */
const V = { y: 232, h: 762 };
const FOOT = 'clips/bakurocho/foot.mp4';

/** Các đoạn của video nguồn dùng được (giây trong foot.mp4). */
const CLIP = {
  sign: [64.1, 66.9],      // biển 馬喰町駅 (ngang)
  arrive: [0.15, 1.45],    // tàu vào sân ga
  pass: [1.5, 3.74],       // tàu chạy sát vạch vàng
  police: [3.85, 5.95],    // lưng cảnh sát điều tra ở cầu thang
  signv: [6.05, 7.45],     // biển ga dọc, buổi tối
  arrive2: [20.62, 21.95],
  pass2: [22.0, 24.2],
  police2: [31.6, 33.9],   // lưng cảnh sát điều tra
  stairs: [38.0, 40.3],    // cầu thang vắng
  crowd: [40.4, 43.7],     // chân và lưng người trên sân ga
  arrive3: [50.25, 51.45],
  pass3: [51.5, 54.35],
  tunnel: [54.4, 56.95],   // tàu ra khỏi đường hầm
} as const;
type ClipName = keyof typeof CLIP;

type Shot = { from: number; to: number; badge: string } & ({ clip: ClipName; rate?: number } | { still: string; focus?: [number, number] });

const SHOTS: Shot[] = [
  // ── Hook: cảnh quay thật từ khung hình đầu ──
  { from: 0, to: at(0, '19歳'), clip: 'sign', badge: '東京・中央区 JR馬喰町駅' },
  { from: at(0, '19歳'), to: at(0, 'ホームから'), clip: 'arrive', badge: '東京・中央区 JR馬喰町駅' },
  { from: at(0, 'ホームから'), to: at(0, '電車に'), clip: 'pass', badge: '東京・中央区 JR馬喰町駅' },
  { from: at(0, '電車に'), to: s(1), clip: 'police', badge: '東京・中央区 JR馬喰町駅' },
  // ── Lời khai ──
  { from: s(1), to: at(1, '中国籍'), clip: 'police2', badge: '警視庁が捜査' },
  { from: at(1, '中国籍'), to: at(1, '「'), clip: 'signv', badge: 'JR馬喰町駅' },
  { from: at(1, '「'), to: at(1, '選んだ'), clip: 'arrive3', badge: 'ホームドアのないホーム' },
  { from: at(1, '選んだ'), to: s(2), clip: 'pass3', badge: 'ホームドアのないホーム' },
  // ── Cách xảy ra ──
  { from: s(2), to: at(2, 'すぐ後ろ'), clip: 'crowd', badge: 'JR馬喰町駅 ホーム' },
  { from: at(2, 'すぐ後ろ'), to: at(2, '両手'), clip: 'arrive2', badge: 'JR馬喰町駅 ホーム' },
  { from: at(2, '両手'), to: s(3), clip: 'pass2', badge: 'JR馬喰町駅 ホーム' },
  { from: s(3), to: at(3, '小学校'), clip: 'stairs', badge: 'JR馬喰町駅' },
  { from: at(3, '小学校'), to: s(4), still: 'flowers', focus: [0.55, 0.45], badge: '駅に手向けられた花' },
  // ── Người đàn ông ──
  { from: s(4), to: s(5), still: 'school', focus: [0.5, 0.6], badge: 'イメージ' },
  { from: s(5), to: s(6), still: 'phone', focus: [0.6, 0.6], badge: 'イメージ' },
  { from: s(6), to: at(6, '電車を'), clip: 'tunnel', badge: '総武快速線' },
  { from: at(6, '電車を'), to: s(7), clip: 'pass2', badge: '総武快速線' },
  { from: s(7), to: at(7, '簡単に'), clip: 'crowd', badge: 'JR馬喰町駅 ホーム' },
  { from: at(7, '簡単に'), to: at(7, '警視庁'), clip: 'pass', badge: 'JR馬喰町駅 ホーム' },
  { from: at(7, '警視庁'), to: s(8), still: 'keishicho', focus: [0.45, 0.5], badge: '警視庁' },
  // ── Cửa chắn sân ga ──
  { from: s(8), to: at(8, '馬喰町駅'), clip: 'arrive', badge: 'JR馬喰町駅' },
  { from: at(8, '馬喰町駅'), to: s(9), still: 'nodoor', focus: [0.4, 0.6], badge: 'JR馬喰町駅 2番線' },
  { from: s(9), to: at(9, '4000'), still: 'doors', focus: [0.5, 0.5], badge: 'ホームドア（別の駅）' },
  { from: at(9, '4000'), to: 999, clip: 'sign', badge: '東京・中央区 JR馬喰町駅' },
];

/** Tiêu đề đứng yên: mỗi phần tử một dòng (ngắt ở chỗ tự nhiên), `{…}` tô đỏ. */
const HEADLINE = [
  'JR{馬喰町駅}のホームで、',
  '{19歳の女子大学生}が{突き落とされ}、',
  '電車にはねられて{死亡}。',
  '逮捕の男は「{ホームドアの}',
  '{ない駅を選んだ}」と供述しています。',
];
const SOURCES = '出典：毎日新聞・朝日新聞・時事通信・テレビ朝日・TBS（2026年11月30日〜12月1日）';
const HOT = ['馬喰町駅', '19歳', '突き落とされ', '死亡', 'ホームドアのない駅', '列の先頭', '両手で', '誰にでも優しかった', '面識はなく', '10月', '日本に来てほしい', '断られ', '騒ぎを起こせば', '会える', '背の低い女性', '簡単に線路に落とせる', '殺人', '2028年度末', '2030年度', '4000番線'];

/** Một cảnh: đoạn quay (chậm lại khi đoạn ngắn hơn chỗ của nó) hoặc ảnh tĩnh tiến lại chậm. */
const Footage: React.FC<{ shot: Shot; dur: number }> = ({ shot, dur }) => {
  const f = useCurrentFrame();
  if ('clip' in shot) {
    const [a, b] = CLIP[shot.clip];
    const rate = shot.rate ?? Math.min(1, Math.max(0.5, (b - a) / (dur / FPS)));
    return (
      <OffthreadVideo src={staticFile(FOOT)} startFrom={F(a)} playbackRate={rate} muted
        style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: V.h, objectFit: 'cover' }} />
    );
  }
  const z = interpolate(f, [0, dur], [1.04, 1.2]);
  const [x, y] = shot.focus ?? [0.5, 0.5];
  return (
    <Img src={staticFile(`images/bakurocho/${shot.still}.jpg`)}
      style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: V.h, objectFit: 'cover', objectPosition: `${x * 100}% ${y * 100}%`, transform: `scale(${z})`, transformOrigin: `${x * 100}% ${y * 100}%`, filter: 'saturate(1.3) contrast(1.08)' }} />
  );
};

/** Nhãn địa điểm ở góc trên phải của cảnh quay (phủ đúng chỗ chữ của kênh nguồn). */
const Badge: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', right: 18, top: V.y + 96, height: 62, display: 'flex', alignItems: 'stretch', boxShadow: '0 4px 0 rgba(0,0,0,0.35)' }}>
    <div style={{ width: 12, background: C.red }} />
    <div style={{ background: 'rgba(22,20,18,0.88)', padding: '0 22px', display: 'flex', alignItems: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 32, color: '#fff', letterSpacing: 1, whiteSpace: 'nowrap', minWidth: 300, justifyContent: 'center' }}>
      {text}
    </div>
  </div>
);

/** Phụ đề kiểu テロップ ở chân cảnh quay: chữ trắng viền đen, từ khóa vàng, sáng lên theo giọng đọc. */
const Telop: React.FC = () => {
  const t = useCurrentFrame() / FPS;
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
    <div style={{ position: 'absolute', left: 30, width: 1020, top: V.y + V.h - 150, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: c.text.length > 17 ? 52 : 60, lineHeight: 1.25 }}>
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

const Header: React.FC = () => {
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
        2026年12月1日
      </div>
    </>
  );
};

/** Tiêu đề lớn đứng yên dưới cảnh quay: chữ đen kiểu báo, `{…}` tô đỏ. */
const Title: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 0, top: V.y + V.h, width: 1080, height: 10, background: C.red }} />
    <div style={{ position: 'absolute', left: 40, top: V.y + V.h + 46, display: 'flex', alignItems: 'stretch', height: 66, boxShadow: `6px 6px 0 ${C.ink}` }}>
      <span style={{ background: C.red, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 36, padding: '0 22px', display: 'flex', alignItems: 'center', letterSpacing: 4 }}>社会</span>
      <span style={{ background: C.ink, color: '#fff', fontFamily: SERIF, fontWeight: 900, fontSize: 34, padding: '0 26px', display: 'flex', alignItems: 'center', letterSpacing: 2 }}>数字で読むニュース</span>
    </div>
    <div style={{ position: 'absolute', left: 48, right: 48, top: V.y + V.h + 145, fontFamily: SERIF, fontWeight: 900, fontSize: 60, lineHeight: 1.4, color: C.ink }}>
      {HEADLINE.map((row, r) => (
        <div key={r} style={{ whiteSpace: 'nowrap' }}>
          {row.split(/(\{[^}]*\})/).filter(Boolean).map((part, i) => (
            <span key={i} style={{ color: part.startsWith('{') ? C.red : C.ink }}>{part.startsWith('{') ? part.slice(1, -1) : part}</span>
          ))}
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 48, right: 48, top: V.y + V.h + 590, fontFamily: SANS, fontWeight: 500, fontSize: 24, color: C.grey }}>{SOURCES}</div>
  </>
);

export const Bakurocho: React.FC = () => {
  useFonts(LINES.map((l) => l.text).join('') + HEADLINE.join('') + SOURCES + SHOTS.map((x) => x.badge).join('') + 'NEWS数字で読むニュース社会2026年12月1日');
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {/* giấy: vân rất nhẹ cho đỡ phẳng */}
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(22,20,18,0.05) 1.2px, transparent 1.3px)', backgroundSize: '14px 14px' }} />
      <div style={{ position: 'absolute', left: 0, top: V.y, width: 1080, height: V.h, overflow: 'hidden', background: '#000' }}>
        {SHOTS.map((x, i) => {
          const from = F(x.from);
          const dur = Math.max(1, F(Math.min(x.to, DURATION + 1)) - from);
          return (
            <Sequence key={i} from={from} durationInFrames={dur} layout="none">
              <Footage shot={x} dur={dur} />
            </Sequence>
          );
        })}
        {/* chân cảnh quay tối dần cho phụ đề dễ đọc */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 230, background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.55))' }} />
      </div>
      {SHOTS.map((x, i) => {
        const from = F(x.from);
        const dur = Math.max(1, F(Math.min(x.to, DURATION + 1)) - from);
        return (
          <Sequence key={`b${i}`} from={from} durationInFrames={dur} layout="none">
            <Badge text={x.badge} />
          </Sequence>
        );
      })}
      <Header />
      <Telop />
      <Title />
    </AbsoluteFill>
  );
};
