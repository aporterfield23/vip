# VIP Photographer App: screen codes reference (December 15, 2026)

Companion to decision 112 (Nav-Decisions-Addendum-Dec-2026.md). One code means one screen, on the build page and on Prototype – Light and Dark.

**The rule:** a prefix plus a number is a journey or list state. A letter after the number is a sheet, menu or alert opened from that state. Tab variants, scrolled states and single-day variants keep the state's code and add a label (S4 Arrived – Notes tab). Each build page has up to three sections: the journey, other states and variants, and supporting screens.

## Assignment Details (prefix S)
- **Journey:** S1 Scheduled – before assignment day, S2 Scheduled – assignment day, S3 Traveling to assignment, S4 Arrived, S5 Assignment in progress, S6 Assignment ended – upload photos, S8 Uploading photos, S7 Photos uploaded – submit timesheet, S9 Time submitted – Uploaded, S10 Completed. (S8 comes before S7 because photos upload before the timesheet is submitted; the codes keep their numbers. S8b Upload failed branches from S8.)
- **Other states:** S4 Arrived – Notes tab, S4 Arrived – Schedule tab, S4 Notes tab – photographer view, S8b Upload failed, S11 Cancelled.
- **Supporting:** S2b Can't attend sheet; S3b Location tapped – choose map app; S4a More menu open, S4c QR code sheet, S4d QR code unavailable, S4e No QR code – log teams manually, S4f Team log sheet, S4g Image numbers help sheet, S4i Timesheet sheet (Arrived), S4j Edit timesheet, S4k Timesheet sheet – edited, S4o Add receipt – empty, S4p Add receipt – filled; S5b Report issue sheet, S5c Equipment issue form (empty, filled), S5d Equipment issue sent banner (was an alert, decision 127), S5e Discard changes – action sheet (decision 127); S7b Timesheet sheet. Prototype only: S4b saved banner, S4h Can't attend (opened from S4a; same sheet as S2b), S4l start-time reminder, S4m Start now? alert, S4n Edit team log sheet, S7c Edit timesheet – current values, S7d Edit timesheet – changes entered, S7e Timesheet sheet – edited.
- **Time Off (S12, S12b, S12c):** retired; see Time Off below.

## Sign in and Register (prefix SI, December 15, 2026)
Before December 15 this flow reused S1 to S10 (the Assignment Details codes) and a new Sign in screen would have been S11 (Cancelled). It now has its own prefix. Prototype – Light and Dark, 12 screens each.
- **First-time journey:** SI1 Welcome, SI2 Enter invite code, SI3 Invite code entered, SI4 Create your account, SI5 Create password, SI6 Verify it's you, SI7 Enter verification code, SI8 Stay up to date, SI9 iOS notification permission, SI10 You're all set.
- **Other states:** SI2b Invalid invite code.
- **Returning (after signing out):** SI11 Sign in – returning (email and password), then SI6 and SI7 (decision 118). The Account sign-out alert is A10.

## Schedule (prefix SC, December 16, 2026)
- **List states:** SC1 Schedule – Upcoming (the Full experience frame), SC2 Schedule – Past 5 days.
- **Variants of SC1:** SC1 Schedule – scrolled, SC1 Schedule – Upcoming – Uploading photos, SC1 Schedule – Upcoming – Upload failed, SC1 Schedule – Upcoming – Offline (Light and Dark; the offline notice with "Last synced on …", decision 122; the notice appears the same way under the header of every screen).
- Renamed on the Schedule page and on Prototype – Light and Dark (20 frames). The prototype entry frames "Schedule Light" and "Schedule Dark" keep their names, as other entry frames do.

## Time Off (prefix TO)
- **Journey:** TO1 Time Off (list), TO2 Pending request, TO3 Approved multi-day, TO4 Request withdrawn, TO5 Time Off cancelled.
- **Single-day variants (moved to Reference December 17):** TO3 Approved single day (was S12), TO5 Time Off cancelled (single day) (was S12c).
- **Supporting:** TO1b Request sheet, TO2b Withdraw request – action sheet, TO3b Cancel Time Off – action sheet, TO3c Cancel Time Off – action sheet (single day) (was S12b).

