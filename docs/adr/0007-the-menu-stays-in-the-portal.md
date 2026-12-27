# 0007. The menu stays in the portal, and the list of every site stays in the header

Status: Accepted (2026-12-27). The owner asked whether the sidebar should stay in this template or move into the flisk.si header, and said "you decide".

## In short

- The sidebar stays in the portal template.
- The header (`https://flisk.si/assets/bar.js`) stays the one thing that knows every site. It gets no sidebar.
- The switch in a portal's name should take its list from the header's catalogue, not from a list of its own.
- A portal already has a right panel (`panel` of `kit/Page.tsx`): beside the page on a wide screen, a sheet from the bottom on a narrow one.

## Context

The header is built from the catalogue of flisk.si and is on about every Flisk site, also on those that are not made with React. It takes about 26 KB compressed and a change reaches every site within minutes. The sidebar of a portal is the menu of that portal: it is about the one thing a person chose ([0005](0005-the-menu-is-about-one-chosen-thing.md)), with screens of this portal that only this portal knows.

## Options

| Option | Good | Bad |
| --- | --- | --- |
| **Sidebar in the template, all sites in the header (chosen)** | Each does one job. No new bytes, no Worker requests, sites without React are not touched | The switch in the portal's name has to read the catalogue |
| The sidebar moves into the header | One piece of code for every site | The header would have to draw a portal's own screens, in a second system beside Astryx, on sites of every kind. A column at the side changes the layout of each of them |
| A dock at the right in the header, with chat beside every site | Chat one press away | A frame and a page load of chat on every site, and a policy change on each. Not asked for in these words. If it is wanted, it starts as a trial in this template (`kit/Window.tsx`) |

## Consequences

- `kit/family.ts` lists three portals by hand, and the header lists about fifty sites. Until the switch reads the catalogue, the two differ.
- Every site is to be made from this template in time. A portal still takes a new kit with `bun run kit update`.
