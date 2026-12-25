// The window tells the app inside what the screen is about, so it must not tell anybody else.
import { expect, test } from 'bun:test';
import { isReady } from '../kit/Window.tsx';

const src = 'https://chat.flisk.si/embed';
const inside = {} as Window;
const from = (over: object) => ({ origin: 'https://chat.flisk.si', source: inside, data: { type: 'chat:ready' }, ...over });

test('only the page in the window can say that it is ready', () => {
  expect(isReady(from({}), src, inside)).toBe(true);
  expect(isReady(from({ origin: 'https://evil.example' }), src, inside)).toBe(false);
  expect(isReady(from({ source: {} }), src, inside)).toBe(false);
  for (const data of [null, 'x', {}, { type: 'chat:fill' }]) expect(isReady(from({ data }), src, inside)).toBe(false);
});
