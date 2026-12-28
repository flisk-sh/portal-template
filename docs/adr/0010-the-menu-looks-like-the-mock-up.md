# 0010. The menu looks like the mock-up

Status: Accepted (2026-12-28). The owner approved the mock-up on 2026-12-27, and on 2026-12-28 sent a picture of Ship: "This doesn't look like sidebar. I approved, no?"

## Context

[0009](0009-the-menu-reads-the-family-and-says-what-is-live.md) brought the parts of the mock-up (answers beside the rows, one alert, the family at the foot) in the ready-made looks of Astryx. The parts were there and the menu still looked like another one: a small field to choose a project, a red block, two rows of pictures under the account.

## Decision

1. **The order is the mock-up's:** name and fold button, search, the chosen thing as a card, its screens with their answers, the alert, then at the foot the rest of the portal, one row of "More from Flisk", and the account last.
2. **An answer has the colour of what it says.** Green is good, amber is running, red needs the person.
3. **The list to choose from says each thing's state**, and ends with the ways to make one and to see all.
4. **On a screen about no thing the menu stays about the last one** (`useAbout` in `kit/ThingScreen.tsx`), so it always has answers.
5. **The look is in `kit/show.css`**, on class names that only `kit/Show.tsx` gives out. What a person presses is still Astryx. This widens the exception of [0006](0006-a-coloured-opening.md) to the menu.

## Consequences

- A portal gets all of it with the kit. It gives `scope.all` and its answers itself, and only says what a service did answer.
- The rules lean on class names of Astryx (`astryx-side-nav`, `astryx-selector`), so a new version of Astryx is looked at before it is taken.
- The row of pictures shows five sites and the way to all. The others are in search and under the portal's name.
