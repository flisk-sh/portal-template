// The menu about one chosen thing (docs/adr/0005).
import { expect, test } from 'bun:test';
import { FolderIcon } from '@heroicons/react/24/outline';
import { findScreen } from '../kit/config.ts';
import { defineThings } from '../kit/things.ts';
import portal from '../portal.config.tsx';
import { project as projectThings } from '../src/projects.ts';

const things = defineThings({ base: '/p', screens: [{ part: '', label: 'Overview', icon: FolderIcon }, { part: 'deploy', label: 'Deploy', icon: FolderIcon }] });
const all = [{ id: 'a', name: 'Shop' }, { id: 'b c', name: 'Blog' }];
const words = { label: 'Your project', placeholder: 'Choose a project' };

test('the address says which thing and which screen', () => {
  expect(things.read('/p/a')).toEqual({ id: 'a', part: '' });
  expect(things.read('/p/a/deploy/')).toEqual({ id: 'a', part: 'deploy' });
  expect(things.read(things.path('b c', 'deploy'))).toEqual({ id: 'b c', part: 'deploy' });
  for (const other of ['/', '/p', '/p/', '/x/a', '/p/a/deploy/7', '/p/%zz']) expect(things.read(other)).toBeNull();
});

test('the menu is about the chosen thing, and choosing another one keeps the screen', () => {
  const { scope, first } = things.live(all, '/p/a/deploy', words);
  expect(scope).toEqual({ ...words, now: '/p/a/deploy', options: [{ label: 'Shop', to: '/p/a/deploy' }, { label: 'Blog', to: '/p/b%20c/deploy' }] });
  expect(first?.[0]?.items.map((i) => i.to)).toEqual(['/p/a', '/p/a/deploy']);
});

test('with nothing chosen the screens are still in the menu, and each one asks which thing', () => {
  const asks = [{ title: 'Your project', isTitleHidden: false, items: [{ label: 'Deploy', icon: FolderIcon, to: '/deploy' }] }];
  // Another page, a thing that is gone, a person without things, and a signed-out visitor.
  for (const [list, at] of [[all, '/'], [all, '/p/gone/deploy'], [[], '/p/a'], [null, '/']] as const) expect(things.live(list, at, words).first).toEqual(asks);
  expect(things.live(all, '/', words).scope).toEqual({ ...words, now: undefined, options: [{ label: 'Shop', to: '/p/a' }, { label: 'Blog', to: '/p/b%20c' }] });
  expect(things.live(all, '/deploy', words).scope?.options[0]?.to).toBe('/p/a/deploy');
  for (const none of [[], null]) expect(things.live(none, '/', words).scope).toBeUndefined();
});

test('while the list is read, the menu is about the thing in the address', () => {
  expect(things.live(null, '/p/a/deploy', words).first?.[0]?.items.map((i) => i.to)).toEqual(['/p/a', '/p/a/deploy']);
});

test('every screen of a project can be opened with nothing chosen', () => {
  for (const { part } of projectThings.screens) expect([part, Boolean(findScreen(portal.screens, `/${part}`))]).toEqual([part, true]);
});

test('a list of screens that cannot work is refused at the start', () => {
  const s = (part: string) => ({ part, label: part, icon: FolderIcon });
  expect(() => defineThings({ base: 'p', screens: [s('')] })).toThrow();
  expect(() => defineThings({ base: '/p', screens: [s('deploy')] })).toThrow();
  expect(() => defineThings({ base: '/p', screens: [s(''), s('x'), s('x')] })).toThrow();
});

test('every address written in the source has a screen', async () => {
  for await (const file of new Bun.Glob('src/**/*.tsx').scan('.')) {
    const text = await Bun.file(file).text();
    for (const [, to] of text.matchAll(/(?:\bto: |href=\{?)['"`](\/[^'"`#?$]*)/g)) if (!/^\/(start|api)\b/.test(to!)) expect([file, to, Boolean(findScreen(portal.screens, to!))]).toEqual([file, to, true]);
  }
});
