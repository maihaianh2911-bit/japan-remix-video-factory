// JR馬喰町駅で19歳女子大学生が突き落とされ死亡（2026年11月30日夕方）— kênh 11 Tin xã hội, phiếu #33.
// Không nêu tên nạn nhân và nghi phạm; không dùng ảnh mặt nạn nhân; người trong ảnh thật được che nửa giữa mặt
// (tools/mask_faces.py). Lời khai lấy từ báo (毎日, 朝日, 時事, テレ朝, TBS, 産経), ghi ※ trong caption.
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './bakurocho.timing.json';
import { F, NewsFrame, Shot } from '../frame';
import { BigNumber, Card, Clipping, Headline, K, Label, Reporter, Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const I = (n: string) => `bakurocho/${n}.jpg`;
const PICS: Record<string, string> = {
  hook: 'NHK NEWS WEB（2026年12月1日）',
  scene: 'FNN（視聴者撮影、2026年11月30日）',
  police: 'TBS NEWS DIG（2026年12月1日）',
  platform: 'Wikimedia Commons（LERK, CC BY 3.0）',
  flowers: 'X（2026年12月1日の投稿）',
  school: '日本留学ナビ（イメージ写真）',
  phone: 'publicdomainq.net（イメージ写真）',
  train: 'Yahoo!ニュース エキスパート（総武快速線）',
  keishicho: 'Wikimedia Commons（警視庁本部, CC BY-SA 3.0）',
  nodoor: 'ちかてつと駅の壁（馬喰町駅 2番線）',
  doors: 'Impress Watch（JR東日本のホームドア）',
};
const src = (n: string) => PICS[n] ?? '';

/** Lời khai in trong khung, như mẩu giấy: nhãn đen ở đầu, chữ to, người phóng viên que ở góc. */
const Quote: React.FC<{ label: string; text: string; size?: number; mood?: 'point' | 'think' | 'ask' }> = ({ label, text, size = 92, mood = 'think' }) => (
  <Card>
    <Label text={label} top={70} />
    <Headline text={text} size={size} top={200} align="left" />
    <Reporter x={610} y={500} scale={0.85} mood={mood} />
  </Card>
);

const SHOTS: Shot[] = [
  // ── Hook: ảnh thật ga 馬喰町 ngay từ khung hình đầu ──
  {
    from: 0, to: at(0, '19歳'), src: src('hook'),
    draw: (d) => (
      <Sequence from={-10} layout="none">
        <Clipping src={I('hook')} dur={d + 10} caption="JR馬喰町駅（東京・中央区）" angle={-2} zoom={[1.0, 1.1]} focus={[0.35, 0.4]} />
        <Stamp text="突き落とし" x={480} y={K.y + 60} size={92} angle={6} />
      </Sequence>
    ),
  },
  {
    from: at(0, '19歳'), to: s(1), src: src('scene'),
    draw: (d) => (
      <>
        <Clipping src={I('scene')} dur={d} caption="19歳の女子大学生が死亡" angle={1.5} focus={[0.5, 0.4]} />
        <Sequence from={F(at(0, '死亡') - at(0, '19歳'))}>
          <Stamp text="死亡" x={600} y={K.y + 560} size={110} angle={-8} />
        </Sequence>
      </>
    ),
  },
  // ── Lời khai: chọn ga không có cửa chắn ──
  {
    from: s(1), to: at(1, 'ホームドア'), src: src('police'),
    draw: (d) => <Clipping src={I('police')} dur={d} caption="逮捕された20歳の男" angle={-1.5} focus={[0.5, 0.35]} />,
  },
  {
    from: at(1, 'ホームドア'), to: s(2), src: '毎日新聞・朝日新聞・時事通信（2026年12月1日）',
    draw: () => <Quote label="逮捕された男の供述" text={'「ホームドアの\n{ない駅}を\n選んだ」'} size={104} />,
  },
  // ── Cách xảy ra ──
  {
    from: s(2), to: s(3), src: src('platform'),
    draw: (d) => (
      <>
        <Clipping src={I('platform')} dur={d} caption="列の先頭で電車を待っていた" angle={1.5} focus={[0.7, 0.35]} />
        <Sequence from={F(at(2, '両手') - s(2))}>
          <Stamp text="両手で押した" x={380} y={K.y + 80} size={72} angle={-6} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(3), to: s(4), src: src('flowers'),
    draw: (d) => <Clipping src={I('flowers')} dur={d} caption="「誰にでも優しかった」" angle={-1.5} focus={[0.55, 0.4]} />,
  },
  // ── Người đàn ông ──
  {
    from: s(4), to: s(5), src: src('school'),
    draw: (d) => <Clipping src={I('school')} dur={d} caption="10月に来日、日本語学校へ" angle={1.5} focus={[0.5, 0.6]} />,
  },
  {
    from: s(5), to: s(6), src: src('phone'),
    draw: (d) => (
      <>
        <Clipping src={I('phone')} dur={d} caption="母親に「日本に来てほしい」" angle={-1.5} focus={[0.6, 0.6]} />
        <Sequence from={F(at(5, '断られ') - s(5))}>
          <Stamp text="断られた" x={470} y={K.y + 80} size={86} angle={7} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(6), to: at(6, '電車を'), src: '時事通信・週刊女性PRIME（2026年12月1日）',
    draw: () => <Quote label="男の供述" text={'「騒ぎを起こせば\n母親に{会える}と\n思った」'} size={92} />,
  },
  {
    from: at(6, '電車を'), to: s(7), src: src('train'),
    draw: (d) => <Clipping src={I('train')} dur={d} caption="電車を乗り降りして駅を探した" angle={1.5} />,
  },
  {
    from: s(7), to: at(7, '警視庁'), src: '時事通信・毎日新聞（2026年12月1日）',
    draw: () => <Quote label="男の供述" text={'「背の低い女性なら\n抵抗されず、\n{簡単に線路に}\n{落とせる}と思った」'} size={78} mood="ask" />,
  },
  {
    from: at(7, '警視庁'), to: s(8), src: src('keishicho'),
    draw: (d) => (
      <>
        <Clipping src={I('keishicho')} dur={d} caption="警視庁" angle={-1.5} />
        <Sequence from={F(at(7, '殺人') - at(7, '警視庁'))}>
          <Stamp text="殺人容疑に切り替え" x={170} y={K.y + 560} size={70} angle={-6} />
        </Sequence>
      </>
    ),
  },
  // ── Cửa chắn sân ga ──
  {
    from: s(8), to: at(8, '2028'), src: src('nodoor'),
    draw: (d) => <Clipping src={I('nodoor')} dur={d} caption="馬喰町駅にホームドアはなかった" angle={1.5} />,
  },
  {
    from: at(8, '2028'), to: s(9), src: 'JR東日本（テレビ朝日・朝日新聞の報道）',
    draw: () => (
      <Card>
        <Label text="馬喰町駅のホームドア" top={110} />
        <Headline text={'{2028年度末}\nまでに\n設置予定だった'} size={110} top={250} />
      </Card>
    ),
  },
  {
    from: s(9), to: at(9, '4000'), src: src('doors'),
    draw: (d) => <Clipping src={I('doors')} dur={d} caption="ホームドア" angle={-1.5} />,
  },
  {
    from: at(9, '4000'), to: 999, src: '国土交通省（井林国交大臣、テレビ朝日の報道）',
    draw: () => (
      <Card>
        <Label text="国の目標（2030年度まで）" top={110} />
        <BigNumber to={4000} unit="番線" sub="全国でホームドアを整備" top={300} size={190} dur={24} />
      </Card>
    ),
  },
];

const HOT = ['馬喰町駅', '19歳', '突き落とされ', '死亡', 'ホームドアのない駅', '列の先頭', '両手で', '誰にでも優しかった', '面識はなく', '10月', '日本に来てほしい', '断られ', '騒ぎを起こせば', '会える', '背の低い女性', '簡単に線路に落とせる', '殺人', '2028年度末', '2030年度', '4000番線'];

export const Bakurocho: React.FC = () => (
  <NewsFrame
    title={'{馬喰町駅}突き落とし 19歳死亡\n男「{ホームドアない駅}選んだ」'} tag="社会" date="2026年12月1日"
    time={time}
    shots={SHOTS}
    hot={HOT}
    glyphs={'JR馬喰町駅東京中央区突き落とし死亡19歳の女子大学生逮捕された20歳男供述ホームドアない駅選んだ列先頭で電車を待っていた両手押した誰にでも優しかった10月に来日日本語学校へ中国母親来てほしい断られた騒ぎ起こせば会えると思った乗り降りして探した背低い女性なら抵抗されず簡単線路落とせる警視庁殺人容疑切り替えはなかった2028年度末までに設置予定だった国目標2030年度4000番線全国で整備毎日新聞朝日新聞時事通信週刊女性PRIMEテレビ朝日報道国土交通省井林国交大臣会見（）・、「」'}
  />
);
