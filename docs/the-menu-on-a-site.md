# How a site gets this menu

The menu is in `kit/`. This repository is its only source. Every site made from this template has a copy of `kit/`.

## A new site

1. Make the repository from this template and run `bun run setup`.
2. Write the site's own rows in `portal.config.tsx`: `menu`, `create`, `links`.
3. If the site is about one chosen thing (a project, a shop), return it from `useLive`: `defineThings` in `kit/things.ts` does the list.
4. To say what a row would answer, set `signal` on it, with `trend` for a small line. Say only what a service did answer.

Nothing else: search, the account menu, light and dark, the phone menu and the list of Flisk sites come with the kit.

## A change for every site

Change `kit/` here, run `bun run kit stamp`, and merge. flisk-sh/gel brings it to every site within about 6 hours and merges it when the
site's checks pass ([ADR 0008](adr/0008-gel-brings-the-kit-to-every-portal.md)). A new sentence in the kit needs its Ukrainian in a site
that has Ukrainian, or that site keeps the old kit.

## The list of Flisk sites

One line in `bar.family` of `_data/catalog.yml` in flisk-sh/flisk.si. It needs no new kit ([ADR 0009](adr/0009-the-menu-reads-the-family-and-says-what-is-live.md)).

## Sites without it

A site that is not made from this template has no `kit/` and gets none of this. Chat, Fleet and Host are such sites.
