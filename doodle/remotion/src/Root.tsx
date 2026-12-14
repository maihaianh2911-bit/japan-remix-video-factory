import React from 'react';
import {Composition} from 'remotion';
import '@fontsource/zen-maru-gothic/700.css';
import '@fontsource/yusei-magic/400.css';
import {Subway, SUBWAY_SECONDS} from './Subway';
import {ShinkansenVideo, SHINKANSEN_SECONDS} from './Shinkansen';
import {TenjiVideo, TENJI_SECONDS} from './Tenji';
import {MukadeVideo, MUKADE_SECONDS} from './Mukade';
import {KokoroVideo, KOKORO_SECONDS} from './Kokoro';
import {UsoVideo, USO_SECONDS} from './Uso';
import {SetagayaVideo, SetagayaTrial, SETAGAYA_SECONDS, SETAGAYA_TRIAL_SECONDS} from './Setagaya';
import {KodokushiVideo, KODOKUSHI_SECONDS} from './Kodokushi';
import {FeeneyThuVideo, FEENEY_THU_SECONDS} from './FeeneyThu';
import {CurieTokkyoVideo, CURIE_TOKKYO_SECONDS} from './CurieTokkyo';
import {HepburnUnicefVideo, HEPBURN_UNICEF_SECONDS} from './HepburnUnicef';
import {Kenh8Thu15Video, KENH8_THU15_SECONDS} from './Kenh8Thu15';

export const Root: React.FC = () => (
  <>
    <Composition id="Subway" component={Subway} durationInFrames={Math.round(SUBWAY_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Shinkansen" component={ShinkansenVideo} durationInFrames={Math.round(SHINKANSEN_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Tenji" component={TenjiVideo} durationInFrames={Math.round(TENJI_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Mukade" component={MukadeVideo} durationInFrames={Math.round(MUKADE_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Kokoro" component={KokoroVideo} durationInFrames={Math.round(KOKORO_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Uso" component={UsoVideo} durationInFrames={Math.round(USO_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Setagaya" component={SetagayaVideo} durationInFrames={Math.round(SETAGAYA_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SetagayaThu" component={SetagayaTrial} durationInFrames={Math.round(SETAGAYA_TRIAL_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Kodokushi" component={KodokushiVideo} durationInFrames={Math.round(KODOKUSHI_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FeeneyThu" component={FeeneyThuVideo} durationInFrames={Math.round(FEENEY_THU_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CurieTokkyo" component={CurieTokkyoVideo} durationInFrames={Math.round(CURIE_TOKKYO_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="HepburnUnicef" component={HepburnUnicefVideo} durationInFrames={Math.round(HEPBURN_UNICEF_SECONDS * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Kenh8Thu15" component={Kenh8Thu15Video} durationInFrames={Math.round(KENH8_THU15_SECONDS * 30)} fps={30} width={1080} height={1920} />
  </>
);
