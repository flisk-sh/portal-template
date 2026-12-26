// A chart says its numbers in words too, for people who cannot see the picture (kit/Chart.tsx).
import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import Chart, { Spark } from '../kit/Chart.tsx';

const series = [{ key: 'a', label: 'Apples' }, { key: 'p', label: 'Pears' }];
const rows = [{ at: 'Mon', a: 1, p: 2 }, { at: 'Tue', a: 2, p: 1 }];
const count = (text: string, word: string) => text.split(word).length - 1;

test('a race has its places in a table, and no legend, because the name stands at each line', () => {
  const race = renderToString(createElement(Chart, { label: 'Who is first', kind: 'rank', series, rows }));
  expect(race).toContain('aria-label="Who is first"');
  for (const word of ['Mon', 'Tue', 'Apples', 'Pears']) expect(race).toContain(word);
  const lines = renderToString(createElement(Chart, { label: 'Fruit', series, rows }));
  expect(count(lines, 'Apples')).toBe(count(race, 'Apples') + 1);
});

test('a small line is a picture with words, also when it is flat or empty', () => {
  for (const values of [[1, 5, 3], [4, 4], []]) expect(renderToString(createElement(Spark, { label: 'From 1 to 3', values }))).toContain('aria-label="From 1 to 3"');
});
