// Who is signed in, from a cookie, and the height of a page in a frame.
import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createWorker } from '../kit/server/portal.ts';
import { forgetWho, whoCookie } from '../kit/server/who.js';
import { SessionProvider, useSession } from '../kit/session.tsx';
import { heightOf } from '../kit/Window.tsx';
import { readWho } from '../kit/who.ts';

const env = { PUBLIC_ORIGIN: 'https://try.flisk.si' };

test('what the Worker writes, the page reads', () => {
  const cookie = whoCookie(env, 'try', { login: 'ana-b', id: 7 }, { days: 7, marks: ['reviewer'] });
  expect(cookie).toBe('__Host-flisk_try_who=7.ana-b.reviewer; Path=/; Secure; SameSite=Lax; Max-Age=604800');
  expect(cookie).not.toContain('HttpOnly');
  expect(readWho(`a=1; ${cookie.split(';')[0]}; flisk_try=x`, 'try')).toEqual({ id: 7, login: 'ana-b', marks: ['reviewer'] });
  expect(readWho(forgetWho(env, 'try').split(';')[0] ?? '', 'try')).toBeNull();
  // Over https a plain cookie, which another address of flisk.si can write, says nothing.
  expect(readWho('flisk_try_who=9.eve', 'try')).toBeNull();
  expect(readWho('flisk_try_who=9.eve', 'try', false)).toEqual({ id: 9, login: 'eve' });
  for (const bad of ['', 'flisk_other_who=7.ana', 'flisk_try_who=ana.7', 'flisk_try_who=7']) expect(readWho(bad, 'try')).toBeNull();
});

test('with the cookie nothing is asked and nobody is unknown', () => {
  const Show = () => { const { who } = useSession(); return JSON.stringify(who === undefined ? 'asking' : who); };
  expect(renderToString(createElement(SessionProvider, { whoCookieOf: 'try', children: createElement(Show) }))).toBe('null');
});

test('a Worker with the cookie clears it when nobody is signed in', async () => {
  const worker = createWorker({ slug: 'try', hasWhoCookie: true });
  const res = await worker.handle(new Request(`${env.PUBLIC_ORIGIN}/api/things`), { ...env, LOGIN_ORIGIN: '', LOGIN_PUBLIC_KEY: '', SESSION_SECRET: 'x' });
  expect(res.status).toBe(401);
  expect(res.headers.getSetCookie()[0]).toContain('__Host-flisk_try_who=;');
});

test('only the page inside says how tall it is', () => {
  const inside = {};
  const e = { origin: 'https://try.flisk.si', source: inside as MessageEventSource, data: { type: 'card:height', height: 312.4 } };
  expect(heightOf(e, e.origin, inside)).toBe(313);
  expect(heightOf(e, 'https://other.si', inside)).toBe(0);
  expect(heightOf(e, e.origin, {})).toBe(0);
  expect(heightOf({ ...e, data: { type: 'card:ready' } }, e.origin, inside)).toBe(0);
});
