# 0005. The menu is about one chosen thing

Status: Accepted (2026-12-25)

## In short

A person comes to a portal to work on one thing: an app on Flisk Platform, a website on Flisk Business. They choose it once, on top of the menu, and the menu under it is that thing's screens. The menu does not send them to another website.

## Context

[Platform ADR 0017](https://github.com/flisk-sh/platform/blob/main/docs/adr/0017-one-menu-the-screens-move-in-the-services-stay.md) made this menu for one portal. The kit got the choice and the sections before the menu, and Platform kept the rest: reading the address, finding the app for a screen, and the page that lets a person choose. The next portal would have copied those files, and ADR 0001 says that a copy is never pasted by hand.

## Decision

1. `kit/things.ts` has the addresses and the menu. `defineThings({ base: '/p', screens })` gives `/p/42` and `/p/42/deploy`, and the part of `useLive` that draws the choice and the screens. Choosing another thing keeps the screen.
2. `kit/ThingScreen.tsx` has the pages around it. `screen()` finds the thing for a page and says so when it is loading, gone or cannot be read. `Choose` is for an address without a thing, such as `/deploy`, where another site can lead.
3. The thing is in the address and nowhere else, so a link, a reload and the back button work.
4. The sample projects of this template use it, so a new portal has this menu from its first day.
5. A screen of the thing replaces a tab. Tabs stay for two views of the same screen.
6. The screens are in the menu for everyone. With nothing chosen, or signed out, `/deploy` is the address, and `Choose` asks which thing. At first the menu showed them only after a choice, so a visitor saw no new menu at all (changed 2026-12-25).

## Considered options

- **Keep it in Platform and copy it.** Ready at once, and different in every portal within a month.
- **Remember the chosen thing in the browser, not in the address.** Shorter addresses. A link would open someone else's last choice.

## Consequences

Good: a portal gets the menu with one list of screens and the words around it.

Bad: a site that is not made from this template, such as Grow, does not get it. It has to become a portal, or be a screen of one.
