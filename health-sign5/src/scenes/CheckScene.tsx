import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Headline } from '../components/Headline';
import { Pictures, picturesOf } from '../components/Pictures';
import { SafeFrame } from '../components/SafeFrame';
import { Scrim } from '../components/Scrim';
import { Sfx } from '../components/Sfx';
import { SourceLine } from '../components/SourceLine';
import type { CheckScene as CheckData, VideoScript } from '../script';
import { theme } from '../theme';
import { fitFontSize } from '../text';
import { f, safeWidth } from '../time';

type Props = { scene: CheckData; script: VideoScript; durationInFrames: number };

const ENTER = 8;
const BOX = 84;

/** Bảng ✔: tiêu đề ở trên, mỗi dấu hiệu một dòng, ô vuông được đánh dấu khi dòng đó được đọc. */
export const CheckScene: React.FC<Props> = ({ scene, script, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const width = safeWidth - 40;
  const longest = scene.items.reduce((a, b) => (a.length >= b.text.length ? a : b.text), '');
  const fontSize = fitFontSize(longest, theme.size.explain + 6, width - BOX - 60 - 56);

  return (
    <AbsoluteFill>
      <Pictures pictures={picturesOf(scene)} durationInFrames={durationInFrames} />
      <Scrim dim={0.5} />
      <SafeFrame style={{ justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, marginBottom: 56 }}>
          <Headline text={scene.headline} size={theme.size.headline} enterFrame={ENTER} />
          <div
            style={{
              boxSizing: 'border-box',
              width,
              padding: '34px 28px',
              borderRadius: 28,
              backgroundColor: theme.colors.boxBg,
              border: `2px solid ${theme.colors.boxBorder}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 26,
            }}
          >
            {scene.items.map((item) => {
              const at = f(item.at - scene.start);
              const s = spring({ frame: frame - at, fps, config: theme.motion.pop });
              const on = frame >= at;
              return (
                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                  <div
                    style={{
                      width: BOX,
                      height: BOX,
                      flexShrink: 0,
                      borderRadius: 18,
                      border: `6px solid ${on ? theme.colors.accent : theme.colors.dotOff}`,
                      backgroundColor: on ? theme.colors.accent : 'transparent',
                      color: theme.colors.accentDark,
                      fontFamily: theme.font.family,
                      fontWeight: theme.font.title,
                      fontSize: 64,
                      lineHeight: `${BOX}px`,
                      textAlign: 'center',
                      boxSizing: 'border-box',
                    }}
                  >
                    <span style={{ display: 'inline-block', transform: `scale(${interpolate(s, [0, 1], [0, 1])})`, marginTop: -8 }}>
                      {on ? '✓' : ''}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: theme.font.family,
                      fontWeight: theme.font.title,
                      fontSize,
                      lineHeight: 1.2,
                      color: on ? theme.colors.text : theme.colors.textDim,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ paddingBottom: 14 }}>
          <SourceLine text={script.source} enterFrame={ENTER + 10} />
        </div>
      </SafeFrame>
      <Sfx name="whoosh" at={0} volume={script.sfxVolume * 0.8} />
      {scene.items.map((item) => (
        <Sfx key={item.text} name="pop" at={f(item.at - scene.start)} volume={script.sfxVolume} />
      ))}
    </AbsoluteFill>
  );
};
