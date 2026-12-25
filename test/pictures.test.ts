// The pictures of the menu are files of flisk.si, so a wrong name would show a letter in place of a picture.
import { expect, test } from 'bun:test';
import { CubeIcon } from '@heroicons/react/24/outline';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { MenuItem } from '../kit/config.ts';
import { Page } from '../kit/Page.tsx';
import { SignIn } from '../kit/states.tsx';
import portal from '../portal.config.tsx';
import { project } from '../src/projects.ts';

const all = (items: readonly MenuItem[]): MenuItem[] => items.flatMap((i) => [i, ...all(i.items ?? [])]);

test('every item with an icon has a picture, so the words of the menu stand in one line', () => {
  const items = [...all(portal.menu.flatMap((s) => s.items)), ...project.menu('a')].filter((i) => i.icon);
  expect(items.length).toBeGreaterThan(5);
  for (const i of items) expect([i.label, i.picture]).toEqual([i.label, expect.stringMatching(/^[a-z0-9-]+$/)]);
  expect(new Set(items.map((i) => i.picture)).size).toBe(items.length);
});

test('a page names the service that does its work, and the picture says nothing twice to a screen reader', () => {
  const html = (from?: { name: string; picture: string }) => renderToStaticMarkup(createElement(Page, { title: 'Deploy', from, children: null }));
  expect(html({ name: 'Flisk Ship', picture: 'ship' })).toMatch(/<[^>]*aria-hidden="true"[^>]*>.*https:\/\/flisk\.si\/assets\/icons\/ship\.svg.*Flisk Ship/);
  expect(html()).not.toContain('assets/icons');
});

test('the sign-in in place of a page says which page it opens', () => {
  Object.assign(globalThis, { location: new URL('https://portal.flisk.si/deploy') }); // the button comes back to the open address
  expect(renderToStaticMarkup(createElement(SignIn, { name: 'Portal', title: 'Deploy', icon: CubeIcon }))).toMatch(/<h1[^>]*>Deploy<\/h1>.*Sign in to Portal to open this page/);
  Reflect.deleteProperty(globalThis, 'location');
});
