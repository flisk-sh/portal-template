// Points of a map must not cover each other or leave the frame (kit/place.ts).
import { expect, test } from 'bun:test';
import { place, type Sized } from '../kit/place.ts';

const points = (n: number, w: number, next = 0, name = 'p'): Sized[] => Array.from({ length: n }, (_, i) => ({ id: `${name}${i}`, w: w - (i % 3) * 20, h: 36, next: next ? points(next, 110, 0, `${name}${i}-`) : undefined }));
const flat = (list: Sized[]): Sized[] => list.flatMap((p) => [p, ...flat(p.next ?? [])]);

for (const [name, w, h, around] of [
  ['a wide screen with the next level', 900, 720, points(9, 170, 2)],
  ['six points with four more each', 900, 720, points(6, 150, 4)],
  ['a phone', 358, 460, points(7, 130)],
  ['one point', 358, 460, points(1, 130)],
  ['none', 358, 460, []],
] as [string, number, number, Sized[]][]) {
  test(`${name}: nothing overlaps and all is inside`, () => {
    const mid = { id: 'mid', w: 120, h: 44 };
    const spots = place(mid, around, w, h);
    const size = new Map([mid, ...flat(around)].map((p) => [p.id, p]));
    expect(spots.length).toBe(size.size);
    expect(spots[0]).toEqual({ id: 'mid', x: w / 2, y: h / 2 });
    spots.forEach((a, i) => {
      const sa = size.get(a.id)!;
      expect([a.id, a.x >= sa.w / 2 && a.x <= w - sa.w / 2 && a.y >= sa.h / 2 && a.y <= h - sa.h / 2]).toEqual([a.id, true]);
      for (const b of spots.slice(i + 1)) {
        const sb = size.get(b.id)!;
        expect([a.id, b.id, Math.abs(a.x - b.x) >= (sa.w + sb.w) / 2 || Math.abs(a.y - b.y) >= (sa.h + sb.h) / 2]).toEqual([a.id, b.id, true]);
      }
    });
  });
}
