import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { matching, myRepos, namedOwner, reposOf, typed, type Repo } from '../kit/repos.ts';

const repo = (name: string, pushed: string, more = {}) => ({ full_name: name, pushed_at: pushed, description: null, ...more });
const github = (pages: Record<string, unknown>, asked: string[] = []) => ({
  fetch: async (url: string) => {
    asked.push(url);
    const path = url.replace('https://api.github.com', '').split('?')[0]!;
    return path in pages ? Response.json(pages[path]) : new Response('no', { status: 403 });
  },
});
const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

test('own and organization repositories, the last pushed first, without archived ones', async () => {
  const got = await myRepos('kate', { ...github({
    '/users/kate/orgs': [{ login: 'acme' }],
    '/users/kate/repos': [repo('kate/old', '2025-01-01T00:00:00Z'), repo('kate/gone', '2027-01-01T00:00:00Z', { archived: true })],
    '/users/acme/repos': [repo('acme/shop', '2026-01-01T00:00:00Z')],
  }), store: memory() });
  expect(got.map((r) => r.name)).toEqual(['acme/shop', 'kate/old']);
});

test('a part that fails is left out, and when all fails it says so', async () => {
  const own = github({ '/users/kate/repos': [repo('kate/a', '2026-01-01T00:00:00Z')] });
  expect((await myRepos('kate', { ...own, store: memory() })).map((r) => r.name)).toEqual(['kate/a']);
  await expect(myRepos('kate', { ...github({}), store: memory() })).rejects.toThrow();
});

test('a list is kept for 5 minutes, and a failure is not', async () => {
  const asked: string[] = [];
  const store = memory();
  let now = 1_000_000;
  const deps = { ...github({ '/users/kate/repos': [repo('kate/a', 'x')] }, asked), store, now: () => now };
  await reposOf('kate', deps);
  await reposOf('Kate', deps);
  expect(asked).toHaveLength(1);
  now += 5 * 60_000 + 1;
  await reposOf('kate', deps);
  expect(asked).toHaveLength(2);
  await expect(reposOf('nobody', deps)).rejects.toThrow();
  await expect(reposOf('nobody', deps)).rejects.toThrow();
  expect(asked).toHaveLength(4);
});

test('a name that is no GitHub account is never put in an address', async () => {
  const asked: string[] = [];
  expect(await reposOf('../x', github({}, asked))).toEqual([]);
  expect(asked).toEqual([]);
});

const list: Repo[] = ['kate/blog', 'acme/my-shop', 'acme/shop', 'kate/notes'].map((name) => ({ name, description: '', pushed: '' }));

test('typing narrows the list, and a name that starts with it comes first', () => {
  expect(matching(list, '').map((r) => r.name)).toEqual(list.map((r) => r.name));
  expect(matching(list, 'sho').map((r) => r.name)).toEqual(['acme/shop', 'acme/my-shop']);
  expect(matching(list, 'https://github.com/kate/').map((r) => r.name)).toEqual(['kate/blog', 'kate/notes']);
  expect(matching(list, 'example.com')).toEqual([]);
  expect(matching(list, '', 2)).toHaveLength(2);
});

test('the account before a slash is read from what is typed', () => {
  expect(typed(' git@github.com:Acme/Shop ')).toBe('acme/shop');
  expect(namedOwner('vercel/')).toBe('vercel');
  expect(namedOwner('vercel')).toBe('');
  expect(namedOwner('https://example.com/a')).toBe('');
});

test('the page may ask GitHub', () => {
  expect(readFileSync('public/_headers', 'utf8')).toMatch(/connect-src [^;]*https:\/\/api\.github\.com/);
});
