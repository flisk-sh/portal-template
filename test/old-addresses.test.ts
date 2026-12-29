// The old sign-out address goes on working after the move to one address for one kind of page (flisk-sh/.github docs/adr/0019).
import { expect, test } from 'bun:test';
import { createWorker } from '../kit/server/portal.ts';

const O = 'https://try.flisk.si';
const worker = createWorker({ slug: 'try' });

test('/auth/signout and the old /auth/logout both sign out', async () => {
  for (const path of ['/auth/signout', '/auth/logout']) {
    const res = await worker.handle(new Request(O + path, { method: 'POST', headers: { origin: O } }), { PUBLIC_ORIGIN: O, SESSION_SECRET: 'x'.repeat(40) } as never);
    expect(res.status).toBeLessThan(400);
    expect(res.headers.getSetCookie().join()).toContain('__Host-flisk_try=;');
  }
});
