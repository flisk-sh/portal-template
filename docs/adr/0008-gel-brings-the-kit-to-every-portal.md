# 0008. GEL brings the kit to every portal

Status: Accepted (2026-12-27). Replaces point 5 of [0001](0001-one-template-one-kit.md).

## Context

In 0001 a portal takes a new kit when somebody runs `bun run kit update`, and a weekly check turns red when nobody did. Five days later there were five portals, and four of them were behind. Trends had missed the coloured top of [0006](0006-a-coloured-opening.md) completely.

## Decision

1. **flisk-sh/gel delivers `kit/`.** The `portal-kit` producer of its job "Batch org changes" compares every portal with this repository every 6 hours. Where a file differs, it opens a pull request with the current kit.
2. **It merges by itself when all checks of the portal pass**, and the portal's deploy puts it online. The owner chose this on 2026-12-27. Ship is the exception: its rules let only a person merge.
3. **A portal is found, not listed:** a repository with `kit/KIT` next to a `scripts/kit.ts` that names this template.
4. **A portal whose checks fail keeps its old kit.** Fix the portal in a pull request of its own, or the kit here. Nobody edits the copy.
5. The files marked `// gel:shared` stay with GEL, as in 0001.

`bun run kit update` still works, for a try on a laptop.

## Considered options

- **A job in each portal that updates itself.** The same workflow in five repositories, and a pull request that GitHub's own token opens starts no checks.
- **A package on npm.** 0001 wanted another look at four portals. It still needs a publishing token and a release for every small fix, and the lint rules and the Worker code would be packages too.
- **One repository with all portals in it.** One broken check would stop them all.
- **The pull request waits for a person.** Safer for the look, but an update that waits is how four portals fell behind.

## Consequences

Good: a better menu is made once, and the portals have it without anybody asking.

Bad: a change in `kit/` goes live on every portal with nobody looking at each one. So look at the change here first, and at one real portal when it changes what a person sees. `bun run kit update` in a copy of the portal shows it.

- Ship's pull request waits until a person merges it.
- One run changes at most 25 repositories, so an update can take longer than 6 hours when GEL has much to do. To bring it now: `gh workflow run "Batch org changes" -R flisk-sh/gel -f producers=portal-kit`.
- A new sentence in the kit needs its Ukrainian in Platform before Platform can take it.
- A kit that needs a newer package than a portal has fails there. Update the package in the portal first.
