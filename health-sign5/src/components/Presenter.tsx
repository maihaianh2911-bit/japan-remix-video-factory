import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme';

/** Người dẫn: ảnh nền trong suốt 640×612 (đầu tới ngực, hai bên và chân đã làm mờ), hiện ở góc dưới bên trái. */
const WIDTH = 520;
const HEIGHT = Math.round((WIDTH * 612) / 640);
const LEFT = 0;
/** Ngay dưới phụ đề của cảnh tranh (compact): phụ đề kết thúc ở y 1360 */
const TOP = 1350;

/** Người dẫn đứng suốt video: trượt lên lúc mở đầu, rồi thở nhẹ (phóng to thu nhỏ rất ít), không theo cảnh. */
export const Presenter: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: theme.motion.soft });
  const breathe = 1 + 0.012 * Math.sin((frame / fps) * ((2 * Math.PI) / 4));
  return (
    <div
      style={{
        position: 'absolute',
        left: LEFT,
        top: TOP,
        width: WIDTH,
        height: HEIGHT,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [60, 0])}px) scale(${breathe})`,
        transformOrigin: '50% 100%',
        filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.55))',
      }}
    >
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%' }} />
    </div>
  );
};
