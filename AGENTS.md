# Portal template

Every screen is made of Astryx components. HTML elements, `className`, `style` and other UI libraries are lint errors, and `eslint-disable` does nothing.

- Find a component: `bunx astryx search "<what you need>"`. Read it before you use it: `bunx astryx component <Name>`.
- Start a screen from the Astryx page that answers the same question: `bunx astryx template`. Replace any HTML in it.
- Use `kit/Page.tsx` for every screen: it draws the coloured top, with `color` of `portal.config.tsx` and the picture of the menu and `kit/states.tsx` for loading, empty and failed. The first page for a visitor is `OpeningPage` of `kit/Show.tsx`, and things a person has are its `Cover` cards (docs/adr/0006).
- One primary button on a screen. A count in the menu means "this needs you".
- `kit/` has one source, flisk-sh/portal-template. In a portal, do not edit it. In the template, run `bun run kit stamp` after a change. The change then goes live on every portal by itself, in Ship after a person merges it (docs/adr/0008), so look at it in one real portal first.
- Before you say it is done: `bun run check`, then look at the screen at 390 and 1280 px, in light and dark.
