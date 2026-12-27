// A portal without sign-in must not ask the Worker who is there (docs/adr/0004): every page view of a robot would cost a request.
import { expect, spyOn, test } from 'bun:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { call, SessionProvider, useSession } from '../kit/session.tsx';

const Show = () => { const { who, hasSignIn } = useSession(); return JSON.stringify([who === undefined ? 'asking' : who, hasSignIn]); };
const html = (hasSignIn?: boolean) => renderToString(createElement(SessionProvider, { hasSignIn, children: createElement(Show) })).replaceAll('&quot;', '"');

test('with sign-in the page asks, without it nobody is signed in from the start', () => {
  expect(html()).toBe('["asking",true]');
  expect(html(false)).toBe('[null,false]');
});

test('a read that is refused signs out only a page that knew the person from its cookie', async () => {
  const fetched = spyOn(globalThis, 'fetch').mockImplementation((async () => Response.json({ error: 'Sign in first.' }, { status: 401 })) as unknown as typeof fetch);
  let out = 0;
  const told = () => { out++; };
  addEventListener('portal:signed-out', told);
  try {
    const refused = async (whoCookieOf?: string, method?: string) => {
      renderToString(createElement(SessionProvider, { whoCookieOf, children: createElement(Show) }));
      out = 0;
      await expect(call('/api/log', { method })).rejects.toThrow('Sign in first.');
      return out;
    };
    expect(await refused()).toBe(0); // Ship says it next to the log that was being read
    expect(await refused('try')).toBe(1);
    expect(await refused('try', 'POST')).toBe(0);
  } finally { removeEventListener('portal:signed-out', told); fetched.mockRestore(); }
});
