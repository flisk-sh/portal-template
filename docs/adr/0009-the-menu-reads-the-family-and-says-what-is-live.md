# 0009. The menu reads the list of sites from the header, and says what is live

Status: Accepted (2026-12-27). The owner asked for one sidebar for every Flisk site, saw a mock-up and a plan, and said "Built all in one shot."

## In short

- The switch under a portal's name and the pictures at the foot of the menu come from the catalogue of flisk.si, which the header hands over as `window.fliskFamily`. `kit/family.ts` keeps a short list for when it cannot.
- A row may say what its screen would answer (`MenuItem.signal`), and one thing that needs the person may sit under the menu with its fix (`Live.alert`). A portal says only what a service did answer.
- Search is the first thing in the menu. The button to make something is loud only while nothing is chosen.
- The links about the portal are in the account menu.

## Context

[0007](0007-the-menu-stays-in-the-portal.md) kept the menu in the portal and the list of sites in the header, and left the two lists different. Every portal loads the header already, so reading its list costs no new request and no new rule in the content security policy.

## Consequences

- A new portal or product is one line in the catalogue of flisk.si, with no new kit.
- A kit change still reaches every portal by itself ([0008](0008-gel-brings-the-kit-to-every-portal.md)), so it is looked at in one real portal first.
