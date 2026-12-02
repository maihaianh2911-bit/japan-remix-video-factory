import React from 'react';
import { AbsoluteFill, Img, interpolate, interpolateColors, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadDefaultJapaneseParser } from 'budoux';
import type { CardScene as CardData, SubLine } from '../script';
import { theme } from '../theme';
import { f } from '../time';

type Props = { scene: CardData; durationInFrames: number; compact?: boolean };

/**
 * Tranh vuông: trong vùng an toàn (trái 60, phải 140), sát dưới thanh trên cùng của TikTok; phụ đề dưới tranh.
 * Không người dẫn: tranh 870, phụ đề tới trên dải 380 px cuối (chữ, tên kênh của TikTok).
 * Có người dẫn (compact): tranh 780, phụ đề ngay dưới tranh (4 dòng), người dẫn đứng dưới phụ đề (components/Presenter).
 */
const layout = (compact: boolean) => {
  const card = compact ? { left: 110, top: 170, size: 780 } : { left: 70, top: 200, size: 870 };
  const top = card.top + card.size + (compact ? 30 : 46);
  const bottom = compact ? top + 380 : theme.video.height - theme.safe.bottom;
  return { CARD: card, SUB: { top, bottom, left: 60, width: 880 } };
};
const SUB_WIDTH = 880;
const SUB_SIZE = 64;
/** Một chữ sáng lên trong bấy nhiêu frame từ lúc được đọc */
const LIGHT = 4;
const DIM = 'rgba(255,255,255,0.42)';
const DIM_ACCENT = 'rgba(255,214,10,0.5)';

/** Tách câu thành cụm từ (BudouX): phụ đề chỉ xuống dòng giữa hai cụm, không cắt đôi một từ */
const parser = loadDefaultJapaneseParser();

/** Cỡ chữ phụ đề: thu nhỏ khi câu dài quá 4 dòng */
const subSize = (chars: number): number => {
  const perRow = Math.floor(SUB_WIDTH / SUB_SIZE);
  return chars <= perRow * 4 ? SUB_SIZE : Math.floor(SUB_WIDTH / Math.ceil(chars / 4));
};

/** Vị trí các chữ thuộc từ khóa (tô vàng) */
const accented = (text: string, keywords: string[] | undefined): boolean[] => {
  const marks = Array.from(text, () => false);
  for (const word of keywords ?? []) {
    for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
      for (let i = at; i < at + word.length; i++) marks[i] = true;
    }
  }
  return marks;
};

/** Câu đọc, cắt thành cụm ở 、。 để xuống dòng đúng chỗ ngắt; mỗi chữ sáng lên đúng lúc giọng đọc tới nó. */
const Subtitle: React.FC<{ sub: SubLine; keywords?: string[]; sceneStart: number }> = ({ sub, keywords, sceneStart }) => {
  const frame = useCurrentFrame();
  const chars = Array.from(sub.text);
  const marks = accented(sub.text, keywords);
  const size = subSize(chars.length);
  // các cụm từ, mỗi cụm là danh sách vị trí chữ trong câu
  const phrases: number[][] = [];
  let next = 0;
  for (const chunk of parser.parse(sub.text)) {
    const length = Array.from(chunk).length;
    phrases.push(Array.from({ length }, (_, k) => next + k));
    next += length;
  }

  return (
    <div
      style={{
        fontFamily: theme.font.family,
        fontWeight: theme.font.title,
        fontSize: size,
        lineHeight: 1.42,
        textAlign: 'center',
        lineBreak: 'strict',
        textWrap: 'balance',
        textShadow: '0 4px 10px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.9)',
      }}
    >
      {phrases.map((phrase, p) => (
        <span key={p} style={{ display: 'inline-block' }}>
          {phrase.map((i) => {
            const at = f(sub.start + (sub.chars[i]?.[0] ?? 0) - sceneStart);
            const color = interpolateColors(
              frame,
              [at, at + LIGHT],
              marks[i] ? [DIM_ACCENT, theme.colors.accent] : [DIM, theme.colors.text],
            );
            return (
              <span key={i} style={{ color }}>
                {chars[i]}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

/** Cảnh tranh: tranh vuông nguyên vẹn trên nền mờ của chính nó, phụ đề sáng dần bên dưới. */
export const CardScene: React.FC<Props> = ({ scene, durationInFrames, compact = false }) => {
  const { CARD, SUB } = layout(compact);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: theme.motion.soft });
  // tranh bật vào nhẹ rồi tiến chậm về phía người xem suốt cảnh (không cắt mất chữ của tranh)
  const scale =
    interpolate(pop, [0, 1], [0.94, 1]) *
    interpolate(frame, [0, Math.max(1, durationInFrames)], [1, 1.035], { extrapolateRight: 'clamp' });
  const drift = interpolate(frame, [0, Math.max(1, durationInFrames)], [1.12, 1.2], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0a08' }}>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(scene.image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(34px) brightness(0.42) saturate(1.1)',
            transform: `scale(${drift})`,
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)' }}
      />
      <div
        style={{
          position: 'absolute',
          left: CARD.left,
          top: CARD.top,
          width: CARD.size,
          height: CARD.size,
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 28px 70px rgba(0,0,0,0.7), 0 0 0 3px rgba(255,240,210,0.35)',
        }}
      >
        <Img src={staticFile(scene.image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: SUB.left,
          top: SUB.top,
          width: SUB.width,
          height: SUB.bottom - SUB.top,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
        }}
      >
        {scene.subs.map((sub, i) => (
          <Subtitle key={i} sub={sub} keywords={scene.keywords} sceneStart={scene.start} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
