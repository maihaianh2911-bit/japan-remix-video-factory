import React from 'react';
import { Composition, getInputProps } from 'remotion';
import { theme } from './theme';
import { resolve } from './timeline';
import { Video, type VideoProps } from './Video';
import { DEFAULT_VIDEO, videos } from './videos';

/** Video được chọn (scripts/build.sh truyền `--props '{"video":"<tên>"}'`) */
const name = String((getInputProps() as { video?: string }).video ?? DEFAULT_VIDEO);
const chosen = videos[name];
if (!chosen) throw new Error(`no video "${name}" in src/videos/index.ts (${Object.keys(videos).join(', ')})`);

/** Kịch bản với đủ mốc thời gian (lấy từ giọng đọc) */
const timed = resolve(chosen);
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
