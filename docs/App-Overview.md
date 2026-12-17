# VIP Photographer App: overview for developers

One page to see how big the app is and where everything lives. Counts were taken from the Figma pages on December 17, 2026 (updated after A1e Maps was added). If the Figma file has changed since, the counts may be off; the Sitemap and Screen Codes Reference are the detailed sources.

## Contents

- [What the app is](#what-the-app-is)
- [App structure](#app-structure)
- [Screen counts (Figma, Ready for dev pages)](#screen-counts-figma-ready-for-dev-pages)
- [Components and tokens](#components-and-tokens)
- [Where to find things](#where-to-find-things)
  - [Figma and prototype](#figma-and-prototype)
  - [Documents (repo)](#documents-repo)
  - [Design write-ups (web)](#design-write-ups-web)
- [Accessibility](#accessibility)
- [Still open](#still-open)

## What the app is

An iPhone app for VIP's field and lead photographers. They see their schedule, run an assignment from travel to timesheet, upload photos from a memory card, request time off, view timesheets and manage their account. Sign in is invite-only with multi-factor authentication.

- **Platform:** iPhone 13 and later, 375 to 440 pt wide, minimum iOS 27, distributed through MDM (decisions 122 and 123). iPhone SE is not supported. Android scope is undecided.
- **Modes:** every screen is designed in Light and Dark. High Contrast panels exist for a subset (see Accessibility).
- **Design system:** VIP tokens only, iOS 27 Builder components, plus the VIP library (below).

## App structure

| Section | What it holds | Sitemap codes |
|---|---|---|
| Sign in and Register (entry) | Invite code, create account, verify, notification permission, returning sign-in | SI1 to SI11 |
| Schedule (tab 1) | Upcoming and Past 5 days lists, then the Assignment Details journey | SC1, SC2, S1 to S11 and sheets |
| Time Off (tab 2) | Request list, request sheet, pending, approved, withdrawn, cancelled | TO1 to TO5 |
| Timesheets (tab 3) | Open, Approved and Paid lists, entries, edit, payment statement | TS1 to TS8 |
| Account (tab 4) | Profile, edit screens, appearance, notifications, sign out | A1 to A10, N1 to N5 |

Four tabs, plus Sign in as the entry flow. Assignment Details is reached from Schedule and holds the largest part of the app.

## Screen counts (Figma, Ready for dev pages)

A "design" is one screen state. Each is drawn twice (Light and Dark), so the frames to build from are double the design count.

| Figma page | Designs | Frames (Light + Dark) | Of which sheets, menus and alerts |
|---|---|---|---|
| Schedule | 6 | 12 | 0 |
| Assignment Details (includes Add note and Upload photos) | 59 | 118 | 22 |
| Timesheets | 13 | 26 | 4 |
| Time Off | 8 | 16 | 3 |
| Account (includes Notifications and Maps) | 22 | 44 | 2 |
| Sign in | 12 | 24 | 0 |
| App icon and launch screen | 1 | 2 | 0 |
| **Total to build from** | **121** | **242** | **31** |

The sheets, menus and alerts column counts frames named as a sheet, menu or alert, plus the Account sign-out alert. Banners and reminders (S4b, S4l) are counted as screens.

Pages that are **not** for build:

| Figma page | What it is | Frames |
|---|---|---|
| Prototype – Light and Dark | The clickable flow, with screen counters and navigation triangles | 143 per mode |
| High Contrast (subset) | High Contrast panels for S1, S4, S4a, N4, N5 and Account | 6 per mode |
| Reference pages (Proposal, Assignment Journey – states, Moved from Ready for dev) | History and overview | not counted |

## Components and tokens

- **VIP component library** (separate Figma file): Separator, Card, Sheet Body, Notification Row, Offline Notice, Button and Menu. Cards and Sheet Bodies have no slots yet.
- **Everything else** is a system iOS component or a pattern described in the Component Specs.
- **Tokens** are mirrored in `ios/DesignSystem` (colours, spacing, radii, Encode Sans type) and described in the VIP Design System document.

## Where to find things

### Figma and prototype

| What | Link |
|---|---|
| Figma screens file | [Open](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs) |
| Figma library file | [Open](https://www.figma.com/design/UKJs1nj5C7wh3un3tjd4wm) |
| FigJam sitemap (every screen code, each box links to its frame) | [Open](https://www.figma.com/board/iXfLZYFm7MJKrpjausURbk) |
| Clickable prototype in Figma, Light (opens in present mode at Start demo) | [Run prototype](https://www.figma.com/proto/JwPYZIyCV0DVkTjrR6EuCs/?page-id=97%3A13318&node-id=204-14417&starting-point-node-id=204%3A14417&scaling=scale-down) |
| Clickable prototype in Figma, Dark | [Run prototype](https://www.figma.com/proto/JwPYZIyCV0DVkTjrR6EuCs/?page-id=607%3A36921&node-id=607-36922&starting-point-node-id=607%3A36922&scaling=scale-down) |
| Prototype pages as a canvas (all screens, not clickable) | [Light](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=97-13318), [Dark](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=607-36921) |
| Clickable demo in a browser (working behaviour, Light and Dark, Jump menu) | [Open](https://vip-eta-six.vercel.app/) |

Build pages in the screens file: [Schedule](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=0-1), [Assignment Details](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=31-810), [Timesheets](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=78-10587), [Time Off](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=81-2495), [Account](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=91-12519), [Sign in](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=1121-52796), [App icon and launch screen](https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/?node-id=1109-53581).

When using the Figma MCP, link to one screen frame, not a section or page (a section can exceed 150k tokens).

### Documents (repo)

| Need | Document |
|---|---|
| Start here | [HANDSHAKE.md](../HANDSHAKE.md) |
| What is open before you start | [Developer Handshake Checklist](Developer-Handshake-Checklist.md) |
| Requirements and acceptance criteria | [PRD](PRD-VIP-Photographer-App.md) ([web version](https://vip-eta-six.vercel.app/prd.html)) and [PRD Changelog](PRD-Changelog.md) |
| Screen codes and where each screen lives in Figma | [Screen Codes Reference](Screen-Codes-Reference.md) |
| App structure as a tree | [Sitemap](Sitemap-VIP-App.md) and the FigJam board above |
| Add note and Upload photos journeys | [PRD Addendum](PRD-Addendum-Add-Note-and-SD-Upload-Journeys.md) |
| Components and SwiftUI mapping | [Component Specs](https://vip-eta-six.vercel.app/component-specs.html) |
| Colours, type, spacing | [VIP Design System](VIP-Design-System.md) and [Dark Neutrals](Dark-Neutrals-Update-VIP-Tokens.md) |
| Library changes waiting on Figma | [Library Change Requests](Library-Change-Requests.md) |
| VoiceOver, Dynamic Type, High Contrast | [Accessibility Spec](accessibility-spec.md) and [Display Settings Spec](Display-Settings-Spec.md) |
| What the app needs from the backend | [Backend Requirements](BACKEND-REQUIREMENTS.md) and [workbook](VIP-backend-needs.xlsx) |
| SwiftUI notes for the Assignment Details header | [Implementation Notes](../ios/IMPLEMENTATION-NOTES.md) |
| Why a design decision was made (background, read when something looks odd) | [Decisions 87 to 123](decisions/) |
| Navigation tree, the assignment journey table and decisions 1 to 86 (background) | [Nav and Flow Map](Nav-and-Flow-Map-VIP-App.md) |

### Design write-ups (web)

[Design decisions](https://vip-eta-six.vercel.app/design-decisions.html), [Heuristic evaluation](https://vip-eta-six.vercel.app/heuristic-evaluation.html), [Journey and empathy map](https://vip-eta-six.vercel.app/journey-map.html), [Case study](https://vip-eta-six.vercel.app/case-study.html), [Token preview](https://vip-eta-six.vercel.app/tokens-preview.html).

## Accessibility

WCAG AA, Light and Dark, VoiceOver, Dynamic Type. The spec lists build screens only. High Contrast panels cover S1, S4, S4a, N4, N5 and Account. Dynamic Type and VoiceOver have not been tested on a device.

## Still open

Android scope, offline queueing, where to change the remembered map app, time-zone rule, real VIP logo artwork, Code Connect mappings (11 components not connected), Dynamic Type at large sizes, and marking final screens Ready for dev. The Handshake Checklist is the full list.
