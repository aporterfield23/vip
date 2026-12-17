# VIP Photographer App: sitemap (December 17, 2026)

The sitemap is a FigJam board laid out as a left-to-right tree: the app root, then the four tabs plus Sign in, then one horizontal band per tab. Each box carries its screen code and links to its canonical Figma frame on a page under READY FOR DEV (97 of 103 boxes, retargeted December 17 from the Prototype copies; S6c, S6e, S8c and S8e link to their frames in the Reference page because they repeat S2c and S3c; the app root and the five entry and tab boxes have no frame; S5e Discard changes added December 17). Screens are green, sheets and menus amber, alerts red, tabs and root dark green.

**FigJam board:** https://www.figma.com/board/iXfLZYFm7MJKrpjausURbk
**Journey states (Figma):** page "Assignment Journey – states" in the screens file (https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs/), now under the REFERENCE divider because it is an overview diagram, not a screen to build from. Light only; Dark is on the Assignment Details page.

## Structure
- **App entry:** Sign in and Register (SI1 to SI11). SI1 to SI11 for returning users, then SI11 to SI6 (decision 118). The Account sign-out alert (A10) returns to SI1; it is named in the A10 box, not drawn as an arrow.
- **Tabs:** Schedule, Time Off, Timesheets, Account.
- **Schedule (SC):** SC1 Upcoming and SC2 Past 5 days, then Assignment Details S1 to S11 as a vertical column (S8 Uploading before S7 Submit timesheet). Sheets, menus and alerts sit to the right of the state that opens them.
- **Time Off:** TO1 to TO5 with TO1b, TO2b, TO3b.
- **Timesheets:** TS1 to TS8 with TS3b and TS3c.
- **Account:** A1 to A10, including A1d Notifications and its "off in iPhone Settings" variant, and A1e Maps (decision 126).

## Rules for developers
- One code is one screen. A letter after the number is a sheet, menu or alert opened from that state.
- The journey states are on the Figma page "Assignment Journey – states" (Reference): primary button, secondary actions and what changes for each state.
- The board is drawn from the Nav and Flow Map and the Screen Codes Reference. If they disagree with the board, the docs win; tell Alan.

## Known gaps
- Arrows show the main path, not every link in the clickable prototype. SC2 Past 5 days also opens S1, and S8b branches from S8; neither is drawn as a cross-link.
- Some long box labels are cut off on the board; the full name is on the linked Figma frame.
