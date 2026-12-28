// A page that breaks in the browser reaches Flisk Traces (flisk-sh/gel ADR 0098): the page loads the reporter and the Worker serves it.
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import worker from '../worker/index';

test('the page loads the reporter, and the Worker serves it', async () => {
  expect(readFileSync('index.html', 'utf8')).toContain('<script src="/api/trace.js" defer></script>');
  const res = await worker.fetch(new Request('https://portal-template.flisk.si/api/trace.js'), {} as never);
  expect(await res.text()).toContain("sendBeacon('/api/trace'");
});

test('a report carries no words of the message', async () => {
  const rows: unknown[] = [], work: Promise<unknown>[] = [];
  const env = { TRACES: { report: async (r: unknown) => (rows.push(r), { ok: true }) } };
  const body = JSON.stringify({ name: 'TypeError', message: 'privateDraft42 is not a function', file: 'https://portal-template.flisk.si/app.js', line: 1, col: 2, page: '/' });
  const request = new Request('https://portal-template.flisk.si/api/trace', { method: 'POST', headers: { origin: 'https://portal-template.flisk.si', 'content-length': String(body.length) }, body });
  const res = await worker.fetch(request, env as never, { waitUntil: (p: Promise<unknown>) => work.push(p) } as never);
  await Promise.all(work);
  expect(res.status).toBe(204);
  expect(rows).toHaveLength(1);
  expect(JSON.stringify(rows)).not.toContain('privateDraft42');
});