## Timesheets (prefix TS)
- **Journey:** TS1 Open, TS2 Approved, TS3 Paid (list tabs); TS4 Open entry, TS5 Approved entry, TS6 Paid entry – Elk Grove, TS7 Edit timesheet, TS8 Payment statement PDF.
- **Other states:** TS3 Paid – scrolled, TS3 Paid – year to date, TS7 Edit timesheet – errors. TS3 Paid – last year and TS6 Paid entry – St. Ignatius, Townhall and Rich Township moved to Reference on December 15 (see below); they stay on Prototype – Light and Dark.
- **Supporting:** TS3b Paid – Period sheet, TS3c Paid – Date range sheet.
- **Build page:** since December 14 the Timesheets page holds every journey, other-state and supporting screen, Light and Dark (the screens that were Prototype-only were copied over, without the prototype counters, triangles and links).
- **One form:** TS7 Edit timesheet (formerly Edit entry), S4j, S7c and S7d are the same form, in different containers. Photography time is in S7c and S7d (before submission) and not in TS7 (after submission) or S4j (not started yet). See decision 114.

## Screens moved to Reference (December 15, 2026)
Page: "Moved from Ready for dev – redundant screens", under the Reference divider. Light and Dark, each with a note on the frame row. These repeat the layout of a screen that stays on the build page, so a developer does not need them. The Prototype pages keep their copies because the clickable flow links to them.
| Moved screen | Same layout as | Why it exists |
|---|---|---|
| TS6 Paid entry – St. Ignatius | TS6 Paid entry – Elk Grove | Values differ; the Paid tab links to each entry in the prototype |
| TS6 Paid entry – Townhall | TS6 Paid entry – Elk Grove | Same |
| TS6 Paid entry – Rich Township | TS6 Paid entry – Elk Grove | Same |
| TS3 Paid – last year | TS3 Paid – year to date | Numbers differ (Jan 1 – Dec 31 of last year) |
| S4h Can't attend – action sheet (Assignment Details copy) | S2b Can't attend – action sheet | Opens from the S4a More menu; the prototype wires it |
Candidates not moved: S4 Arrived – Schedule tab, S5c Equipment issue form (empty and filled, keep both for the Send button states), Schedule – Uploading photos and Upload failed. (The Time Off single-day variants moved on December 17, see the end of this file.)

## Figma page order (December 17, 2026)
Covers; READY FOR DEV (Schedule, Assignment Details, Timesheets, Time Off, Account, Sign in, App icon and launch screen); PROTOTYPE (Prototype – Light, Prototype – Dark); ACCESSIBILITY (High Contrast (subset); the VoiceOver Specs page was removed December 16, 2026, see docs/accessibility-spec.md); REFERENCE (Proposal – Assignment header, Assignment Journey – states, Moved from Ready for dev – redundant screens). Alan moved VoiceOver Specs and High Contrast under a new Accessibility divider; VoiceOver Specs was later removed (decision 121).

## Account (prefix A, December 16, 2026)
A1 Account, A1b Account – Settings (scrolled), A1c Appearance, A1d Notifications (and A1d Notifications – off in iPhone Settings), A1e Maps, A2 Edit name, A3 Edit job title, A4 Edit phone number, A5 Edit email, A5b Confirm number, A5c Confirm email, A6 Edit address, A7 Change password, A8 Password updated, A9 Update photo sheet, A10 Sign out confirmation (alert). A1 is on the Account page and the rest are in its sections "Account – subpages and settings" and "Notifications" (clean copies made December 17); Prototype – Light and Dark keep the clickable originals. A1d was added December 16, 2026 to match the demo; the Account walk on Prototype is now 16 screens (counters updated). The "off in iPhone Settings" variant is Prototype-only and has no counter or triangles.

## Not coded
Entry frames of a prototype flow (Assignment Details Light, Time Off Light, Timesheets Light) keep their own names. 

## Other Assignment Details codes (December 16, 2026; clean copies on the Assignment Details page since December 17)
S2c Start travel – confirm sheet, S3c Arrived – travel log sheet, S6b Upload skipped – start travel, S6c Start travel – confirm sheet, S6d Traveling after assignment, S6e Arrived – travel log sheet, S6f Edit travel log – current values, S6g Edit travel log – changes entered, S6h Arrived – travel log edited, S8c Start travel while uploading – confirm sheet, S8d Traveling while uploading, S8e Arrived – travel log sheet.

