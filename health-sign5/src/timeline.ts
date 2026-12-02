/**
 * Giờ của từng cảnh lấy từ giọng đọc (src/timing.json, do `python -m doodle.voice` sinh ra, scripts/build.sh chép vào).
 * Cảnh nào ghi `lines` thì: bắt đầu ngay trước câu đầu của nó, kết thúc khi cảnh sau bắt đầu; chữ chính, dòng phụ,
 * từng cụm giải thích, từng mục ✔ hiện lúc chính chữ đó được đọc (tìm chữ đó trong các câu của cảnh). Mốc nào đã
 * ghi tay trong script.ts thì giữ nguyên.
 */
import type { Scene, ScriptInput, VideoScript } from './script';
import timingFile from './timing.json';

type Line = { text: string; start: number; end: number; chars: number[][] };
const timing = timingFile as { duration: number; lines: Line[] };

/** Cảnh hiện ra trước câu đầu của nó bấy nhiêu giây (để ảnh kịp hiện) */
const LEAD = 0.2;
/** Video dừng sau câu cuối bấy nhiêu giây */
const TAIL = 0.9;
/** Chữ chính của cảnh サイン bật vào trước lúc nó được đọc bấy nhiêu giây */
const EARLY = 0.1;

const plain = (text: string): string => text.replace(/[\n{}]/g, '');

/** Giây mà `text` bắt đầu được đọc trong các câu `among`, không sớm hơn `after` (null nếu không có trong lời đọc). */
export const spokenAt = (text: string, among: number[] | undefined, after = 0): number | null => {
  const want = plain(text);
  if (!want) return null;
  for (const index of among ?? []) {
    const line = timing.lines[index];
    if (!line) continue;
    for (let at = line.text.indexOf(want); at >= 0; at = line.text.indexOf(want, at + 1)) {
      const moment = line.chars[at] ? line.start + line.chars[at][0] : null;
      if (moment !== null && moment >= after) return moment;
    }
  }
  return null;
};

/** Điền `at` cho một dãy mục theo thứ tự: lúc được đọc (sau mục trước), không thì chia đều phần còn lại của cảnh. */
const timed = <T extends { text: string; at?: number }>(
  items: T[],
  among: number[] | undefined,
  from: number,
  to: number,
): (T & { at: number })[] => {
  let last = from;
  return items.map((item, index) => {
    const even = from + ((to - from) * (index + 1)) / (items.length + 1);
    const at = item.at ?? spokenAt(item.text, among, last) ?? Math.max(last + 0.3, even);
    last = at + 0.05;
    return { ...item, at };
  });
};

export const resolve = (input: ScriptInput): VideoScript => {
  const starts = input.scenes.map((scene, index) => {
    if (scene.start !== undefined) return scene.start;
    const first = timing.lines[scene.lines?.[0] ?? -1];
    if (!first) throw new Error(`scene "${scene.id}": no "start" and no line of the voice ("lines") in src/timing.json`);
    return index === 0 ? 0 : Math.max(0, first.start - LEAD);
  });
  const scenes = input.scenes.map((scene, index): Scene => {
    const start = starts[index];
    const end = scene.end ?? starts[index + 1] ?? timing.duration + TAIL;
    const narration = scene.narration ?? (scene.lines ?? []).map((line) => timing.lines[line]?.text ?? '').join('');
    const base = { ...scene, start, end, narration };
    switch (scene.type) {
      case 'hook':
        return { ...base, type: 'hook', headline: scene.headline };
      case 'title':
        return {
          ...base,
          type: 'title',
          headline: scene.headline,
          sub: scene.sub,
          subAt: scene.subAt ?? spokenAt(scene.sub, scene.lines) ?? start + (end - start) * 0.45,
        };
      case 'sign': {
        const spoken = spokenAt(scene.headline, scene.lines);
        const headlineAt = scene.headlineAt ?? (spoken === null ? start + 0.35 : Math.max(start + 0.2, spoken - EARLY));
        return {
          ...base,
          type: 'sign',
          number: scene.number,
          headline: scene.headline,
          headlineAt,
          explain: timed(scene.explain, scene.lines, headlineAt + 0.6, end),
        };
      }
      case 'check':
        return {
          ...base,
          type: 'check',
          headline: scene.headline,
          items: timed(scene.items, scene.lines, start + 0.8, end),
        };
      case 'card':
        return {
          ...base,
          type: 'card',
          keywords: scene.keywords,
          cards: [
            { image: scene.image, at: start },
            ...(scene.then ?? []).map((card, index, all) => ({
              image: card.image,
              at:
                spokenAt(card.from, scene.lines) ??
                start + ((end - start) * (index + 1)) / (all.length + 1),
            })),
          ],
          subs:
            scene.subs ??
            (scene.lines ?? []).map((index) => {
              const line = timing.lines[index];
              if (!line) throw new Error(`scene "${scene.id}": line ${index} is not in src/timing.json`);
              return { text: line.text, start: line.start, chars: line.chars };
            }),
        };
    }
  });
  return { ...input, scenes };
};
