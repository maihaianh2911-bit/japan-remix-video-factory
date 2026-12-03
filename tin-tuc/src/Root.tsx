import React from 'react';
import { Composition } from 'remotion';
import { FPS } from './time';
import { Hounichi } from './videos/Hounichi';
import { Ijime } from './videos/Ijime';
import { Seki } from './videos/Seki';
import { Daisanshi } from './videos/Daisanshi';
import { Bakurocho } from './videos/Bakurocho';
import hounichi from './videos/hounichi.timing.json';
import ijime from './videos/ijime.timing.json';
import seki from './videos/seki.timing.json';
import daisanshi from './videos/daisanshi.timing.json';
import bakurocho from './videos/bakurocho.timing.json';
import { Satocubs } from './videos/Satocubs';
import satocubs from './videos/satocubs.timing.json';
import { Ryukogo } from './videos/Ryukogo';
import ryukogo from './videos/ryukogo.timing.json';
import { Inouebam } from './videos/Inouebam';
import inouebam from './videos/inouebam.timing.json';
import { U17korea } from './videos/U17korea';
import u17korea from './videos/u17korea.timing.json';
import { Kumamoto } from './videos/Kumamoto';
import kumamoto from './videos/kumamoto.timing.json';
import { Tsukahara } from './videos/Tsukahara';
import tsukahara from './videos/tsukahara.timing.json';
import { Bamsaikosho } from './videos/Bamsaikosho';
import bamsaikosho from './videos/bamsaikosho.timing.json';
import { Bakurocho2 } from './videos/Bakurocho2';
import bakurocho2 from './videos/bakurocho2.timing.json';
import { Sakai } from './videos/Sakai';
import sakai from './videos/sakai.timing.json';
import { Trailer } from './videos/Trailer';
import trailer from './videos/trailer.timing.json';
import { Tsushima } from './videos/Tsushima';
import tsushima from './videos/tsushima.timing.json';

import { Sanbongi } from './videos/Sanbongi';
import sanbongi from './videos/sanbongi.timing.json';
import { Hakata } from './videos/Hakata';
import hakata from './videos/hakata.timing.json';
// Mỗi video tin một Composition (id = tên trong stories/).
export const Root: React.FC = () => (
  <>
    <Composition id="hounichi" component={Hounichi} durationInFrames={Math.ceil(hounichi.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ijime" component={Ijime} durationInFrames={Math.ceil(ijime.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="seki" component={Seki} durationInFrames={Math.ceil(seki.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="daisanshi" component={Daisanshi} durationInFrames={Math.ceil(daisanshi.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="bakurocho" component={Bakurocho} durationInFrames={Math.ceil(bakurocho.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="satocubs" component={Satocubs} durationInFrames={Math.ceil(satocubs.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="bakurocho2" component={Bakurocho2} durationInFrames={Math.ceil(bakurocho2.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="sakai" component={Sakai} durationInFrames={Math.ceil(sakai.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="trailer" component={Trailer} durationInFrames={Math.ceil(trailer.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="tsushima" component={Tsushima} durationInFrames={Math.ceil(tsushima.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="ryukogo" component={Ryukogo} durationInFrames={Math.ceil(ryukogo.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="inouebam" component={Inouebam} durationInFrames={Math.ceil(inouebam.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="u17korea" component={U17korea} durationInFrames={Math.ceil(u17korea.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="kumamoto" component={Kumamoto} durationInFrames={Math.ceil(kumamoto.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="sanbongi" component={Sanbongi} durationInFrames={Math.ceil(sanbongi.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="hakata" component={Hakata} durationInFrames={Math.ceil(hakata.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="tsukahara" component={Tsukahara} durationInFrames={Math.ceil(tsukahara.duration * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="bamsaikosho" component={Bamsaikosho} durationInFrames={Math.ceil(bamsaikosho.duration * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
