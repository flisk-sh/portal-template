---
status: accepted
---
# Your repositories are listed, one press chooses one

## Context

The owner, 2026-12-29: every product asks "where is your project?" and waits for `owner/repo` typed from memory, although the person
signed in with GitHub. People leave there.

## Decision

- `kit/RepoPicks.tsx` shows the person's last pushed repositories under a box that asks for one. Typing narrows the list, a press
  chooses the row, and `owner/` lists another account.
- The browser asks `api.github.com` itself, without a key. Only public repositories of the account and of its public organizations
  are listed. Nothing is stored on a server, and nobody is asked for a new right.
- A portal that uses it allows `https://api.github.com` in `connect-src` of its Content-Security-Policy.
- Signed out, or when GitHub does not answer, nothing is shown and the box works as before.

## Alternatives

- **Ask GitHub from the Worker.** Without a key, all portals share the addresses of Cloudflare and the 60 calls an hour.
- **Sign in with a right to list repositories.** A new right for every person, and a token to keep safe. It is what private
  repositories would need.
- **A dropdown that only opens on focus.** It hides the answer until the person presses into the box.

## Consequences

- GitHub sees the visitor's address and which account is asked for, from the browser of a signed-in person.
- A private repository still has to be typed.
