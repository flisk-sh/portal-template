// The rows of the menu. How they look is seen in a browser; here is what they are made of.
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { CubeIcon, HomeIcon } from '@heroicons/react/24/outline';
import { SideNav } from '@astryxdesign/core/SideNav';
import { renderToStaticMarkup } from 'react-dom/server';
import { MenuItems } from '../kit/Menu.tsx';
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
