// 嘘をつく人に、自分でボロを出させる6つの方法 — the second video (3/12/2026, issue #153 of japan-news-video-factory) of
// the psychology channel (channel 14 of that repo): a Vietnamese source video of 5 min 14 s the owner sent, retold in our
// own words in about two minutes ("viết xuống còn 2p", then "ok dựng đi"). One situation carries it: the partner who
// says 「残業だった」. Drawn on the second form of the channel's kit (src/KokoroArt.tsx), laid out by src/PsyFrame.tsx,
// timed on the voice (src/timings/uso-boro.json).
import React from 'react';
import {makeT, Timing} from './kit';
import {
  SW, SH, OUT, RED, SANSF, PEN, clamp, prog, lerp, easeOut, pop,
  Glow, Vignette, Tint, Fig, BigFace, Tag, Bubble, City, Desk, Chair, Home, HomeTable, Genkan, Clock, HANA, KENJI, SATO, KATO, MIKI,
} from './KokoroArt';
import {PsyVideo, PShot} from './PsyFrame';
import timing from './timings/uso-boro.json';

const TM = timing as Timing;
const T = makeT(TM);
export const USO_SECONDS = T.total;
const ln = (w: number, c = OUT) => ({stroke: c, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

// ---------- things ----------
const HEAD = 'M 230 640 L 232 520 C 180 470 160 400 170 330 C 180 180 300 50 470 40 C 640 32 760 140 772 270 C 776 310 792 336 822 384 C 832 400 822 408 800 410 L 800 446 C 800 476 780 486 750 482 L 730 480 C 734 526 716 548 670 548 L 620 552 L 620 640 Z';
const HeadBg: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect width={SW} height={SH} fill="#121728" />
    <Glow x={520} y={260} r={460} c="aCool" o={0.35} />
    <path d={HEAD} fill="#232b45" {...ln(4, '#7d93c8')} />
    {children}
    <Vignette />
  </g>
);
// a page of a story, written line by line as p goes from 0 to 1
const Page: React.FC<{x: number; y: number; p: number; r?: number; torn?: number; tape?: number}> = ({x, y, p, r = 0, torn = 0, tape = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-80} y={-100} width={160} height={200} rx={4} fill="#f2eee4" {...ln(2.5)} />
    {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={-62} y={-76 + i * 28} width={124 * clamp(p * 6 - i) * (i === 5 ? 0.5 : 1)} height={8} rx={4} fill="#8a8578" />)}
    {torn > 0 && <path d="M 80 -10 L 40 6 L 64 22 L 30 40 L 80 52" fill="#121728" opacity={torn} {...ln(2.5)} />}
    {tape > 0 && <rect x={22} y={-4} width={70 * tape} height={40} rx={3} fill="#e8d98f" opacity={0.85} transform="rotate(-12 22 -4)" {...ln(1.5, 'rgba(0,0,0,0.3)')} />}
  </g>
);
const Pen: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(35)`}><rect x={-6} y={-80} width={12} height={80} rx={3} fill="#2f5189" {...ln(2)} /><path d="M -6 0 L 6 0 L 0 16 Z" fill="#e8c2a0" {...ln(2)} /></g>
);
// a building, a station, a house: the way home
const Building: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-60} y={-160} width={120} height={160} fill="#3a4466" {...ln(3)} />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={-44 + (i % 3) * 32} y={-142 + Math.floor(i / 3) * 36} width={20} height={22} fill={i % 4 === 1 ? '#3a4466' : '#f5d58c'} />)}</g>
);
const Station: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-80} y={-70} width={160} height={70} fill="#5a6a8a" {...ln(3)} /><path d="M -96 -70 L 96 -70 L 80 -100 L -80 -100 Z" fill="#7d8aa8" {...ln(3)} />
    <rect x={-50} y={-50} width={100} height={22} rx={4} fill="#f2ead6" /><text y={-33} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={18} fill="#2a2f3a">駅</text></g>
);
const House: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><path d="M -70 0 V -80 L 0 -140 L 70 -80 V 0 Z" fill="#8c6a5a" {...ln(3)} /><rect x={-18} y={-50} width={36} height={50} fill="#4a3a30" {...ln(2.5)} /><rect x={24} y={-70} width={30} height={26} fill="#f5d58c" {...ln(2)} /></g>
);
const Route: React.FC<{t: number; dot: number; back?: boolean}> = ({t, dot, back}) => {
  const x = lerp(back ? 880 : 200, back ? 200 : 880, clamp(dot)), y = 300;
  return (
    <g>
      <rect width={SW} height={SH} fill="#1a2036" />
      <City x={0} y={0} w={SW} h={200} seed={51} />
      <rect y={200} width={SW} height={SH - 200} fill="#1d2238" />
      <path d="M 200 300 H 880" stroke="#c9d6ef" strokeWidth={6} strokeDasharray="18 14" opacity={0.7} />
      <Building x={200} y={300} /><Station x={540} y={300} /><House x={880} y={300} />
      {!back && <path d="M 840 270 L 870 300 L 840 330" fill="none" {...ln(7, '#c9d6ef')} />}
      {back && <g opacity={prog(t, T.s(10), 0.3)}><path d="M 860 330 C 700 400 380 400 220 330" fill="none" {...ln(7, RED)} /><path d="M 250 312 L 220 330 L 250 352" fill="none" {...ln(7, RED)} /></g>}
      <circle cx={x} cy={y} r={16} fill={back ? RED : '#f2ead6'} {...ln(3)} />
      <Glow x={x} y={y} r={60} o={0.6} c={back ? 'aRed' : 'aWhite'} />
      <Vignette o={0.7} />
    </g>
  );
};
const Magnifier: React.FC<{x: number; y: number; k?: number}> = ({x, y, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M 46 46 L 110 110" {...ln(18, '#3a2a20')} /><circle r={66} fill="rgba(200,225,245,0.25)" {...ln(9, '#2a2a30')} /><path d="M -34 -30 A 44 44 0 0 1 10 -50" fill="none" stroke="#fff" strokeWidth={6} opacity={0.7} /></g>
);
const Ruler: React.FC<{x: number; y: number; r?: number; k?: number}> = ({x, y, r = 0, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>
    <rect x={-260} y={-34} width={520} height={68} rx={6} fill="#e8c95a" {...ln(3)} />
    {Array.from({length: 27}).map((_, i) => <path key={i} d={`M ${-240 + i * 18.5} -34 V ${i % 5 === 0 ? -6 : -18}`} stroke={OUT} strokeWidth={2.5} />)}
    {[0, 1, 2, 3, 4, 5].map(i => <text key={i} x={-240 + i * 92.5} y={22} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={18} fill={OUT}>{i * 5}</text>)}
  </g>
);
const Shield: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={clamp(k)}>
    <path d="M 0 -90 L 74 -62 C 74 10 50 64 0 92 C -50 64 -74 10 -74 -62 Z" fill="rgba(255,236,190,0.35)" {...ln(5, '#ffe9b8')} />
    <path d="M 0 -56 L 44 -40 C 44 6 30 40 0 58 C -30 40 -44 6 -44 -40 Z" fill="none" stroke="#ffe9b8" strokeWidth={3} opacity={0.7} />
  </g>
);
const Card: React.FC<{x: number; y: number; n: string; r?: number; q?: number; label?: string}> = ({x, y, n, r = 0, q = 0, label}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} filter="url(#aShadow)">
    <rect x={-70} y={-90} width={140} height={180} rx={8} fill="#f3efe5" {...ln(2.5)} />
    <text y={q > 0.5 ? 24 : 10} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={q > 0.5 ? 80 : 64} fill={q > 0.5 ? RED : '#2a2f3a'}>{q > 0.5 ? '？' : n}</text>
    {label && q <= 0.5 && <text y={66} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={22} fill="#5a6478">{label}</text>}
  </g>
);
const Sweat: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g>{[0, 1].map(i => { const f = (t * 0.9 + i * 0.5) % 1; return <path key={i} d={`M ${x + i * 30} ${y + f * 30} q 7 11 0 18 q -7 -7 0 -18 Z`} fill="#bfe6fb" opacity={1 - f * 0.7} {...ln(1.8)} />; })}</g>
);
const Dots: React.FC<{x: number; y: number; n: number}> = ({x, y, n}) => (
  <g transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map(i => <circle key={i} cx={i * 34} cy={0} r={11} fill={i < n ? '#f2ead6' : 'none'} {...ln(3, '#f2ead6')} />)}</g>
);
// she sits at the table, he stands or sits: the couple at home
const SheSits: React.FC<{x?: number; mood?: Parameters<typeof Fig>[0]['mood']; lx?: number; armR?: [number, number]}> = ({x = 720, mood = 'calm', lx = -1, armR}) => (
  <g><Chair x={x} y={670} /><Fig x={x} y={670} look={HANA} legs={false} mood={mood} lx={lx} armL={[20, -70]} armR={armR || [20, -70]} /></g>
);
const HeSits: React.FC<{x?: number; mood?: Parameters<typeof Fig>[0]['mood']; lx?: number; t?: number}> = ({x = 330, mood = 'calm', lx = 1}) => (
  <g><Chair x={x} y={670} /><Fig x={x} y={670} look={KENJI} legs={false} mood={mood} lx={lx} armL={[20, -70]} armR={[20, -70]} /></g>
);
const Bag = <g><rect x={-30} y={6} width={60} height={46} rx={6} fill="#2a2420" {...ln(2)} /><path d="M -14 6 C -14 -8 14 -8 14 6" fill="none" {...ln(3, '#2a2420')} /></g>;
const Phone = <g transform="rotate(-10)"><rect x={-16} y={-34} width={32} height={58} rx={6} fill="#15171e" {...ln(2)} /><rect x={-12} y={-28} width={24} height={44} rx={3} fill="#9fc3ef" /></g>;
const RulerHeld = <g transform="rotate(-80)"><rect x={-120} y={-14} width={240} height={28} rx={4} fill="#e8c95a" {...ln(2.5)} />{Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${-110 + i * 20} -14 V ${i % 5 === 0 ? 0 : -6}`} stroke={OUT} strokeWidth={2} />)}</g>;

