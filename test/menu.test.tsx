// The rows of the menu. How they look is seen in a browser; here is what they are made of.
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { CubeIcon, HomeIcon } from '@heroicons/react/24/outline';
import { SideNav } from '@astryxdesign/core/SideNav';
import { renderToStaticMarkup } from 'react-dom/server';
import { LookProvider } from '../kit/look.tsx';
import { MenuItems, Sidebar } from '../kit/Menu.tsx';
import { SessionProvider } from '../kit/session.tsx';
import type { MenuItem } from '../kit/config.ts';

const draw = (items: MenuItem[], path = '/') => renderToStaticMarkup(<SideNav><MenuItems items={items} path={path} /></SideNav>);

test('a row with a line icon keeps the room of a picture, so the words of all rows start in one line', () => {
  const html = draw([{ label: 'Rules', to: '/rules', icon: CubeIcon }]);
  expect(html).toContain('astryx-center');
  expect(html).toContain('24px');
  expect(draw([{ label: 'Home', to: '/', icon: HomeIcon, picture: 'websites' }])).toContain('assets/icons/websites.svg');
});

test('the lit row shows its filled icon, the others their line icon', () => {
  const filled = () => <svg data-filled="" />;
  const items = [{ label: 'One', to: '/one', icon: CubeIcon, selectedIcon: filled }, { label: 'Two', to: '/two', icon: CubeIcon, selectedIcon: filled }];
  expect(draw(items, '/one').match(/data-filled/g)).toHaveLength(1);
  expect(draw(items, '/three')).not.toContain('data-filled');
});

test('a row in the drawer of a phone has the room a finger needs', () => {
  const css = readFileSync('kit/show.css', 'utf8');
  expect(css).toMatch(/\.astryx-mobile-nav \.astryx-side-nav-item[^{]*\{ min-height: 44px; \}/);
});

test('the menu stands as in the mock-up the owner approved (docs/adr/0010)', () => {
  const config = { name: 'Flisk Demo', slug: 'demo', icon: HomeIcon, links: [], screens: [], create: { label: 'New project', to: '/new' }, menu: [{ title: 'Demo', items: [{ label: 'Providers', to: '/providers' }] }] };
  const live = {
    scope: { label: 'Your project', placeholder: 'Choose a project', now: '/p/a', options: [{ label: 'octo/shop', to: '/p/a', about: 'Live at shop.example.com' }] },
    first: [{ title: 'Your project', isTitleHidden: true, items: [{ label: 'Deploy', to: '/p/a', signal: { text: 'Live', tone: 'good' as const } }, { label: 'Checks', to: '/p/a/checks', signal: { text: '1 failing', tone: 'bad' as const } }] }],
    alert: { title: 'A key is in your code', action: 'Fix it', to: '/p/a/checks' },
  };
  const html = renderToStaticMarkup(<LookProvider slug="demo"><SessionProvider hasSignIn={false}><Sidebar config={config} live={live} path="/p/a" onSearch={() => {}} /></SessionProvider></LookProvider>);
  const at = ['data-part="head"', 'data-part="search"', 'data-part="choice"', '>Deploy<', '>Checks<', 'data-part="alert"', 'data-part="rest"', '>New project<', '>Providers<', 'data-part="more"', '>Appearance'].map((part) => [part, html.indexOf(part)] as const);
  expect(at.filter(([, i]) => i < 0)).toEqual([]);
  expect(at.map(([part]) => part)).toEqual([...at].sort((a, b) => a[1] - b[1]).map(([part]) => part));
  expect(html).toContain('data-tone="good">Live<');
  expect(html).toContain('data-tone="bad">1 failing<');
  // One row of pictures, which ends with the way to every site.
  const more = html.slice(html.indexOf('data-part="more"'));
  expect(more.match(/assets\/icons\//g)!.length).toBeLessThanOrEqual(6);
  expect(more).toContain('flisk-tools.svg');
});

test('a signed-in person has one Usage row, which a portal with its own Usage screen does not get twice', () => {
  const had = { document: globalThis.document, location: globalThis.location };
  Object.assign(globalThis, { document: { cookie: '__Host-flisk_demo_who=7.ana' }, location: { protocol: 'https:', pathname: '/', search: '' } });
  const config = (rows: MenuItem[]) => ({ name: 'Flisk Demo', slug: 'demo', icon: HomeIcon, links: [], screens: [], menu: [{ title: 'Demo', items: rows }] });
  const draw = (rows: MenuItem[], signedIn = true) => renderToStaticMarkup(<LookProvider slug="demo"><SessionProvider hasSignIn={signedIn} whoCookieOf="demo"><Sidebar config={config(rows)} live={{}} path="/" onSearch={() => {}} /></SessionProvider></LookProvider>);
  try {
    const usage = 'href="https://platform.flisk.si/usage"';
    expect(draw([{ label: 'Providers', to: '/providers' }]).split(usage).length).toBe(2);
    expect(draw([{ label: 'Usage', to: '/usage' }])).not.toContain(usage);
    expect(draw([], false)).not.toContain(usage);
  } finally { Object.assign(globalThis, had); }
});
