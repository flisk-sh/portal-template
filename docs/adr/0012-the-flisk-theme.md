# 12. Flisk has its own Astryx theme

Date: 2026-12-29. Status: accepted.

## Context

The owner picked Butter for Partners (ADR 11) and asked for a theme of Flisk's own, started from Butter and improved, for all portals to use.

## Decision

The theme's source is in flisk-sh/flisk-themes (`astryx/flisk.ts`). Its built files are copied into `kit/` here, so it reaches portals with the kit and needs no new package. It is the default of every portal (the owner's yes, 2026-12-29). A portal may still set another with `theme` in `portal.config.tsx` (ADR 11).

## Consequences

One place changes the look of every portal that takes it. A change is built in flisk-themes, then copied here.