const C0 = 'はじめに', C1 = '方法①　黙る', C2 = '方法②　逆の順番で聞く', C3 = '方法③　人の言葉を借りる', C4 = '方法④　逃げ道を残す', C5 = '方法⑤　時間をおいて聞く', C6 = '方法⑥　理屈をたどる', CE = 'むすび', CQ = 'あなたは？';
const shots: PShot[] = [
  // 「今日は、会社で残業だった」。
  {a: 0, chapter: C0, cam: [[540, 300, 1.0], [540, 240, 1.18]], draw: (t) => (
    <Genkan>
      <Fig x={530} y={476} s={0.86} look={KENJI} mood="calm" holdL={Bag} armL={[6, 2]} />
      <Bubble x={690} y={76} text="今日は、会社で残業だった" size={30} tx={560} ty={128} k={pop(t, 0.05)} />
    </Genkan>
  )},
  // 恋人のその一言が、嘘だとわかっている。
  {a: T.s(1), chapter: C0, cam: [[540, 304, 1.0], [540, 290, 1.08]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#2e2834" />
      <Glow x={820} y={80} r={460} o={0.35} />
      <g transform="translate(540 250) scale(0.95)"><BigFace look={HANA} mood="doubt" t={t} /></g>
      <Tag x={880} y={150} text="…嘘だ" size={36} color={RED} k={pop(t, T.at(1, '嘘だと') - 0.1)} rot={3} />
      <Vignette o={0.9} />
    </g>
  )},
  // でも、証拠は一つもない。
  {a: T.s(2), chapter: C0, cam: [[540, 330, 1.12], [540, 304, 1.0]], draw: (t) => (
    <Desk lamp={0.8}>
      <Magnifier x={lerp(380, 640, easeOut(prog(t, T.s(2), 1.4)))} y={330} k={1.1} />
      <Tag x={540} y={130} text="証拠　ゼロ" size={40} color={RED} k={pop(t, T.at(2, '証拠は') - 0.1)} rot={-3} />
    </Desk>
  )},
  // 嘘をつくとき、人の頭は、話をつくることと、そのほころびをふさぐことを、同時にやっている。
  {a: T.s(3), chapter: C0, cam: [[520, 290, 1.0], [480, 250, 1.12]], draw: (t) => {
    const a1 = T.at(3, '話をつくる') - 0.1, a2 = T.at(3, 'ほころび') - 0.1, both = t >= T.at(3, '同時に') - 0.1;
    const p1 = both ? ((t * 0.6) % 1) : prog(t, a1, 1.2);
    return (
      <HeadBg>
        <g opacity={prog(t, a1 - 0.2, 0.3)}><Page x={380} y={250} p={p1} r={-4} /><Pen x={380 - 50 + 100 * ((p1 * 6) % 1)} y={180 + Math.floor(p1 * 6) * 28} /></g>
        <g opacity={prog(t, a2 - 0.2, 0.3)}><Page x={600} y={250} p={1} r={4} torn={1} tape={both ? (Math.sin(t * 3) * 0.5 + 0.5) : prog(t, a2, 0.8)} /></g>
        <Tag x={380} y={100} text="話をつくる" size={28} k={pop(t, a1)} rot={-3} />
        <Tag x={620} y={100} text="ほころびをふさぐ" size={28} k={pop(t, a2)} rot={2} />
      </HeadBg>
    );
  }},
  // だから、責めなくても、考えることを少し増やすだけで、話のつじつまは、自分から崩れ始める。
  {a: T.s(4), chapter: C0, cam: [[500, 260, 1.15], [500, 280, 1.05]], draw: (t) => {
    const add = prog(t, T.at(4, '少し増やす') - 0.1, 0.5), fall = prog(t, T.at(4, '崩れ始める') - 0.2, 1.0);
    const cards: [number, number][] = [[400, 380], [500, 380], [600, 380], [450, 270], [550, 270], [500, 160]];
    return (
      <HeadBg>
        {cards.map(([x, y], i) => {
          const f = fall * (1 + (5 - i) * 0.12), dx = (i % 2 ? 1 : -1) * f * 120, dy = f * f * 160 * (i < 3 ? 0.3 : 1);
          return <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${(i % 2 ? 1 : -1) * f * 40})`}><rect x={-45} y={-55} width={90} height={110} rx={6} fill="#f2eee4" {...ln(2.5)} /><path d="M -28 -25 H 28 M -28 -5 H 28 M -28 15 H 10" stroke="#8a8578" strokeWidth={6} /></g>;
        })}
        {add > 0 && <g transform={`translate(${500 + fall * 160} ${lerp(-60, 60, easeOut(add)) + fall * fall * 200}) rotate(${fall * 60})`}><rect x={-45} y={-55} width={90} height={110} rx={6} fill="#ffe9b8" {...ln(2.5)} /><text y={18} textAnchor="middle" fontFamily={SANSF} fontWeight={700} fontSize={52} fill={RED}>？</text></g>}
      </HeadBg>
    );
  }},
  // 一つ目は、黙ること。
  {a: T.s(5), chapter: C1, cam: [[540, 304, 1.0], [560, 290, 1.06]], draw: (t) => (
    <Home clock={42} table={<HomeTable />}>
      <Fig x={330} y={560} look={KENJI} mood="calm" holdL={Bag} />
      <SheSits mood="calm" />
      <Tag x={540} y={92} text="① 黙る" size={40} k={pop(t, T.s(5) + 0.1)} rot={-2} />
    </Home>
  )},
  // 「残業だった」と言われたら、何も言わずに、3、4秒、穏やかに相手の目を見る。
  {a: T.s(6), chapter: C1, cam: [[640, 300, 1.05], [680, 270, 1.2]], draw: (t) => {
    const n = t >= T.at(6, '3、4秒') - 0.1 ? Math.min(4, 1 + Math.floor((t - T.at(6, '3、4秒') + 0.1) / 0.6)) : 0;
    return (
      <Home table={<HomeTable cups={false} />}>
        <SheSits x={700} mood="calm" />
        <Fig x={230} y={1000} s={1.6} look={KENJI} view="back" legs={false} />
        <Bubble x={420} y={80} text="残業だった" size={30} tx={236} ty={340} k={pop(t, T.s(6))} />
        {n > 0 && <Dots x={650} y={110} n={n} />}
      </Home>
    );
  }},
  // 会話の中のたった4秒の沈黙で、人は不安を感じ始めるという研究がある。
  {a: T.s(7), chapter: C1, cam: [[540, 304, 1.0], [560, 290, 1.08]], draw: (t) => {
    const s0 = T.at(7, '4秒') - 0.1, sec = t < s0 ? 0 : Math.min(4, Math.floor((t - s0) / 0.55) + 1);
    return (
      <Home>
        <Clock x={300} y={270} r={170} min={42} sec={sec * 1} />
        <Fig x={790} y={720} s={1.05} look={KENJI} mood={t >= T.at(7, '不安') - 0.2 ? 'worried' : 'calm'} lx={-0.6} />
        {t >= T.at(7, '不安') - 0.2 && <Sweat x={850} y={240} t={t} />}
        <Tag x={560} y={90} text="たった4秒" size={36} color={RED} k={pop(t, s0)} rot={-3} />
      </Home>
    );
  }},
  // その沈黙を埋めようとして、相手は、聞かれていないことまで話し出す。
  {a: T.s(8), chapter: C1, cam: [[540, 304, 1.0], [560, 280, 1.08]], draw: (t) => (
    <Home>
      <Fig x={330} y={740} s={1.1} look={KENJI} mood="tense" armR={[35, 150]} />
      <Bubble x={720} y={84} text="部長に急に頼まれてさ" size={28} tx={390} ty={300} k={pop(t, T.at(8, '相手は') - 0.1)} />
      <Bubble x={760} y={190} text="資料がやたら多くて" size={28} tx={390} ty={305} k={pop(t, T.at(8, '聞かれていない') - 0.1)} />
      <Bubble x={740} y={296} text="電車も遅れてて…" size={28} tx={390} ty={310} k={pop(t, T.at(8, '話し出す') - 0.1)} />
      <Fig x={1010} y={1060} s={1.45} look={HANA} view="back" legs={false} />
    </Home>
  )},
  // 二つ目は、話を逆の順番で聞くこと。
  {a: T.s(9), chapter: C2, draw: (t) => (
    <g>
      <Route t={t} dot={prog(t, T.s(9), 2.2)} />
      <Tag x={540} y={440} text="会社 → 駅 → 家" size={30} k={pop(t, T.s(9) + 0.2)} rot={-1} />
    </g>
  )},
  // 家に着いたところから、会社を出たところまで、さかのぼって話してもらう。
  {a: T.s(10), chapter: C2, draw: (t) => (
    <g>
      <Route t={t} dot={prog(t, T.s(10) + 0.2, 3.2)} back />
      <Tag x={880} y={420} text="家に着いた" size={28} k={pop(t, T.s(10))} rot={2} />
      <Tag x={200} y={420} text="会社を出た" size={28} k={pop(t, T.at(10, '会社を出た') - 0.1)} rot={-2} />
    </g>
  )},
  // つくった話は、一つの順番でしか用意されていないからだ。
  {a: T.s(11), chapter: C2, cam: [[540, 304, 1.0], [540, 290, 1.06]], draw: (t) => {
    const back = prog(t, T.at(11, '一つの順番') + 0.6, 0.4);
    const labels = ['会社', '電車', '駅', '家'];
    return (
      <g>
        <rect width={SW} height={SH} fill="#1d2238" />
        <Glow x={540} y={260} r={500} c="aCool" o={0.3} />
        {[0, 1, 2, 3].map(i => <Card key={i} x={210 + i * 220} y={240} n={['1', '2', '3', '4'][i]} label={labels[i]} r={back > 0 && i === 1 ? Math.sin(t * 20) * 4 : 0} q={i === 1 ? back : 0} />)}
        <path d="M 160 380 H 900" fill="none" {...ln(6, '#c9d6ef')} /><path d="M 880 362 L 910 380 L 880 398" fill="none" {...ln(6, '#c9d6ef')} />
        <Tag x={540} y={70} text="一方通行の話" size={30} k={pop(t, T.at(11, '一つの順番') - 0.1)} rot={-2} />
        <Vignette o={0.6} />
      </g>
    );
  }},
  // 実際、逆の順番で話してもらうと、嘘が見抜きやすくなることが、実験で確かめられている。
  {a: T.s(12), chapter: C2, cam: [[540, 304, 1.0], [540, 270, 1.12]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#161a28" />
      <path d="M 540 0 V 90" stroke="#2a2a30" strokeWidth={4} />
      <path d="M 490 90 L 590 90 L 620 130 L 460 130 Z" fill="#3a3a44" {...ln(2.5)} />
      <Glow x={540} y={300} r={420} ry={300} o={0.6} />
      <Chair x={760} y={660} /><Fig x={760} y={660} look={SATO} legs={false} mood="worried" armL={[20, -70]} armR={[20, -70]} lx={-1} />
      <path d="M 120 450 L 960 450 L 1000 608 L 80 608 Z" fill="url(#aWoodTop)" />
      <Fig x={300} y={1000} s={1.45} look={MIKI} view="back" legs={false} />
      <Tag x={540} y={60} text="実験" size={32} k={pop(t, T.at(12, '実験') - 0.1)} rot={-2} />
      <Tag x={640} y={190} text="逆の順番だと、見抜きやすい" size={26} color={RED} k={pop(t, T.at(12, '見抜きやすく') - 0.1)} rot={2} />
      <Vignette />
    </g>
  )},
  // 三つ目は、ほかの人の言葉を借りること。
  {a: T.s(13), chapter: C3, cam: [[540, 304, 1.0], [600, 280, 1.06]], draw: (t) => (
    <Home table={<HomeTable />}>
      <SheSits x={720} mood="soft" armR={[40, -150]} />
      <g transform="translate(822 300)">{Phone}</g>
      <Tag x={420} y={100} text="③ 人の言葉を借りる" size={34} k={pop(t, T.s(13) + 0.1)} rot={-2} />
    </Home>
  )},
  // 「そういえば、友達が、夕方あなたをデパートで見かけたって」と、何でもないことのように言う。
  {a: T.s(14), chapter: C3, cam: [[560, 300, 1.0], [600, 290, 1.08]], draw: (t) => (
    <Home table={<HomeTable />}>
      <HeSits x={300} mood="calm" />
      <SheSits x={760} mood="soft" lx={-1} />
      <Bubble x={560} y={84} text="そういえば、友達が、夕方あなたをデパートで見かけたって" size={24} tx={730} ty={210} k={pop(t, T.s(14))} />
      <Tag x={930} y={300} text="何でもないように" size={24} k={pop(t, T.at(14, '何でもない') - 0.1)} rot={3} />
    </Home>
  )},
  // 相手が急に聞き返したり、話す速さが変わったりしないかを見る。
  {a: T.s(15), chapter: C3, cam: [[540, 300, 1.0], [540, 280, 1.08]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#2a2632" />
      {Array.from({length: 14}).map((_, i) => { const a = i / 14 * Math.PI * 2; return <path key={i} d={`M ${540 + Math.cos(a) * 330} ${250 + Math.sin(a) * 240} L ${540 + Math.cos(a) * 520} ${250 + Math.sin(a) * 380}`} stroke="#f2ead6" strokeWidth={4} opacity={0.25} />; })}
      <g transform="translate(540 250) scale(0.95)"><BigFace look={KENJI} mood="shock" t={t} /></g>
      <Bubble x={880} y={110} text="えっ、誰が？" size={32} tx={640} ty={300} color={RED} shake={Math.sin(t * 40) * 2} k={pop(t, T.at(15, '聞き返し') - 0.15)} />
      <Tag x={200} y={140} text="話す速さ" size={28} k={pop(t, T.at(15, '話す速さ') - 0.1)} rot={-3} />
      <Vignette o={0.9} />
    </g>
  )},
  // ただし、正直な人でも、急にそう言われれば、うろたえる。
  {a: T.s(16), chapter: C3, cam: [[540, 304, 1.0], [540, 280, 1.08]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#1f2638" />
      <Glow x={540} y={200} r={420} o={0.4} />
      <Fig x={540} y={740} s={1.1} look={SATO} mood={t >= T.at(16, 'うろたえる') - 0.3 ? 'shock' : 'calm'} armL={[30, 40]} armR={[30, 40]} />
      {t >= T.at(16, 'うろたえる') - 0.3 && <g><Sweat x={600} y={240} t={t} /><text x={680} y={200} fontFamily={SANSF} fontWeight={700} fontSize={60} fill="#f2ead6">!?</text></g>}
      <Tag x={300} y={110} text="正直な人でも" size={32} k={pop(t, T.at(16, '正直な人') - 0.1)} rot={-3} />
      <Vignette />
    </g>
  )},
  // 四つ目は、逃げ道を残すこと。
  {a: T.s(17), chapter: C4, cam: [[540, 304, 1.0], [540, 290, 1.08]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#2d2832" />
      <rect y={460} width={SW} height={SH - 460} fill="#221e26" />
      <rect x={430} y={80} width={220} height={380} fill="#0e1018" {...ln(4)} />
      <path d={`M 430 80 L ${430 + 220 * 0.7} 100 L ${430 + 220 * 0.7} 440 L 430 460 Z`} fill="#6d5a4c" {...ln(3)} />
      <path d={`M ${430 + 220 * 0.7} 100 L 650 80 L 650 460 L ${430 + 220 * 0.7} 440 Z`} fill="#ffe9b8" opacity={0.85} />
      <path d={`M ${430 + 220 * 0.7} 460 L 650 460 L 780 608 L 600 608 Z`} fill="#ffe9b8" opacity={0.3} />
      <circle cx={560} cy={280} r={8} fill="#c9b27a" {...ln(2)} />
      <Glow x={600} y={270} r={220} o={0.6} />
      <Tag x={540} y={60} text="④ 逃げ道を残す" size={36} k={pop(t, T.s(17) + 0.1)} rot={-2} />
      <Vignette />
    </g>
  )},
  // 「嘘ついてるでしょ」と決めつけると、相手は、意地でも認めなくなる。
  {a: T.s(18), chapter: C4, cam: [[540, 304, 1.0], [520, 290, 1.08]], draw: (t) => (
    <Home>
      <Fig x={320} y={610} look={KENJI} mood="stern" lx={-1} armL={[20, -100]} armR={[20, -100]} />
      <Fig x={780} y={640} s={0.95} look={HANA} mood="stern" lx={-1} armL={[78, 84]} />
      <Bubble x={760} y={70} text="嘘ついてるでしょ" size={32} tx={780} ty={190} color={RED} k={pop(t, T.s(18))} />
      <Tag x={300} y={90} text="意地でも認めない" size={30} k={pop(t, T.at(18, '意地でも') - 0.1)} rot={-3} />
    </Home>
  )},
  // 代わりに、「何か事情があったのかもしれない。それでも、ちゃんと聞かせてほしい」と伝える。
  {a: T.s(19), chapter: C4, cam: [[560, 300, 1.0], [600, 280, 1.08]], draw: (t) => (
    <Home table={<HomeTable />}>
      <HeSits x={300} mood={t >= T.at(19, 'それでも') ? 'down' : 'stern'} />
      <SheSits x={760} mood="soft" lx={-1} />
      <Bubble x={600} y={70} text="何か事情があったのかもしれない" size={26} tx={740} ty={210} k={pop(t, T.at(19, '何か事情') - 0.15)} />
      <Bubble x={640} y={160} text="それでも、ちゃんと聞かせてほしい" size={26} tx={740} ty={220} k={pop(t, T.at(19, 'それでも') - 0.15)} />
    </Home>
  )},
  // 五つ目は、時間をおいて、同じことを聞くこと。
  {a: T.s(20), chapter: C5, cam: [[540, 300, 1.0], [540, 280, 1.08]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#2d2832" />
      <Glow x={540} y={260} r={420} o={0.4} />
      <Clock x={540} y={270} r={180} min={lerp(5, 15, easeOut(prog(t, T.s(20) + 0.4, 2.0)))} hour={7} />
      <Tag x={860} y={110} text="⑤ 時間をおいて" size={32} k={pop(t, T.s(20) + 0.1)} rot={3} />
      <Vignette />
    </g>
  )},
  // 「何時に会社を出たの？」「6時」。
  {a: T.s(21), chapter: C5, cam: [[540, 304, 1.0], [540, 290, 1.06]], draw: (t) => (
    <Home table={<HomeTable />} clock={5}>
      <HeSits x={300} mood="calm" />
      <SheSits x={760} mood="calm" lx={-1} />
      <Bubble x={620} y={190} text="何時に会社を出たの？" size={28} tx={740} ty={220} k={pop(t, T.s(21))} />
      <Bubble x={210} y={110} text="6時" size={34} tx={300} ty={190} k={pop(t, T.at(21, '6時') - 0.1)} />
    </Home>
  )},
  // 10分ほどして、「6時ちょうどだったよね？」と、もう一度聞く。
  {a: T.s(22), chapter: C5, cam: [[540, 304, 1.0], [600, 290, 1.08]], draw: (t) => (
    <Home table={<HomeTable />} clock={lerp(5, 15, easeOut(prog(t, T.s(22), 1.2)))}>
      <HeSits x={300} mood="calm" />
      <SheSits x={760} mood="soft" lx={-1} />
      <Tag x={540} y={70} text="10分後" size={30} k={pop(t, T.s(22) + 0.1)} rot={-2} />
      <Bubble x={600} y={180} text="6時ちょうどだったよね？" size={28} tx={740} ty={220} k={pop(t, T.at(22, '6時ちょうど') - 0.15)} />
    </Home>
  )},
  // つくった話を守ろうとする人は、説明を足すたびに、新しい食い違いを生む。
  {a: T.s(23), chapter: C5, cam: [[540, 304, 1.0], [560, 290, 1.08]], draw: (t) => (
    <Home>
      <Fig x={330} y={740} s={1.1} look={KENJI} mood="tense" armR={[35, 150]} />
      <Sweat x={380} y={250} t={t} />
      <Bubble x={720} y={100} text="6時…いや、6時半だったかな" size={26} tx={390} ty={300} k={pop(t, T.at(23, '説明を足す') - 0.1)} />
      <Bubble x={730} y={210} text="途中でコンビニにも寄って…" size={26} tx={390} ty={305} k={pop(t, T.at(23, '説明を足す') + 0.5)} />
      <Tag x={800} y={320} text="食い違い" size={32} color={RED} k={pop(t, T.at(23, '食い違い') - 0.1)} rot={-4} />
    </Home>
  )},
  // ただ、細かいところは、本当の話でもずれる。
  {a: T.s(24), chapter: C5, cam: [[540, 320, 1.1], [540, 304, 1.0]], draw: (t) => (
    <Desk lamp={0.8}>
      {[[400, '6:00', -4], [680, '6:05', 3]].map(([x, s, r], i) => (
        <g key={i} transform={`translate(${x} 300) rotate(${r}) scale(${pop(t, T.s(24) + i * 0.3)})`} filter="url(#aShadow)">
          <rect x={-110} y={-90} width={220} height={180} fill="#f7e27c" />
          <text y={30} textAnchor="middle" fontFamily={PEN} fontWeight={600} fontSize={72} fill="#2a2420">{s}</text>
        </g>
      ))}
      <Tag x={540} y={100} text="本当の話でも、少しずれる" size={30} k={pop(t, T.at(24, '本当の話') - 0.1)} rot={-2} />
    </Desk>
  )},
  // 六つ目は、相手の理屈を、最後までたどること。
  {a: T.s(25), chapter: C6, cam: [[540, 320, 1.1], [540, 304, 1.0]], draw: (t) => (
    <Desk lamp={0.8}>
      <Ruler x={540} y={330} r={-6} k={pop(t, T.s(25) + 0.1)} />
      <Tag x={540} y={110} text="⑥ 相手の物差し" size={36} k={pop(t, T.s(25) + 0.3)} rot={-2} />
    </Desk>
  )},
  // 「帰りに、ちょっと手伝ってあげただけだよ」と言われたら、言い返さずに、…
  {a: T.s(26), chapter: C6, cam: [[540, 304, 1.0], [520, 290, 1.08]], draw: (t) => (
    <Home>
      <Fig x={330} y={680} s={1.02} look={KENJI} mood="soft" armL={[40, 70]} armR={[40, 70]} />
      <Bubble x={640} y={90} text="帰りに、ちょっと手伝ってあげただけだよ" size={26} tx={400} ty={190} k={pop(t, T.s(26))} />
      <Fig x={850} y={700} s={0.98} look={HANA} mood="calm" lx={-1} />
      <Tag x={840} y={240} text="言い返さない" size={26} k={pop(t, T.at(26, '言い返さずに') - 0.1)} rot={3} />
    </Home>
  )},
  // …「じゃあ、私が毎日、帰りに異性を手伝っていたら？」と聞く。
  {a: T.at(26, 'じゃあ') - 0.15, chapter: C6, cam: [[600, 300, 1.05], [640, 280, 1.15]], draw: (t) => (
    <Home table={<HomeTable />}>
      <HeSits x={300} mood={t > T.at(26, 'じゃあ') + 1.8 ? 'worried' : 'calm'} />
      <SheSits x={760} mood="calm" lx={-1} />
      <Bubble x={590} y={130} text="じゃあ、私が毎日、帰りに異性を手伝っていたら？" size={24} tx={740} ty={210} k={pop(t, T.at(26, 'じゃあ') - 0.1)} />
    </Home>
  )},
  // 相手は、自分の物差しで、自分のしたことを測り直すことになる。
  {a: T.s(27), chapter: C6, cam: [[540, 304, 1.0], [520, 270, 1.12]], draw: (t) => (
    <Home>
      <Fig x={480} y={740} s={1.1} look={KENJI} mood="worried" lx={1} ly={-0.5} armR={[96, 150]} holdR={RulerHeld} />
      <Tag x={870} y={200} text="自分の物差し" size={34} k={pop(t, T.at(27, '物差し') - 0.1)} rot={3} />
    </Home>
  )},
  // これは、人をわなにかける技ではなく、証拠がなくても、悔しさを飲み込まずにすむための、心の護身術だ。
  {a: T.s(28), chapter: CE, cam: [[540, 304, 1.0], [460, 280, 1.12]], draw: (t) => {
    const trap = prog(t, T.at(28, 'わなに') - 0.1, 0.3) * (1 - prog(t, T.at(28, '悔しさ') - 0.2, 0.4));
    return (
      <g>
        <rect width={SW} height={SH} fill="#0e1324" />
        <City x={0} y={20} w={SW} h={470} seed={61} />
        {[0, 360, 720, 1080].map(x => <rect key={x} x={x - 8} y={16} width={16} height={480} fill="#0a0d18" />)}
        <rect x={0} y={486} width={SW} height={122} fill="#151a2a" />
        <Fig x={420} y={760} s={1.2} look={HANA} view="back" legs={false} />
        <Shield x={420} y={150} k={0.9 * pop(t, T.at(28, '護身術') - 0.6, 0.6)} />
        <Glow x={420} y={150} r={200} o={0.5 * prog(t, T.at(28, '護身術') - 0.6, 0.6)} />
        {trap > 0 && <g opacity={trap} transform="translate(800 240)">
          <path d="M -90 40 A 90 50 0 0 1 90 40" fill="none" {...ln(10, '#8a8a92')} />
          {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-80 + i * 23} 30 L ${-70 + i * 23} 0 L ${-60 + i * 23} 30`} fill="#8a8a92" />)}
          <path d="M -110 -50 L 110 110 M 110 -50 L -110 110" {...ln(14, RED)} />
        </g>}
        <Tag x={780} y={110} text="心の護身術" size={36} color="#2f5189" k={pop(t, T.at(28, '護身術') - 0.1)} rot={2} />
        <Vignette />
      </g>
    );
  }},
  // だから今夜、「残業だった」と言われたら、まずは何も言わずに、4秒だけ、相手の目を見てほしい。
  {a: T.s(29), chapter: CE, cam: [[540, 300, 1.0], [540, 250, 1.2]], draw: (t) => {
    const s0 = T.at(29, '4秒だけ') - 0.1, n = t < s0 ? 0 : Math.min(4, 1 + Math.floor((t - s0) / 0.6));
    return (
      <Genkan fore={<Fig x={880} y={960} s={1.5} look={HANA} view="back" legs={false} />}>
        <Fig x={530} y={476} s={0.86} look={KENJI} mood="calm" holdL={Bag} />
        <Bubble x={690} y={76} text="残業だった" size={30} tx={560} ty={128} k={pop(t, T.at(29, '「残業') - 0.1)} />
        {n > 0 && <Dots x={815} y={200} n={n} />}
      </Genkan>
    );
  }},
  // コメント欄で聞かせてほしい。
  {a: T.s(30), chapter: CQ, cam: [[540, 304, 1.0], [540, 290, 1.1]], draw: (t) => (
    <g>
      <rect width={SW} height={SH} fill="#0d1120" />
      <Glow x={540} y={300} r={460} c="aCool" o={0.45} />
      <g transform="translate(540 285) rotate(-5) scale(0.78)">
        <rect x={-170} y={-300} width={340} height={600} rx={40} fill="#15171e" {...ln(4, '#05060a')} />
        <rect x={-150} y={-270} width={300} height={540} rx={20} fill="#f3f4f7" />
        <text x={-128} y={-226} fontFamily={SANSF} fontWeight={700} fontSize={26} fill="#22252e">コメント</text>
        {[0, 1, 2].map(i => <g key={i} transform={`translate(-128 ${-180 + i * 92})`}><circle cx={18} cy={18} r={18} fill={['#c9b8a6', '#a6b9c9', '#b9c9a6'][i]} /><rect x={48} y={4} width={170 - i * 30} height={12} rx={6} fill="#c9ccd4" /><rect x={48} y={26} width={120} height={12} rx={6} fill="#dcdee4" /></g>)}
        <rect x={-130} y={150} width={260} height={50} rx={25} fill="#fff" {...ln(2, '#c9ccd4')} />
        <text x={-110} y={184} fontFamily={SANSF} fontSize={22} fill="#9a9ea8">コメントを追加…</text>
        {(t * 2) % 1 < 0.5 && <rect x={66} y={162} width={3} height={28} fill="#2f5189" />}
      </g>
    </g>
  )},
  // 6つのうち、あなたが一番使ってみたいのは、どれだろう。
  {a: T.s(31), chapter: CQ, cam: [[540, 304, 1.0], [540, 290, 1.05]], draw: (t) => {
    const names = ['① 黙る', '② 逆の順番', '③ 人の言葉', '④ 逃げ道', '⑤ もう一度', '⑥ 物差し'];
    const lit = t < T.e(31) ? Math.floor((t - T.s(31)) * 2) % 6 : -1;
    return (
      <g>
        <rect width={SW} height={SH} fill="#2a2430" />
        <rect x={110} y={40} width={860} height={420} rx={10} fill="#a8794e" {...ln(8, '#5a3e28')} />
        <rect x={110} y={40} width={860} height={420} rx={10} fill="#000" opacity={0.08} />
        {names.map((nm, k) => {
          const kk = pop(t, T.s(31) + k * 0.12);
          return <Tag key={k} x={250 + (k % 3) * 290} y={150 + Math.floor(k / 3) * 190} text={nm} size={34} k={kk * (lit === k ? 1.12 : 1)} rot={[-3, 2, -1, 3, -2, 1][k]} color={lit === k ? RED : '#2a2420'} />;
        })}
        <Glow x={540} y={250} r={520} o={0.3} />
        <Vignette />
      </g>
    );
  }},
];

export const UsoVideo: React.FC = () => (
  <PsyVideo shots={shots} timing={TM} total={T.total} channel="心理のはなし" title={['嘘をつく人に、自分で', 'ボロを出させる', '6つの方法']} titleSize={78}
    chips={['①黙る', '②逆順', '③人の言葉', '④逃げ道', '⑤もう一度', '⑥物差し']}
    chip={(t) => (t >= T.s(28) ? 7 : t >= T.s(25) ? 6 : t >= T.s(20) ? 5 : t >= T.s(17) ? 4 : t >= T.s(13) ? 3 : t >= T.s(9) ? 2 : t >= T.s(5) ? 1 : 0)}
    creditAt={T.e(31) + 0.1} credit="声：VOICEVOX:青山龍星　／　音楽：サティ「グノシエンヌ第1番」" />
);
