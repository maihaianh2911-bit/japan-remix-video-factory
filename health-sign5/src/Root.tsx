import React from 'react';
import { Composition } from 'remotion';
import { script } from './script';
import { theme } from './theme';
import { resolve } from './timeline';
import { Video, type VideoProps } from './Video';

/** Kịch bản với đủ mốc thời gian (lấy từ giọng đọc) */
const timed = resolve(script);
const totalSeconds = timed.scenes[timed.scenes.length - 1].end;

export const Root: React.FC = () => {
  const { width, height, fps } = theme.video;
  // "Video" là tên dùng từ 30/11/2026; "Intro" giữ lại cho các lệnh cũ.
  return (
    <>
      {['Video', 'Intro'].map((id) => (
        <Composition
          key={id}
          id={id}
          component={Video}
          width={width}
          height={height}
          fps={fps}
          durationInFrames={Math.round(totalSeconds * fps)}
          defaultProps={{ script: timed, showSafeArea: false } satisfies VideoProps}
        />
      ))}
    </>
  );
};