## Where each screen lives in Figma, and which frame is canonical (December 17, 2026)
Rule: a developer builds from the **canonical** frame and ignores the rest. Mark only canonical frames (or their sections) "Ready for dev" in Dev Mode. The canonical frames are clean: no screen counter, no navigation triangles, no Dynamic Island hotspot and no prototype links. The Prototype pages keep the clickable flow and are not for build.

| Screens | Canonical page and section | Notes |
|---|---|---|
| SC1, SC2 and SC1 Offline (Schedule) | Schedule | Light and Dark. |
| S1 to S11 and their sheets, menus and alerts | Assignment Details: journey, other states, sheets and menus | |
| Add note (sheet empty, sheet filled, Notes with saved note) | Assignment Details: Add note (lead) | Copied December 17, 6 frames. Add note – Notes (lead) moved to Reference (same as S4 Arrived – Notes tab). |
| Upload photos, four steps (Assignment ended, 1 to 4, Category menu, Uploading, Photos uploaded) | Assignment Details: Upload photos, four steps | Copied December 17, 16 frames. |
| S2c, S3c, S4b, S4l, S4m, S4n, S6b, S6d, S6f to S6h, S7c to S7e, S8d | Assignment Details: travel and other sheets | Copied December 17, 30 frames. S4h, S6c, S6e, S8c and S8e are in Reference (same sheets as S2c and S3c). |
| TS1 to TS8 (Timesheets) | Timesheets | Includes the Period and Date range sheets and the payment statement. |
| TO1 to TO5 (Time Off) | Time Off | Includes TO1b Request sheet (native date picker) and the action sheets. The single-day variants (TO3, TO5, TO3c) are in Reference; they match the multi-day layout with one date. |
| A1 | Account | The old "Account scrolled" frames moved to Reference; A1b is the scrolled screen. |
| A1b to A10, A1d | Account: subpages and settings | Copied December 17, 30 frames. |
| N1 to N5 (Notifications) | Account: Notifications | Copied December 17, 10 frames. |
| SI1 to SI11 (Sign in and Register) | Sign in (new page) | Copied December 17, 24 frames. |
| App icon and launch screen | App icon and launch screen | Placeholder logo until the real artwork arrives. |
| S4, S1, N4, N5, Account in High Contrast | High Contrast (subset) | Evidence for Increase Contrast, not a second design. Use for colour and border values only. |
| Proposal – Assignment header; Assignment Journey – states (the Journey overview diagram, moved December 17); Moved from Ready for dev | Not for build | Under the REFERENCE divider. History, evidence and overview diagrams. |

The copies are clones, so the Prototype originals are unchanged. A later change to a screen must be made on both, or the Prototype copy deleted once nobody clicks through it. The old note that "Account (A1 only) and the Prototype-only screens have no clean copy" no longer applies. Checked December 17: no overlaps, no leftover counters, triangles, hotspots or links on the new sections; screens viewed: SI1 Light, SI sheet of 24 at small size, Add note and Upload photos section at small size, A7 Dark, S6e Light. The other copied frames were not viewed one by one. The Dev Mode status is not set (Alan does that).

## Moved to Reference on December 17, 2026
Section "Moved December 17 – same layout as a kept screen" on the page "Moved from Ready for dev – redundant screens", Light and Dark, each with a note naming the screen it repeats: S6c and S8c (same sheet as S2c), S6e and S8e (same sheet as S3c), Add note – Notes (lead) (same as S4 Arrived – Notes tab), TO3 Approved single day, TO5 Time Off cancelled (single day) and TO3c Cancel Time Off – action sheet (single day) (same as the multi-day screens), Account scrolled (same as A1b). Also moved: Build Key – Assignment Details and a working note (section "Not screens"), and the page Assignment Journey – states (now under the REFERENCE divider). Node IDs did not change. Screens that look alike but differ in content stayed: S4j, S7c, S7d and TS7 (the Edit timesheet form has a Photography time field only before submission), S5c empty and filled, and the Schedule upload bar variants.
