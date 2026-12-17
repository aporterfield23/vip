# VIP Photographer App: documentation index

Last updated December 16, 2026. Start with `../HANDSHAKE.md`. All documents here are plain text (Markdown) so a developer can read them without Figma or Claude access.

## Which document wins

1. **Decisions in `decisions/` (87–121) were merged into the PRD on December 16, 2026**; if a later decision disagrees with the PRD, the decision wins and the PRD should be fixed. A later decision beats an earlier one; each says what it supersedes.
2. **The PRD** wins over the Nav and Flow Map (decisions 1–86, October) and over the demo.
3. **Figma** is the source for how a screen looks; **the PRD and decisions** are the source for what it does. If Figma disagrees with a decision, the decision wins and the frame is a bug (tell Alan).
4. **The accessibility spec** Part 1 and Part 2 win over the generated per-screen list in Part 3.
5. The clickable demo shows behaviour but is not code; it simulates the photo picker, the SDK and the distance API.

## Documents

| Document | What it is |
|---|---|
| `PRD-VIP-Photographer-App.md` | Product requirements: stories, requirements 8.1–8.15 with acceptance criteria, data, metrics, open questions, phases, and Section 14 (every resource, with links). |
| `App-Overview.md` | One page: app structure, screen counts, and links to the Figma files, prototype, demo and every document. |
| `PRD-Changelog.md` | What changed in the PRD, newest first, and which decisions are not yet merged. |
| `decisions/Nav-Decisions-Addendum-Nov-2026.md` | Decisions 87–102 (Account, Time Off header, QR card, short-form and long-form button rules, Timesheet entry). |
| `decisions/Nav-Decisions-Addendum-Nov-2026-Part-2.md` | Decisions 103–105 (Timesheet sheet edit, people rows, no Start now dialog). |
| `decisions/Nav-Decisions-Addendum-Dec-2026.md` | Decisions 106–113 (Confirm number and email, underlined links, Offer assignment deferred, screen codes). |
| `decisions/Nav-Decisions-Addendum-Dec-2026-Part-2.md` | Decisions 114–121 (one Edit timesheet form, Confirm Arrival, receipts, sign-in every time, Schedule codes, notification settings, this documentation). |
| `Nav-and-Flow-Map-VIP-App.md` | Navigation tree, the assignment journey table and decisions 1–86. |
| `Screen-Codes-Reference.md`, `Sitemap-VIP-App.md` | Screen codes and where each screen lives in Figma and FigJam. |
| `../web/component-specs.html` | Component specs: system components to SwiftUI, custom components, patterns. |
| `VIP-Design-System.md`, `Dark-Neutrals-Update-VIP-Tokens.md`, `Library-Change-Requests.md` | Tokens, colour rules, dark neutrals, and library changes still waiting on the Figma library. |
| `accessibility-spec.md`, `Display-Settings-Spec.md` | VoiceOver, Dynamic Type, High Contrast, Reduce Transparency, Differentiate Without Color. |
| `PRD-Addendum-Add-Note-and-SD-Upload-Journeys.md` | The four-step Upload photos flow (not yet in the PRD body) and Add note. |
| `BACKEND-REQUIREMENTS.md`, `VIP-backend-needs.xlsx` | What the app needs from the backend; open questions for engineering. |
| `Developer-Handshake-Checklist.md` | What is open before a developer starts, what is not designed, and what has been checked. |
| `../ios/IMPLEMENTATION-NOTES.md` | SwiftUI notes for the Assignment Details header decisions. |

## Not in the repo

These live in the Claude Project and are not needed to build: the other PRD addenda (Report issue and call scheduler, Time-off withdraw and cancel days, Success metrics, Photo Data Capture work streams), the pitch deck outline and the case-study drafts. The first three are merged into the PRD (8.9, 8.13, Section 10); Photo Data Capture is a later phase.

## Keeping this folder current

The project copies were exported on December 16, 2026. If a project doc changes, re-export it here; until then the project copy is newer. `../web/prd.html` is regenerated from the PRD with `../scripts/gen-prd-html.py`; if the two disagree, the Markdown wins.
