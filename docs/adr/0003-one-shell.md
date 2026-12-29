# 0003. Every portal has the same frame, sidebar and theme

Status: Accepted (2026-12-22)

## In short

The menu is on the side, on its own surface with a line beside it, in the Neutral theme. A portal chooses its name, its icon, its menu and its main button. It cannot choose another frame.

## The sidebar

The Astryx sidebar can do about twelve things. The template shows each one on its own under **Sidebar options**. Every portal has these nine together:

| What | Why |
| --- | --- |
| Icon and name, filled icon on the open page | You see where you are without reading |
| Sections with titles | From about six items |
| Items inside items | Settings, for example. They open by themselves on their own page |
| Folds to icons | Room for a wide table |
| Drag to resize, and it is remembered | Long project names |
| Counts and states | A number means "this needs you", never decoration |
| A switch in the portal's name | From Flisk Business to Flisk Platform and back |
| One main button on top | The thing people come to make |
| Person and small links at the foot | Account, light and dark, help, source, privacy |

Left out: a menu on every row (it is in the table already), a filter for the menu (Command or Ctrl + K searches everything), and a file tree (a portal is not an editor).

## The frame

- **On the side**, not on top. Astryx advises it when the menu can still grow, and ours will.
- **The `elevated` background.** The sidebar is a soft grey and the page is white, so the two are told apart at a glance. It was `section`, a white sidebar behind a thin line, until 2026-12-25: next to the design that the owner had approved, it looked empty.
- **Color pictures in the menu.** An item can name a picture of the Flisk family, `picture: 'chat'`. It is the picture that the shared header and the other sites show for the same service, so a person knows it before reading. Search and small places keep the line icon.
- **A page can name the service behind it.** `from={{ name: 'Flisk Ship', picture: 'ship' }}` on `Page` puts the picture on the tile and the name under the title. The menu says what you do (Deploy), and this line says who does it. From the approved design, 2026-12-25.
- **The sign-in in place of a page has that page's name as its title.** A person who pressed Deploy reads Deploy, and not only "sign in".
- **Under 768 px** the sidebar is a drawer, and the bar on top has search.
- **The side panel** with details becomes a sheet from the bottom under 1024 px.
- **Text and settings are 640 px wide, mixed pages 960, tables and charts take all the room.** These are the numbers Astryx gives.

## The theme

Astryx has seven themes. Only Neutral is marked as maintained, so it is the only one that gets fixes. A different color for each portal was considered and refused: people should learn one place. Since 2026-12-26 the opening of the first page has a color of its own ([ADR 0006](0006-a-coloured-opening.md)); the theme is still one.

## Consequences

Good: someone who knows one portal knows all of them.

Bad: a portal that is mostly one large picture, such as an editor, does not fit. It should not be made from this template.

Since 2026-12-29 the theme is Flisk's own, started from Butter ([ADR 0012](0012-the-flisk-theme.md)).
