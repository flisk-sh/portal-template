# 11. A portal may pick its own Astryx theme

Date: 2026-12-29. Status: accepted.

## Context

Every portal had the Neutral theme. The owner found the pages of Partners dull and picked Butter for them from four pictures.

## Decision

`portal.config.tsx` may set `theme` to a built Astryx theme, and imports that theme's `theme.css` next to it. Without it a portal stays Neutral. The frame, the menu and the typeface (Flisk Sans) stay the same everywhere.

```ts
import '@astryxdesign/theme-butter/theme.css';
import { butterTheme } from '@astryxdesign/theme-butter/built';
export default definePortal({ theme: butterTheme, /* ... */ });
```

The portal adds the theme package, at the same version as `@astryxdesign/core`.

## Consequences

Portals can look different from each other. Only the chosen theme's colors, shapes and sizes change; no portal writes a style of its own.
