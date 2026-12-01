// 宮城の山林で2遺体、1人は行方不明の横浜の高1女子生徒（神奈川県警 2026年11月30日）。社会のニュース:
// 女子生徒（未成年）は名前も写真も出さない。逮捕された男も名前を出さない。写真の人の顔は真ん中を隠す（tools/mask_faces.py）。
import React from 'react';
import { Sequence } from 'remotion';
import { makeTime } from '../time';
import timing from './miyagi-sanrin.timing.json';
import { F, NewsFrame, Shot } from '../frame';
import { C, Card, Clipping, Headline, K, Label, Reporter, SERIF, Stamp } from '../kit';

const time = makeTime(timing);
const { s, at } = time;
const I = (n: string) => `miyagi-sanrin/${n}.jpg`;
const POLICE = '共同通信・テレビ朝日・tvk（2026年11月30日）';

const SHOTS: Shot[] = [
  // ── Hook: ảnh hiện trường núi + tem 「2遺体」 từ khung hình đầu ──
  {
    from: 0, to: s(1), src: 'SRC_HOOK',
    draw: (d) => (
      <Sequence from={-10} layout="none">
        <Clipping src={I('hook')} dur={d + 10} caption="宮城・七ヶ宿町の山林" angle={-2} zoom={[1.0, 1.1]} />
        <Stamp text="2遺体" x={600} y={K.y + 40} size={110} angle={6} />
        <Sequence from={F(at(0, '行方不明')) + 4} layout="none">
          <Stamp text="1人は不明の女子生徒" x={50} y={K.y + 600} size={66} angle={-5} />
        </Sequence>
      </Sequence>
    ),
  },
  {
    from: s(1), to: s(2), src: 'SRC_POLICE',
    draw: (d) => (
      <>
        <Clipping src={I('police')} dur={d} caption="神奈川県警 30日に司法解剖" angle={1.5} />
        <Sequence from={F(at(1, '死因') - s(1))}>
          <Stamp text="死因は不明" x={500} y={K.y + 60} size={84} angle={6} />
        </Sequence>
      </>
    ),
  },
  // ── Diễn biến ──
  {
    from: s(2), to: s(3), src: 'tvkニュース（2026年11月30日）',
    draw: () => (
      <Card>
        <Label text="横浜市の高校1年 女子生徒（16）" top={100} />
        <Headline text={'10月25日\n駅まで送られ\n{戻らず}'} size={104} top={220} />
        <Reporter x={640} y={520} mood="think" scale={0.75} />
      </Card>
    ),
  },
  {
    from: s(3), to: s(4), src: 'SRC_KASHIWA',
    draw: (d) => (
      <>
        <Clipping src={I('kashiwa')} dur={d} caption="千葉・柏駅の近くで合流か" angle={-1.5} />
        <Sequence from={F(at(3, '車で') - s(3))}>
          <Stamp text="車で宮城へ" x={470} y={K.y + 50} size={84} angle={6} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(4), to: s(5), src: 'SRC_SUSPECT',
    draw: (d) => (
      <>
        <Clipping src={I('suspect')} dur={d} caption="11月18日 誘拐の疑いで33歳の男を逮捕" angle={1.5} focus={[0.5, 0.35]} />
        <Sequence from={F(at(4, '逮捕') - s(4))}>
          <Stamp text="逮捕" x={620} y={K.y + 50} size={110} angle={8} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(5), to: s(6), src: 'SRC_SNS',
    draw: (d) => (
      <>
        <Clipping src={I('sns')} dur={d} caption="SNSの投稿をきっかけにやり取り" angle={-1.5} />
        <Sequence from={F(at(5, '誘拐') - s(5))}>
          <Stamp text="誘拐の疑い認める" x={150} y={K.y + 560} size={72} angle={-5} />
        </Sequence>
      </>
    ),
  },
  // ── Tìm thấy ──
  {
    from: s(6), to: at(6, '27日'), src: 'SRC_CAR',
    draw: (d) => <Clipping src={I('car')} dur={d} caption="防犯カメラなどで男の車を追跡" angle={1.5} />,
  },
  {
    from: at(6, '27日'), to: s(7), src: 'SRC_SLOPE',
    draw: (d) => <Clipping src={I('slope')} dur={d} caption="11月27日 七ヶ宿町の山林で発見" angle={-1.5} />,
  },
  {
    from: s(7), to: s(8), src: POLICE,
    draw: () => (
      <Card>
        <Label text="司法解剖の結果（女子生徒）" top={110} />
        <Headline text={'亡くなってから\n{およそ1か月}'} size={104} top={260} />
      </Card>
    ),
  },
  {
    from: s(8), to: s(9), src: 'SRC_HQ',
    draw: (d) => (
      <>
        <Clipping src={I('hq')} dur={d} caption="殺人・死体遺棄事件として捜査" angle={1.5} />
        <Sequence from={F(at(8, '合同捜査本部') - s(8))}>
          <Stamp text="合同捜査本部" x={380} y={K.y + 50} size={80} angle={6} />
        </Sequence>
      </>
    ),
  },
  {
    from: s(9), to: 999, src: POLICE,
    draw: () => (
      <Card>
        <Label text="もう1人の遺体" top={100} />
        <Headline text={'10代後半〜\n20代前半の{女性}か'} size={92} top={230} />
        <div style={{ position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: SERIF, fontWeight: 900, fontSize: 56, color: C.red }}>身元の確認が続く</div>
        <Reporter x={380} y={650} scale={0.6} mood="think" />
      </Card>
    ),
  },
];

const HOT = ['七ヶ宿町', '2人の遺体', '女子生徒', '司法解剖', '死因', '16歳', '10月25日', '柏駅', '宮城県', '18日', '33歳の男', '未成年者誘拐', 'SNS', '誘拐の疑い', '認めて', '防犯カメラ', '27日', '1か月', '殺人', '死体遺棄', '合同捜査本部', '女性', '身元'];

export const MiyagiSanrin: React.FC = () => (
  <NewsFrame
    title={'宮城の山林で2遺体\n1人は{不明の女子生徒}'}
    tag="事件"
    date="2026年11月30日"
    time={time}
    shots={SHOTS}
    hot={HOT}
    glyphs="宮城の山林で遺体人は不明女子生徒七ヶ宿町神奈川県警日に司法解剖死因横浜市高校年月駅まで送られ戻らず千葉柏で合流か車へ誘拐疑い歳男を逮捕投稿をきっかけにやり取り認める防犯カメラなど追跡発見結果亡くなってからおよそ1殺人死体遺棄事件として捜査合同本部もう代後半前半女性身元確認が続く共同通信テレビ朝日（）〜・"
  />
);
