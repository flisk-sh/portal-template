// Errors of a portal go to Flisk Traces (flisk-sh/connectors ADR 0149).
import { expect, spyOn, test } from 'bun:test';
import { createWorker, type OpenCall, type PortalEnv } from '../kit/server/portal.ts';

const worker = createWorker({ slug: 'try', routes: ['/api/broken'], open({ url }: OpenCall<PortalEnv>) { if (url.pathname.startsWith('/api/broken')) throw new RangeError('no plan for "Jane"'); return null; } });

async function visit(path: string, bound = true) {
  const rows: Record<string, unknown>[] = [], work: Promise<unknown>[] = [];
  const env = { PUBLIC_ORIGIN: 'https://try.flisk.si', LOGIN_ORIGIN: '', LOGIN_PUBLIC_KEY: '', ...(bound && { TRACES: { report: async (r: Record<string, unknown>) => { rows.push(r); return { ok: true }; } } }) };
  const quiet = spyOn(console, 'error').mockImplementation(() => {});
  const res = await worker.fetch(new Request(`https://try.flisk.si${path}`), env, { waitUntil: (p) => { work.push(p); } });
  await Promise.all(work);
  quiet.mockRestore();
  return { res, rows };
}

test('the real error is reported, and the visitor gets the usual answer', async () => {
  const { res, rows } = await visit('/api/broken?who=jane');
  expect(res.status).toBe(500);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({ route: '/api/broken', kind: 'error', why: 'RangeError: no plan for [text]' });
});

test('a longer path is cut, and a normal answer reports nothing', async () => {
  expect((await visit('/api/broken/jane')).rows[0]?.route).toBe('/api');
  expect((await visit('/healthz')).rows).toEqual([]);
});

test('without the binding a portal works the same', async () => {
  expect((await visit('/api/broken', false)).res.status).toBe(500);
});
