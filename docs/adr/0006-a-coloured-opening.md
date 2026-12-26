# 0006. The first page opens in colour, and things are cards with a cover

Status: Accepted (2026-12-26)

## In short

A visitor's first page opens with a flat colour across the page, a large headline, one box and one drawing. Every other page has a smaller top in the same colour. Lists of things are cards with a coloured cover. One file, `kit/Show.tsx`, may use class names for this.

## Context

Every portal opened with the same grey menu, a 24 px title and rows of text. The owner looked at Flisk Ship, Flisk Platform and Flisk Business and said they do not look like real products, and that [Voto](https://voto.flisk.si) has the best design of the family. Voto is made of Astryx too. What it adds is a strong flat colour, one large headline, a drawing, and cards with a coloured cover. Astryx has no component for these, and ADR 0002 refused every style of our own.

## Decision

1. `kit/Show.tsx` has the parts: `OpeningPage`, `Part`, `Covers` and `Cover`, and those that only `Page` and `states.tsx` use. Their look is in `kit/show.css`. Boxes, buttons, headings and text in them are still Astryx.
2. The lint allows `className` and plain `div`, `span`, `p`, `a` and `img` in that one file, as it allows a frame in `Window.tsx` and places in `Map.tsx`. Screens stay without HTML.
3. Each portal has one colour for its opening: Ship blue, Platform green, Business orange. This changes a line of ADR 0003, which refused a colour for each portal. The frame, the menu, the theme and the buttons stay the same, so what a person learned in one portal still holds.
4. The drawing is an `.svg` file of the portal, next to its page. It shows what the portal does. It moves once or slowly, and not at all for a person who asked for less motion.
5. The opening is as bright in dark mode. What stands on it is drawn in the light theme.
6. A thing gets its cover colour from its name, so it is the same on every visit. On a phone a card becomes a row.
7. A portal can name its own family picture, `picture: 'ship'`. It stands next to the name in the menu, in place of a black circle.
8. Every other page has a coloured top too (added 2026-12-26). `Page` draws it, so a screen changes nothing: a white tile, a large title, the status and the buttons. The colour is `color` in `portal.config.tsx`, the same as the opening. The tile shows the picture the menu has for that page. The page of one thing (`isThing`) shows the letters of its name, as its card does.
9. The top scrolls away with the page, so a phone keeps its room. Tabs, search and filters (`bar`) stay in view. Every page starts at the same left edge, so nothing jumps between a narrow and a wide one.
10. A sign-in and an address that does not exist are one card on a full page of the same colour.

## Considered options

- **Only a new theme.** Colours of buttons change, and the first page is still a title and rows.
- **The top of a page in the colour of its thing.** The colour would change while a project is read, and a person would no longer see which portal this is.
- **Voto's stylesheet as it is.** It has rules for ballots, votes and ranks, and its sizes follow the window. A portal has a menu at the side, so sizes here follow the room beside it.
- **StyleX in every screen.** That is a style of our own in every screen, which ADR 0002 stops for a good reason.

## Consequences

Good: a person sees at once which product this is and what to do first. Every portal gets the parts with its next kit update.

Bad: a second place with styles that we keep ourselves, about 130 lines. A portal has to draw its picture.
