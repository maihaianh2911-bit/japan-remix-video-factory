/**
 * Kịch bản của từng video, theo tên thư mục stories/<tên>/. scripts/build.sh <tên> chọn video bằng
 * `--props '{"video":"<tên>"}'`; không ghi gì thì là bản thử suimin-thu. Video mới: thêm file ở đây.
 */
import type { ScriptInput } from '../script';
import { script as earthing } from './earthing';
import { script as ofuro } from './ofuro';
import { script as suiminThu } from './suimin-thu';
import { script as teion } from './teion';

export const videos: Record<string, ScriptInput> = {
  'suimin-thu': suiminThu,
  earthing,
  ofuro,
  teion,
};

export const DEFAULT_VIDEO = 'suimin-thu';
