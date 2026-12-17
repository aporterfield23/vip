# Developer handshake checklist: VIP Photographer App

Status as of December 16, 2026. Renamed from "Developer handoff checklist" on December 16, 2026; "handshake" matches `HANDSHAKE.md` in the repo, the developer instructions. "Designer" items are Alan's. "Claude" items can be prepared in a session. Everything a developer needs, with links, is in PRD Section 14 (Development).

## Blockers (before a developer starts)
| # | Item | Owner | Status |
|---|---|---|---|
| 1 | Publish the Figma library (Sheet Panel, Labelled Text Area, Text Area Compact, Type and Status None, Show Message), then "Update all" in the screens file | Designer | Open |
| 2 | ~~Decide date picker~~ **Decided December 16 (decision 122):** native `DatePicker` on Time Off. Redrawn in Figma and the demo (December 16). | Claude | Done |
| 3 | ~~Decide "In progress" chip colour~~ **Decided December 16 (decision 122):** Accent (library). Figma chips rebound (18); the library chip already had Accent. | Claude | Done |
| 4 | ~~Move PRD decisions 87–90, 100, 101, 104 into the PRD body~~ **Done December 16, 2026:** decisions 87 to 121 are merged into the PRD (see PRD-Changelog.md). Designer to review the merged text, especially the new "Rules that apply to every screen" block in Section 8. | Claude, then Designer approves | Review |
| 5 | Resolve the two "confirm with Alan" lines in `ios/IMPLEMENTATION-NOTES.md` (lines 25 and 97) | Designer | Open |
| 6 | Mark canonical screens "Ready for dev" in Dev Mode. Separate feature pages are fine (status is per frame). Clean copies of the Prototype-only screens (Sign in, Notifications, Account subpages, Add note, Upload photos, travel sheets) were added to feature pages on December 17; see "Where each screen lives in Figma" in Screen-Codes-Reference.md. On December 17 the redundant frames, Build Key, a working note and the Journey overview page moved under the REFERENCE divider, so only screens to build from sit under READY FOR DEV. Alan sets the status | Designer (restructure is a file-wide change, so not done unasked) | Open |
| 7 | Code Connect mappings from library components to SwiftUI | Claude, once the library is published and the iOS repo exists | Open |
| 8 | ~~Put a copy of each screen next to its VoiceOver panel~~ **Closed December 16, 2026.** The VoiceOver Specs page was removed from the Figma screens file. The accessibility spec is now plain text in the repo (`docs/accessibility-spec.md`), so developers do not need Figma access or a paid seat to read it. | Claude | Done |
| 10 | **Done December 16, 2026:** project docs exported to the repo (`docs/`, `docs/decisions/`), `HANDSHAKE.md` rewritten, `BACKEND-REQUIREMENTS.md` refreshed. Re-export when a project doc changes; the exported copies are snapshots. Not exported: the other PRD addenda (merged into the PRD), pitch deck, case studies. | Claude | Done |
| 9 | Review the generated per-screen reading order in `docs/accessibility-spec.md` (Part 3) line by line, then test with VoiceOver on a device once the iOS app exists. Only Notifications (A1d, A1d off, N1–N5) is reviewed. | Claude drafts, Designer approves | Open |

## Assets to supply
- App icon, launch screen, logo (exported). Both icon and launch screen use the green VIP logo (decision 122).
- Real QR code pattern (the library has a placeholder).
- Camera illustration and other artwork, exported.
- SF Symbols list with weights.
- Permission usage strings: camera, photos, notifications, location.

## Behaviour not yet shown in screens
- Loading, empty, error and offline state for each screen (confirm which exist in Figma).
- Motion and transitions (sheet presentation, header collapse, Reduce Motion alternatives).
- Haptics and keyboard behaviour. Focus order and announcements are now in the accessibility spec.
- Device scope: iPhone 13 and later (decision 122). Only 402 × 874 is designed; check layouts at 375 pt (13 mini) and 440 pt (16 Pro Max) wide. iPad and landscape not decided.
- Confirm number and Confirm email: wrong or expired code, too many attempts, expiry, number or address already in use, and app closed mid-change are not designed (decision 98).
- The Sign in screen (returning user, SI11) is in the demo and in Figma (Prototype pages).

