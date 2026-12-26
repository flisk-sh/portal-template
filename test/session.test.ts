// A portal without sign-in must not ask the Worker who is there (docs/adr/0004): every page view of a robot would cost a request.
import { expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { SessionProvider, useSession } from '../kit/session.tsx';

const Show = () => { const { who, hasSignIn } = useSession(); return JSON.stringify([who === undefined ? 'asking' : who, hasSignIn]); };
const html = (hasSignIn?: boolean) => renderToString(createElement(SessionProvider, { hasSignIn, children: createElement(Show) })).replaceAll('&quot;', '"');

test('with sign-in the page asks, without it nobody is signed in from the start', () => {
  expect(html()).toBe('["asking",true]');
  expect(html(false)).toBe('[null,false]');
});
