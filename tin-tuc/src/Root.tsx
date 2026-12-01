import React from 'react';
import { Composition } from 'remotion';
import { FPS } from './time';
import { Hounichi } from './videos/Hounichi';
import { Ijime } from './videos/Ijime';
import { Seki } from './videos/Seki';
import { Daisanshi } from './videos/Daisanshi';
import hounichi from './videos/hounichi.timing.json';
import ijime from './videos/ijime.timing.json';
import seki from './videos/seki.timing.json';
import daisanshi from './videos/daisanshi.timing.json';
import { SeiyaPadres } from './videos/SeiyaPadres';
import { MiyagiSanrin } from './videos/MiyagiSanrin';
import seiyaPadres from './videos/seiya-padres.timing.json';
import miyagiSanrin from './videos/miyagi-sanrin.timing.json';

// Mỗi video tin một Composition (id = tên trong stories/).
export const Root: React.FC = () => (
  <>
    <Composition id="hounichi" component={Hounichi} durationInFrames={Math.ceil(hounichi.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ijime" component={Ijime} durationInFrames={Math.ceil(ijime.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="seki" component={Seki} durationInFrames={Math.ceil(seki.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="daisanshi" component={Daisanshi} durationInFrames={Math.ceil(daisanshi.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="seiya-padres" component={SeiyaPadres} durationInFrames={Math.ceil(seiyaPadres.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="miyagi-sanrin" component={MiyagiSanrin} durationInFrames={Math.ceil(miyagiSanrin.duration * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
