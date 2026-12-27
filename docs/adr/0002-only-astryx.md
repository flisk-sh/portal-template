# 0002. Screens are made of Astryx only, and the lint refuses HTML

Status: Accepted (2026-12-22)

## In short

A screen may not contain an HTML element, a style of our own, or another UI library. The lint fails, and nobody can switch it off in a comment.

## Context

[Astryx](https://astryx.atmeta.com) has over 100 components and 58 ready pages. The first version of Flisk Platform used Astryx for buttons and tables, and its own `div`s and 90 lines of CSS for the rest. Those parts were the ones that broke on a phone and looked different from everything else. People and AI agents write a `div` out of habit, so a sentence in a README does not stop it.

## Decision

Three rules in `kit/lint/astryx-only.js`, all errors:

1. **`no-html`**: no lowercase tag in JSX (also not `svg`), no tag behind a name (`const Tag = 'div'`), no `as="div"`, no `createElement('div')`, no `dangerouslySetInnerHTML`, no `innerHTML`.
2. **`no-own-style`**: no `className`, `style` or `xstyle`, and no stylesheet. `kit/theme.ts` loads the four Astryx sheets and `kit/flisk-sans.css` (the Flisk Sans tokens) and is the only place that may.
3. **`only-astryx`**: screens import React, Astryx and Heroicons. Charts come from `kit/Chart.tsx`, the one file that may use Recharts, as Astryx's own dashboard pages do.
4. **A frame** is allowed in one file, `kit/Window.tsx`, and only for a whole Flisk app that made a page for it (added 2026-12-25 for [Platform ADR 0017](https://github.com/flisk-sh/platform/blob/main/docs/adr), which shows Flisk Chat this way). Astryx has no component for it. The same file has `OwnPage`, a static page of the portal itself, for a picture that needs its own styles: Flisk Ads shows there how a card looks on four other sites (added 2026-12-27).
5. **Places and lines** are allowed in one file, `kit/Map.tsx`: a `div` with a `style` for where a point is, and `svg` with `line` (added 2026-12-26 for [Trends ADR 0003](https://github.com/flisk-sh/trends/tree/main/docs/adr)). Every point in it is an Astryx button. Astryx has no component for a map of things that lead to each other.
6. **Class names** are allowed in one file, `kit/Show.tsx`, for the coloured opening and the cards with a cover (added 2026-12-26, [ADR 0006](0006-a-coloured-opening.md)). Their rules are in `kit/show.css`, which `kit/theme.ts` loads.

Comments like `eslint-disable` do nothing here (`noInlineConfig`). TypeScript checks that every prop exists.

When something is missing, in this order: another Astryx component (`bunx astryx search <what you need>`), a combination of them in `kit/`, or a request to Astryx (`bunx astryx gap-report`).

## Considered options

- **Warnings.** Astryx itself warns people and stops agents. Agents write most of our code, so we stop everyone.
- **A list of allowed exceptions.** The first exception is always reasonable. The tenth is a second design system.
- **StyleX for small things.** Astryx allows it. We found no screen in this template that needed it.

## Consequences

Good: dark mode, phones, keyboards and screen readers work, because Astryx did them. An Astryx update changes every portal in the same way.

Bad: some pictures cannot be made. The drawing of wires on Flisk Platform has to become a list with states. `index.html` stays, because the browser needs a page to start from: one empty `div`, and a title, a sentence and a link for readers without JavaScript. GEL asks for an animated border on that link, so its few lines of style are there too, inside `<noscript>`, where no other reader gets them. It is outside the lint, and a test allows no second file like it.
