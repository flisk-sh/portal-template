// The cards with a cover (docs/adr/0006). The opening is looked at in a browser: the theme file loads stylesheets, which Bun does not.
import { expect, mock, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

mock.module('../kit/theme.ts', () => ({ theme: {} }));
const { colorOf, Cover, Covers, lettersOf, Sheet, Top } = await import('../kit/Show.tsx');
const { HereContext, pictureAt } = await import('../kit/here.ts');
const { LastGuard } = await import('../kit/Guard.tsx');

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
  expect(html).toContain('aria-hidden="true"><span class="show-tile" aria-hidden="true"><img src="https://flisk.si/assets/icons/websites.svg" alt=""/>');
});

test('a card without an address is not a link, and one to another site opens a new tab', () => {
  expect(renderToStaticMarkup(<Cover title="1. Paste a repo" />)).not.toContain('<a ');
  expect(renderToStaticMarkup(<Cover title="Grow" href="https://grow.flisk.si/" isExternal />)).toContain('target="_blank" rel="noopener"');
});

test('the top of a page has the colour of its portal, and letters when it has no picture', () => {
  const top = (picture?: string) => renderToStaticMarkup(<HereContext value={{ name: 'Flisk Ship', color: 'orange' }}><Top title="octo/shop" picture={picture} /></HereContext>);
  expect(top()).toContain('data-color="orange"');
  expect(top()).toContain('aria-hidden="true">S</span>');
  expect(top('ship')).toContain('icons/ship.svg');
});

test('a page has the picture of its row in the menu, or of the row above it', () => {
  const menu = [{ title: 'All', items: [{ label: 'Deploy', to: '/deploy', picture: 'ship' }, { label: 'Tools', picture: 'code', items: [{ label: 'SDK', to: '/connect' }] }] }];
  expect(pictureAt(menu, '/deploy')).toBe('ship');
  expect(pictureAt(menu, '/connect')).toBe('code');
  expect(pictureAt(menu, '/new')).toBeUndefined();
});

test('the top above a window says so, or it would take the whole height and leave the window none', () => {
  expect(renderToStaticMarkup(<Sheet isTop>top</Sheet>)).toContain('data-top="yes"');
  expect(renderToStaticMarkup(<Sheet>page</Sheet>)).not.toContain('data-top');
});

test('an error in the menu leaves words and a way on, never a blank page', () => {
  const guard = new LastGuard({ children: 'the portal' });
  expect(guard.render()).toBe('the portal');
  guard.state = LastGuard.getDerivedStateFromError(new TypeError('x is not a function'));
  const html = renderToStaticMarkup(guard.render());
  expect(html).toContain('TypeError: x is not a function');
  expect(html).toContain('Try again');
});
