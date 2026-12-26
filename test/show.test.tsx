// The cards with a cover (docs/adr/0006). The opening is looked at in a browser: the theme file loads stylesheets, which Bun does not.
import { expect, mock, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

mock.module('../kit/theme.ts', () => ({ theme: {} }));
const { colorOf, Cover, Covers, lettersOf } = await import('../kit/Show.tsx');

test('a name always has the same colour', () => {
  expect(colorOf('octo/shop')).toBe(colorOf('octo/shop'));
  expect(new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(colorOf)).size).toBe(8);
});

test('a thing without a picture shows letters a person expects', () => {
  expect(lettersOf('octo/shop')).toBe('S');
  expect(lettersOf('corner-bakery.com')).toBe('CB');
  expect(lettersOf('https://www.example.com/')).toBe('E');
  expect(lettersOf('Мій сайт')).toBe('МС');
  expect(lettersOf('')).toBe('?');
});

test('a card is one link with the name it is given, and its cover is not read out', () => {
  const html = renderToStaticMarkup(<Covers><Cover title="React" label="Start with React" href="/start" picture="websites" /></Covers>);
  expect(html.match(/<a /g)).toHaveLength(1);
  expect(html).toContain('<a href="/start" aria-label="Start with React">React</a>');
  expect(html).toContain('aria-hidden="true"><span class="show-tile"><img src="https://flisk.si/assets/icons/websites.svg" alt=""/>');
});

test('a card without an address is not a link, and one to another site opens a new tab', () => {
  expect(renderToStaticMarkup(<Cover title="1. Paste a repo" />)).not.toContain('<a ');
  expect(renderToStaticMarkup(<Cover title="Grow" href="https://grow.flisk.si/" isExternal />)).toContain('target="_blank" rel="noopener"');
});
