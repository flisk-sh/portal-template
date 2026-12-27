# Portal template

The start of every Flisk portal: Flisk Platform, Flisk Business and the next one. A sidebar, search, sign-in, light and dark, tables, charts, forms and settings, made of [Astryx](https://astryx.atmeta.com) and nothing else. HTML is not allowed, and the lint makes sure.

![The home screen of the template](docs/home.png)

## Make a portal

1. Press **Use this template** on GitHub.
2. In your copy:

```bash
bun install
bun run setup "Flisk Business" business
bun run dev
```

`setup` writes the name and the address, and removes the examples. Change the sample screens in `src/pages/` into your own.

To put it online, give it a `deploy.yml` like the one in [flisk-sh/platform](https://github.com/flisk-sh/platform/blob/main/.github/workflows/deploy.yml), with `after_deploy: bun kit/server/worker-secrets.ts`. That makes the session secret on the first deploy.

## Look at it first

```bash
bun install
bun run dev
```

Open the address it prints. **What Astryx offers** in the menu shows the twelve things a sidebar can do, the frames, the kinds of pages, and the loading, empty and failed screens.

## Add a screen

One file in `src/pages/`:

```tsx
import { Text } from '@astryxdesign/core/Text';
import { Page } from '../../kit/Page.tsx';

export default function Domains() {
  return <Page title="Domains" about="The addresses of your sites."><Text>None yet.</Text></Page>;
}
```

Two lines in `portal.config.tsx`, one in `screens` and one in `menu`. Search finds it by itself. A menu item without a screen stops the build's tests.

A form that was typed in asks before it is left: `useLeaveGuard(isUnsaved)` of `kit/router.ts`. A picture that needs styles of its own is a static page in `public/`, shown with `OwnPage` of `kit/Window.tsx`.

## Add a screen to a chosen thing

The choice on top of the menu says which project the menu is about. Its screens are one list in `src/projects.ts`:

```ts
{ part: 'domains', label: 'Domains', icon: GlobeAltIcon },
```

Then a file in `src/pages/` that ends with `export default screen('Domains', Domains)`, and its line `/p/:id/domains` in `portal.config.tsx`. A portal about something else, such as sites, gives `defineThings` another `base`.

Do not start from an empty file: **Page kinds** in the menu says which of the 58 Astryx pages answers which question.

## What is where

| | |
| --- | --- |
| `portal.config.tsx` | The portal's name, menu, main button and screens |
| `src/pages/` | The screens. Yours |
| `worker/index.ts` | The API for signed-in people. Yours |
| `kit/` | The same in every portal. Change it here, never in a portal |

A change in `kit/` reaches every portal by itself: GEL opens a pull request there, and it merges when the portal's checks pass, in Ship once a person merges it ([why](docs/adr/0008-gel-brings-the-kit-to-every-portal.md)). `bun run kit update` in a portal takes it at once.

## The rules

`bun run check` runs the lint, the types, the tests and the build.

- No HTML, no `className`, no `style`, no stylesheet, no other UI library. Comments cannot switch this off.
- Need something? `bunx astryx search "date range"`.

The reasons are in [docs/adr](docs/adr): [one kit](docs/adr/0001-one-template-one-kit.md), [only Astryx](docs/adr/0002-only-astryx.md), [one frame](docs/adr/0003-one-shell.md), [sign-in](docs/adr/0004-sign-in-comes-with-the-kit.md), [the menu about one thing](docs/adr/0005-the-menu-is-about-one-chosen-thing.md), [updates for every portal](docs/adr/0008-gel-brings-the-kit-to-every-portal.md).

Looking for API keys and a metered proxy in front of a model? That is [flisk-template-portal](https://github.com/flisk-sh/flisk-template-portal).

MIT
