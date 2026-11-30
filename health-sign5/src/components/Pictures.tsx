import React from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from 'remotion';
import type { Picture } from '../script';
import { KenBurnsImage } from './KenBurnsImage';

type Props = {
  /** Các ảnh của cảnh, theo thứ tự hiện */
  pictures: Picture[];
  durationInFrames: number;
};

/** Ảnh sau mờ dần đè lên ảnh trước trong bấy nhiêu frame */
const FADE = 8;

const Fade: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const frame = useCurrentFrame();
  const opacity = on ? interpolate(frame, [0, FADE], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

/** Các ảnh của một cảnh, chia đều thời gian; mỗi ảnh zoom chậm trong phần của nó. */
export const Pictures: React.FC<Props> = ({ pictures, durationInFrames }) => {
  const share = durationInFrames / pictures.length;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {pictures.map((picture, index) => {
        const from = Math.round(share * index);
        const length = durationInFrames - from;
        return (
          <Sequence key={`${picture.src}-${index}`} from={from} durationInFrames={length} layout="none">
            <Fade on={index > 0}>
              <KenBurnsImage
                src={picture.src}
                position={picture.position}
                zoom={picture.zoom}
                durationInFrames={Math.round(share) + FADE}
              />
            </Fade>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** Ảnh chính của cảnh rồi tới các ảnh thêm. */
export const picturesOf = (scene: { image: string; imagePosition?: string; imageZoom?: number; images?: Picture[] }): Picture[] => [
  { src: scene.image, position: scene.imagePosition, zoom: scene.imageZoom },
  ...(scene.images ?? []),
];