## Accessibility
- **Source of truth:** `docs/accessibility-spec.md` in the repo (https://github.com/aporterfield23/vip/blob/main/docs/accessibility-spec.md). It holds global rules, shared component rules, per-screen VoiceOver reading order by screen code, Dynamic Type, High Contrast and known gaps. It replaces the Figma VoiceOver Specs page (removed December 16, 2026; a restore point "Before removing VoiceOver Specs page" is in the Figma version history).
- **Figma annotations:** Dev Mode annotations (category "Accessibility (VoiceOver)") remain on the Notifications screens (A1d, A1d off, N3, N4, N5 on Prototype – Light). They duplicate the spec. They are a view setting per person (Main menu > View > Annotations) and can be deleted if wanted. Viewing needs a Full or Dev seat.
- VoiceOver labels are proposed, not tested; testing is deferred until the iOS app exists. The Timesheets and Edit timesheet entries may still use the old "Driving" labels, and entries for the green "Confirm Arrival" button may still say "Arrived" (decision 115); check when reviewing Part 3 of the spec.
- Written WCAG audit not yet done.
- Contrast measured on pixels December 14 for Confirm number and Confirm email, Light and Dark: all text 4.6:1 or better (body 7.5 Light, 6.1 Dark; Verify and Open the link labels 4.6 on the green). Mail glyph 4.1 Light and 3.2 Dark (decorative, passes 3:1).
- Code box borders (WCAG 1.4.11, 3:1): the Figma boxes used Brand/Separator (1.2:1 Light, 1.5:1 Dark). Fixed December 14: unfocused digits on Enter the code and Confirm number (Prototype – Light and Dark, 20 boxes) now use Brand/Field Border and Brand/Field Fill, the same tokens as text fields. Measured: border 3.15:1 against the page and 3.5:1 against the box in Light; 4.2:1 and 3.45:1 in Dark. The demo already used these values (computed styles checked, Light and Dark). Focused box (accent border) 4.1:1 Light, 3.5:1 Dark.
- Dynamic Type at the largest sizes not designed or tested.
- Demo switches are all named (done December 11): Show assignment icons, Allow notifications and five notification types.
- Text-only links (I already have an account, Not now, Resend code, Resend link) are underlined in Figma and the demo (decision 108).

## Engineering inputs outside the design files
- Data model and the API / SDK chip-adapter contract (`docs/BACKEND-REQUIREMENTS.md`, `docs/VIP-backend-needs.xlsx`).
- Analytics events matching the success-metrics addendum.
- Sign-in and session rules; push notification copy.

## Housekeeping
- When using the Figma MCP, link to one screen frame, not a section or page (a section can exceed 150k tokens). Figma's MCP panel shows an estimated token count for the selection (Schedule tab – screens is about 159k); the sitemap links each code to a single frame.
- Tag design version `design-v1.0` (deferred).
- Library components for separators, cards, sheet bodies, notification rows and the offline notice are published and the screens are updated (December 16). Swap done December 16: about 1,620 hand-built separators are now Separator instances (Schedule, Assignment Details, Journey, Timesheets, Time Off, Account, Prototype Light and Dark, High Contrast) and the two SC1 Offline notices are Offline Notice instances (viewed: Schedule Light and Dark Offline, Timesheets TS3 Light, Assignment Details S1 Dark; High Contrast and other frames not viewed). Left as frames on purpose: Cards and Sheet Bodies (the library versions have no slots, and the rows inside differ on every screen) and the notification settings rows (already instances of the library Row). component-specs.html and the Component-Specs project doc updated December 17. High Contrast frames checked December 17 (viewed S1 Light HC and N4 Dark HC; separator contrast measured 3.49:1 Light HC and 4.24:1 Dark HC on all 12 frames). Slots for Card and Sheet Body cannot be added through the Figma plugin API; Alan adds them by hand in the library (select the rows area inside the component, Create slot), then publishes.
- Design QA parity: scoped checks done December 11 and December 14 (see below); a full pass is still open.
- Open design items from December 16: Figma S7b and S7e differences from the demo. Done in decision 123: Add note button is 44 pt in Figma (Assignment Details and Prototype pages; Proposal "before" frames stay as history); Light accent-text #006642 approved.

## Decisions needed from Alan (found in the December 16 developer review)
- ~~Minimum iOS version~~ Resolved (decision 123): iOS 27. Still open: whether Android is in scope (PRD 8.1 says iOS and Android; designs and SwiftUI notes are iOS only). Device scope is now iPhone 13 and later (decision 122); iPhone SE is out.
- ~~Phase 1 tab count~~ Resolved (decision 122): Time Off and Notifications are Phase 1, four tabs.
- Time zone rule for "midnight on the assignment day" and the early-start rule.
- Offline: the notice and "Last synced on …" are decided (decision 122, PRD 8.16). Still open: whether time events, notes, timesheet edits and time-off requests queue and send later.
- Map chooser: decided (decisions 124 and 125): action sheet on first use, the app remembers the choice, App Store opens if the chosen app is not installed. Changed in Settings: Account → App settings → Maps (decision 126, A1e).
- ~~Distribution~~ Resolved (decision 123): MDM. Still open: which MDM product and how apps and accounts are provisioned and revoked.

## Decided December 16 (decision 122)
- In progress chip = Accent (library). Time Off uses the native date picker. App icon and launch screen use the green VIP logo. iPhone 13 and later. Time Off and Notifications are Phase 1. Offline notice with last-sync time.
- Done December 16: receipt note and 2 MB caption in Figma, In progress chips now Accent, SC1 Offline frames, library components for separators, cards, sheet bodies, notification rows and the offline notice, demo offline notice. Waiting on Alan: publish the library, then "Update all" in the screens file; then swap hand-built cards, separators, sheet bodies and notification rows for instances. Done later the same day: native date picker on TO1b (Figma and demo), app icon and launch screen frames (placeholder pill logo; need the real logo file), demo checked at 375 and 440 pt. Still to do: real VIP logo artwork and exported icon set, Figma frames at 375 and 440, Dynamic Type at the new widths.

## Done this round
- Library: Sheet Panel, Labelled Text Area, Text Area Compact, Type and Status None, Show Message on Action Sheet Content.
- Screens: Profile photo sheet, Reason fields and status-only headers are library instances.
- Demo: seven switches named; Profile photo sheet now has the "Profile photo" title as in Figma. axe clean on Account and Notifications, Light and Dark.
- December 14: Confirm number and Confirm email drawn in Figma (Light and Dark) and wired into the Account flow (now 15 screens, decision 107; decisions 93, 97 and 98 updated to match). Text links underlined in Figma and demo. Demo Welcome and Stay up to date match Figma, and Stay up to date has no back button (decision 108). Code box borders fixed in Figma.
- December 16: Notifications settings (A1d) designed; Account walk is 16 screens. FigJam sitemap rebuilt as a tree with links to Figma frames. Scrolled headers opaque with a hairline separator. Prototype entry-card counts and counters match the walk order. Plain-text accessibility spec added to the repo; VoiceOver Specs page removed from Figma. Checklist renamed Developer handshake checklist; PRD Section 14 (Development) added.

## Token parity check, December 17, 2026
Figma Colors, Layout and Typography variables compared value by value with `tokens/tokens.json`, the asset catalog and the generated Swift. Found and fixed: Warning (Light) was #D97802 in Figma and #B25000 in the repo (Figma library updated to #B25000; **library needs publishing, then Update all**); Field Fill and Field Border were in Figma only (added to `tokens.json`, Swift and the asset catalog); the Increase Contrast separator was #E2E2E2 / #2E3B60 in the repo and #848998 / #7D8392 in Figma (repo now follows Figma through `vip.highContrast` in `tokens.json`); Caption 2 (11 pt) and the display semibold style were missing (added). Everything else matches: 31 brand colours in Light and Dark, 9 spacing and 10 radius values, the type scale at the default size. Not checked: which screens show Warning (the Light value changed), the Figma Dynamic Type size table (reference only; iOS scales the system styles), per-style letter spacing for SF Pro (iOS applies its own).

## Design QA parity, scoped December 11 and December 14
Checked: Account (Profile photo sheet) and Notifications in the demo against Figma, Light and Dark where noted below; sign-in Welcome and Stay up to date on December 14.
| Screen | Demo | Figma | Verdict |
|---|---|---|---|
| Profile photo sheet, Light | Was untitled | Titled "Profile photo" | Fixed in demo; matches (viewed Light only) |
| Notifications switches | Unnamed | n/a | Fixed; axe clean, Light and Dark |
| Welcome, Light | Different copy and logo | Pill logo, "Welcome to VIP", footnote | Fixed in demo; matches (viewed demo Light and Figma Light; Dark not viewed) |
| Stay up to date, Dark (demo) | No row descriptions, back button | Row descriptions, no back button | Fixed in demo; matches (viewed demo Dark; Light and Figma Dark not compared pixel by pixel) |
| Confirm number, Confirm email | In demo | Added | Matches in structure; copy confirmed by reading the demo source; Light and Dark Figma viewed and contrast measured, demo screens not re-viewed |
| Code boxes (Enter the code, Confirm number) | Field border tokens | Was Brand/Separator | Fixed in Figma; matches (Confirm number viewed Light and Dark; Enter the code rebound but not viewed) |
Not checked: all other screens, Dark profile photo sheet visually, Reason fields (the demo has no matching screen), Dynamic Type, states beyond those touched, demo scrolled headers for opacity.
