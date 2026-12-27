# 0004. Sign-in comes with the kit

Status: Accepted (2026-12-22)

## In short

A portal signs people in at login.flisk.si, as decided in [flisk-sh/connectors](https://github.com/flisk-sh/connectors/tree/main/docs/adr) ADR 0126 and 0133. The code is the one that runs on Flisk Platform, moved to `kit/server/`. This record adds no new way to sign in.

## Decision

1. `createWorker({ slug, api, open })` answers `/auth/start`, `/auth/done`, `/auth/logout`, `/api/me` and `/healthz`. A portal gives it `api` for its own API, and `open` for the few paths that everyone may use, such as a free check.
2. `api` runs only for a signed-in person, and for a change only when the request comes from the portal's own page and names the account the page was opened with.
3. Each portal has its own cookie, `__Host-flisk_<slug>`. Being signed in to one portal does not sign you in to another.
4. `SESSION_SECRET` is made by the deploy when it is missing. No person handles it.
5. `bun run dev` signs you in as "dev" with a key made for that run. That code is in the Vite setup and is never part of the Worker.

## Consequences

Good: a security fix is made once, and the tests for it come with the kit.

Bad: a portal that lets people in without GitHub needs a decision in flisk-sh/connectors first.

**A portal without sign-in (added 2026-12-26).** `hasNoSignIn: true` in `portal.config.tsx` leaves it out of the menu, and no page asks `/api/me`. On Flisk Trends, which is open to everybody, that question was a Worker request for each page view: one search robot made about 1,550 of them in a day, out of the 100,000 that all Flisk sites share.

**Who is signed in, without asking (added 2026-12-27).** `whoFromCookie: true` reads who is signed in from `flisk_<slug>_who`, a cookie that the Worker writes next to the session (`hasWhoCookie` in `createWorker`, or `kit/server/who.js`). The page may read it and it gives no right to anything: every answer of the API still needs the session cookie. Flisk Ads had pages of its own for everybody before it moved here, and `/api/me` would have made a signed-in page cost two Worker requests instead of one, and a visitor's page one instead of none. When a read is refused with 401, such a page shows that nobody is signed in. A portal that asks `/api/me` keeps its screen and shows the error there.
