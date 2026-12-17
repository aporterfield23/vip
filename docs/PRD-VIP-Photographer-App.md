# VIP Photographer App Product Requirements Draft

Visual Image Photography (VIP) — Photographer Mobile App

**Author:** Alan Porterfield — drafted with Claude
**Status:** Draft (living document). Change history is in PRD-Changelog.md.
**Last updated:** December 17, 2026 (decisions 87 to 123; Section 14, Development)
**Source of truth:** this PRD for requirements; Nav-and-Flow-Map-VIP-App.md and the November addenda for the design decisions log. Decisions 87 to 121 were merged into this PRD on December 16, 2026 (see PRD-Changelog.md); the addenda in `docs/decisions/` keep the rationale. Items still open are marked as such, and Section 14 lists every developer resource.
**Platforms:** iOS and Android (native or cross-platform, TBD — see Open Questions). Designs are currently iOS-first. **Devices (decision 122):** iPhone 13 and later, 375 to 440 pt wide; iPhone SE is not supported; **minimum iOS version 27 and distribution through MDM (decision 123).**
**Priority vs. phase:** P0, P1 and P2 rank importance within the product. Section 12 sets the delivery phase. Where a section ships in a different phase than its label suggests, its heading says so.

---

## 1. Overview

VIP employs field and lead photographers to cover photography assignments (sports portraits, school portraits, and similar jobs) on behalf of client organizations. Today, assignment dispatch, time tracking, mileage/toll capture, and issue reporting happen through disconnected or manual channels, which creates payroll errors, slow reassignment when a photographer can't make an assignment, and no single source of truth for an assignment's status.

This PRD defines a mobile app that gives invite-only, MFA-authenticated photographers a weekly schedule of their assigned assignments, lets them run the full lifecycle of an assignment (travel to → arrive → shoot → end assignment → upload photos and submit the timesheet), captures the data needed to calculate what they're owed, lets them upload assignment photos from a memory card via an SDK-connected adapter, and gives them fast paths to report problems or hand off an assignment.

## 2. Problem Statement

Photographers currently have no single mobile tool that tells them where to be, tracks the time and mileage they're owed for, and lets them flag a problem before it becomes a problem. Schedulers and payroll, in turn, lack a reliable, time-stamped record of travel time, assignment time, tolls, and parking costs, which slows down timesheet approval and creates disputes. When equipment fails or a photographer runs into a problem on-site, there's no fast, mobile-first way to get it to the right person. Problems that need a person (running late, a no-show, a client issue, not being able to attend) are handled by phone, so the app puts the right number one tap away and logs the call; equipment failures are reported in the app so the equipment coordinator can follow up (see 8.9).

## 3. Goals

1. **Single source of truth for photography assignments** — photographers can see every assignment assigned to them for the week ahead, with the status of each, without calling or emailing a scheduler.
2. **Accurate, self-service time & expense capture** — assignment time, travel time, mileage, tolls, and receipts for parking and equipment are captured directly by the photographer in the field, timestamped, and flow into a timesheet without manual re-entry.
3. **Faster reassignment when plans change** — a photographer who is running late, cannot attend, or has a problem reaches the right person (scheduler, account coordinator or equipment coordinator) in one or two taps from the assignment, cutting the resolution time for at-risk assignments.
4. **Faster turnaround from shoot to delivery** — photo upload via the SDK chip adapter moves an assignment from Processing to Uploaded without the photographer needing a separate workflow or desktop step.
5. **Controlled flexibility** — photographers who are authorized to offer their assignments to others can do so without waiting on a scheduler to manually reassign, while schedulers retain control over who has that permission.

## 4. Non-Goals (v1)

- **Scheduler/dispatcher admin tooling.** This PRD covers the photographer-facing app only. Creating assignments, assigning photographers, approving timesheets, and granting offer-assignment permissions happen in a separate scheduler-facing system that this app reads from and writes status/time/notes back to.
- **The tablet application.** The app only generates and displays the assignment QR code; building or specifying the separate tablet app that consumes it is out of scope here.
- **Full payroll processing.** The app feeds a timesheet once a scheduler approves it; running payroll itself is a separate system.
- **In-app chat.** Explicitly a future milestone (see Section 13).
- **Photo editing, culling, or delivery to clients.** The app uploads raw assignment photos off the memory card; any editing/delivery pipeline is downstream and out of scope.
- **Reviewing and deciding time-off requests.** The app lets a photographer submit a time-off request, see its status, and cancel or withdraw it (see 8.13); approving or denying it happens in the scheduler-facing system described above.
- **Reporting "can't attend" through the app.** The photographer must phone the scheduler. The app only provides the scheduler's phone number to tap (see 8.9); it does not notify the scheduler or change the assignment's status.

## 5. Personas

- **Field Photographer** — the primary user. Receives assigned assignments, runs the shoot-day workflow, tracks time/mileage/tolls, uploads photos, reports issues.
- **Lead Photographer** — a field photographer with one additional capability: appending notes to an assignment that schedulers and account managers can see.
- **Scheduler/Dispatcher** — not a user of this app, but the counterpart who creates assignments (in "Draft"), assigns them, grants/revokes offer-assignment permission, approves timesheets, and approves/denies time-off requests. Referenced throughout as the recipient of status changes, call-ins, notes, and time-off requests.
- **Account Manager** — not a user of this app; consumes assignment notes and status for client-facing visibility.
- **Account Coordinator** — not a user of this app; takes the call when a photographer has a client issue (Report issue → Call account coordinator).
- **Equipment Coordinator** — not a user of this app; is notified when an Equipment issue report is created and follows up with the photographer.
- **Payroll Admin** — not a user of this app; consumes the approved timesheet.

## 6. Assignment Status Lifecycle

| Status | Visible to a photographer? | Meaning |
|---|---|---|
| Draft | No (scheduler-only) | Assignment created but not yet finalized/assigned |
| Scheduled | Yes | Assigned to a photographer, upcoming |
| Active | Yes | Photographer has started the journey (traveling to → arrived → shooting → assignment ended — see 8.4) and has not yet submitted the timesheet |
| Processing | Yes | Journey complete and timesheet submitted; photos not yet confirmed uploaded |
| Uploaded | Yes | Journey complete and photos confirmed uploaded via SDK chip adapter |
| Completed | Yes | Assignment fully closed out (e.g., timesheet approved) |
| Cancelled | Yes | Assignment will not occur / was called off |

Notes:

- Draft is a system status set by schedulers and is filtered out of anything the photographer sees; it exists so schedulers can build assignments before they're ready to publish.
- Cancelled is reachable from Scheduled or Active (e.g., client cancels, or a scheduler cancels the assignment after a photographer calls in directly to say they cannot attend).
- Photographers can start uploading photos as soon as they log End Assignment (see 8.8). An upload that finishes while the assignment is still Active does not change the status; the assignment moves to Uploaded when the timesheet is submitted. The timesheet does not wait for photos: if a photographer submits the timesheet first, the assignment is Processing until the upload is confirmed, then moves to Uploaded. (Engineering to verify the Processing/Uploaded transition.)
- Time-off requests (see 8.13) are a separate concept from assignment status — they track photographer availability, not the state of any single assignment.

## 7. User Stories

### As a Field Photographer

- I want to see my assigned assignments for the week ahead grouped by date so I know where I need to be and when.
- I want each assignment line item to show the start/end time, assignment type, client name, and city so I can scan my week at a glance.
- I want to tap an assignment to open a full details screen with the actions available to me for the step I'm at in the assignment.
- I want to step to the previous or next entry from the details screen, including back through the previous 5 days, without returning to the list, so I can quickly find an assignment I'm asked to re-upload photos for.
- I want the Start Travel button to appear at midnight on the day of the assignment, with a note telling me when to leave to be on time given traffic.
- I want to log when I start traveling to an assignment, arrive, start the assignment, and end the assignment, so my time is captured accurately without manual timesheets, and then add my travel home when I fill in my timesheet.
- I want to open one Timesheet that already shows my logged times and distance, add any tolls and receipts for parking or equipment, and submit it, without waiting for my photos to upload, so I'm reimbursed correctly.
- I want to see my calculated earnings for an assignment (assignment time, travel time, distance, tolls) once it's complete, so I can verify it before it goes to payroll.
- I want my photography assignment time and my travel time shown and paid as separate categories, since they have different pay rates, so I can trust that my earnings were calculated correctly.
- I want to view my approved timesheet in the app once a scheduler signs off on it.
- I want to see the QR code for my Sports assignment on the assignment screen, and tap it to enlarge it, so it can load my tablet with the names of the athletes I will be photographing.
- I want to upload assignment photos from my memory card using a connected SDK chip adapter as soon as I end the assignment — before I fill in my timesheet — so the assignment moves to Uploaded without a separate desktop step.
- I want to be reminded to upload my photos so I don't forget.
- I want to see my assignments from the previous 5 days so I can come back a day later to upload or re-upload photos if there was a problem.
- I want to see a persistent "Uploading photos" bar while an upload runs so I can see progress and get back to my assignment from anywhere in the app.
- If I'm running late or the lead photographer doesn't show up, I want to call my scheduler in one tap from the assignment (Report issue → Call scheduler).
- If I have a problem with the client, I want to call the account coordinator in one tap from the assignment.
- If my equipment fails, I want to report it in the app, with up to 4 photos if useful, so the equipment coordinator is notified and can follow up with me, even if I have no connection at the moment.
- If I can't attend an assignment at all, I want a "Can't attend" action before I start the assignment that offers a Call scheduler button so I can call in one tap. The call itself is not something I do in the app.
- If I have permission, I want to offer my assignment to another eligible photographer before the day of the assignment, so coverage isn't blocked on the scheduler.
- I want to log in with an invite code and multi-factor authentication, since this app is not publicly available.
- I want to request time off for specific upcoming dates so the scheduler knows when I'm unavailable before assigning me.
- I want to see the status of my time-off requests (pending, approved, denied, or cancelled) so I know whether I can still be scheduled on those dates.
- I want to withdraw a pending time-off request, or cancel an approved one at least a day ahead, myself, so my availability is right when my plans change.
- I want my approved time off to show on my weekly schedule so I have one place that reflects my full availability, not just my assignments.
- I want to be notified if a time-off request is denied so I know I may still be scheduled on those dates.

### As a Lead Photographer (in addition to the above)

As a lead photographer, I want to append notes to this assignment so schedulers and account managers have the most current information without needing to call me. This information should also allow for photos to be added and reused for future assignments at the location.

### As a Scheduler / Account Manager / Coordinator (consumers, not app users)

- As a scheduler, I want photographers to call me directly when they are running late, can't attend or a lead doesn't show, and I want the system to log that they tapped the call button, so I can reassign the assignment with minimal delay.
- As an equipment coordinator, I want to be notified when a photographer reports an equipment issue, with the equipment type, a description and photos, so I know what to do and can follow up with them.
- As an account coordinator, I want photographers to call me directly about client issues, and I want the call tap logged.
- As a scheduler, I want to control which photographers are permitted to offer their assignments to others.
- As a scheduler, I want to review and approve or deny photographer time-off requests so I can plan coverage around their availability, and to be told when a photographer cancels approved time off.
- As a scheduler, I want approved time-off to be clearly flagged when I'm assigning a photographer, so I know not to schedule them on those dates even though the system won't stop me if I need to anyway.
- As an account manager, I want to see the latest lead-photographer notes on an assignment so I have accurate, current information for the next assignment at this location.

## 8. Functional Requirements

Prioritized using MoSCoW:

- P0 (Must-Have)
- P1 (Nice-to-Have)
- P2 (Future Consideration)

**Rules that apply to every screen** (merged from decisions 101, 108, 109 and 112):

- **Short forms (decision 101).** A form whose fields are all visible without scrolling (roughly one to three fields) keeps its primary button disabled until the required input is valid, and a live hint or requirements list under the field says why. Examples: Edit phone number, the other Profile edits, Create account, Change password, verification codes, sign-in, Equipment issue, Request Time Off, Date range, Travel log edit, Add note.
- **Long or scrolling forms (decision 101).** The primary button stays enabled. Tapping it with a problem shows an inline error under every field that needs fixing, scrolls to the first and moves focus to it. Examples: Edit timesheet (both the sheet and the Timesheets tab). Errors then update live as the person fixes them. Disabled buttons are exempt from the 3:1 contrast rule but still need a visible explanation.
- **Text links.** Text-only buttons (I already have an account, Not now, Resend code, Resend link) are underlined so a link is not marked by colour alone (decision 108). Bordered pill and sheet buttons are not underlined.
- **Discard changes (decision 127).** Cancel on a sheet that has unsaved input (Equipment issue with a description or photos, Add note with text, Request Time Off with a start date) opens an action sheet "Discard changes?" with a red **Discard Changes** and **Keep Editing**. Cancel on an untouched sheet just closes it. Back inside a sheet (below) does not ask.
- **Back inside a sheet (decision 109).** A Back button in a sheet header (Image numbers help, the Upload photos steps, the Add receipt and Edit timesheet screens inside the Timesheet sheet) is the same plain chevron as the navigation bar's back button: 44 × 44 pt, primary text colour, no fill or glass.
- **Offline (decision 122).** When the phone has no connection, every screen below the header shows an offline notice (8.16).
- **Screen codes (decision 112).** A prefix plus a number is a journey or list state (S Assignment Details, SC Schedule, TO Time Off, TS Timesheets, A Account, SI Sign in, N Notifications); a letter after the number is a sheet, menu or alert opened from that state. One code is one screen, in Figma, the sitemap and this PRD. See `docs/Screen-Codes-Reference.md`.

### 8.1 Authentication & Access — P0

- **App icon and launch screen (decision 122):** both use the green VIP logo (the same logo as the Welcome screen). The launch screen is static (no animation, no text), in the light and dark appearance. Drawn in Figma on the page "App icon and launch screen" with the placeholder pill logo; the real logo artwork replaces it before build.

- App is invite-only: a photographer must receive an invite (code or link) from a scheduler to create an account.
- Login requires multi-factor authentication (MFA) at every sign-in (decision 118): a photographer who signs out signs back in with email, password and a text-message code, and the sign-out alert says so. The second factor is a verification code sent by text message (SMS) to the photographer's mobile phone; there is no authenticator app option.
- Supported platforms: iOS and Android (the Android scope is undecided; designs and developer notes are iOS only).
- **Screens (SI1 to SI11).** Welcome ("Welcome to VIP", "VIP is invite only. Use the invite from your scheduler to set up your account.", Enter invite code, I already have an account, footnote "Need an invite? Contact your scheduler."); Enter invite code (and Invalid invite code); Create your account; Create password (with Show / Hide password); Verify it's you ("We'll text a verification code to your mobile phone every time you sign in."); Enter verification code; Stay up to date; iOS notification permission; You're all set. **Stay up to date has no back button** (the code is already spent); its only exits are Turn on notifications and Not now, and each notification type has a one-line description (decision 108). **Returning sign-in (SI11):** after signing out, Welcome, I already have an account, then Sign in ("You're signed out. Enter your email and password, then confirm with a text-message code."), Verify it's you and the code screen. Continue is disabled until both fields are filled (decision 118).
- **Acceptance criteria:**
  - [ ] A user without a valid invite cannot create an account.
  - [ ] Login fails without completing a second MFA factor.
  - [ ] The only MFA method offered is a text message code to the mobile phone on the account.
  - [ ] A revoked photographer's access is disabled centrally (from the scheduler system) and takes effect on next app auth check.

### 8.2 Weekly Schedule View — P0

- The Schedule is the app's default tab. It shows the week ahead, assignments grouped under date headings (Calendar "Schedule" list view pattern).
- Each line item shows: the start and end time as the title, then the assignment type (e.g., "Sports Portraits," "School Portraits"), organization name, and location city below it. Each entry leads with a 44 pt circular tile holding the type glyph (basketball for Sports, graduation cap for School). The glyphs are hidden when the **Show assignment icons** switch in Account is off, and the text then moves to the leading edge (decisions 89 and 92).
- Multiple assignments on the same date stack under one date heading.
- Approved time-off (see 8.13) appears on the date(s) it covers as a "Time Off" entry, styled consistently with assignment entries. Tapping it opens the Time Off detail screen (see 8.13).
- A segmented control under the title switches between two lists: **Upcoming** (default; the week ahead) and **Past 5 days** (the previous five days, newest first). Only one list shows at a time. (Past 5 days ships with photo upload in Phase 2; see Section 12.)
- The Past 5 days list uses the same line items. A past assignment whose photos are not confirmed uploaded shows "Upload photos" (a separate chip appears if the timesheet is also not submitted), or "Upload failed" (red dot) if its last upload failed; one with photos uploaded but the timesheet not submitted shows "Submit timesheet"; one with both done shows "Complete". Tapping a line item opens Assignment Details, where the photographer can upload or re-upload photos.
- **Scroll behavior:** the title starts as a large "Schedule" title. As the list scrolls, the large title collapses into the standard inline title in the navigation bar and the segmented control stays pinned directly beneath the bar, so the photographer can switch between Upcoming and Past 5 days from anywhere in the list (the Past 5 days dot stays visible). The control sits on the page background with the system scroll-edge effect behind the bar. Engineering builds this with the standard collapsing large-title navigation bar; it is not a custom layout. The design shows the collapsed state as a separate Scrolled screen because a prototype cannot animate scrolling.
- Tapping a line item pushes the Assignment Details screen (see 8.3).
- An assignment whose journey is in progress (from Start Travel until the timesheet is submitted) shows a small "In progress" chip on its line item, so the photographer can find it quickly. The chip uses the **Accent** colour from the library (decision 122). There is no persistent "On assignment" bar.
- An assignment whose journey is complete but whose photos are not yet uploaded shows a small "Upload photos" reminder on its line item (see 8.8).
- **Acceptance criteria:**
  - [ ] Assignments are grouped and sorted by date, then start time.
  - [ ] A day with zero assigned assignments shows an empty state.
  - [ ] The segmented control defaults to Upcoming and shows only one list at a time.
  - [ ] When the list scrolls, the large title collapses to an inline "Schedule" title and the segmented control remains pinned directly under the navigation bar, in Light and Dark.
  - [ ] A dot appears on the "Past 5 days" segment only when one or more past assignments are incomplete: photos need to be uploaded or re-uploaded, or the timesheet has not been submitted. The dot disappears when none are incomplete.
  - [ ] Past 5 days shows the five days before today, newest first, including days with no assignments (empty state).
  - [ ] A past assignment can be opened and photos uploaded or re-uploaded for 5 days after the assignment date.
  - [ ] The "In progress" indicator appears on the line item from Start Travel until the timesheet is submitted, then clears.
  - [ ] List updates when an assignment is added, completed, reassigned, or cancelled without requiring app restart.
  - [ ] Show a notification in the app when the list is updated. Also show the notification outside of the app using standard iOS notifications.
  - [ ] A date with approved time off shows a "Time Off" entry without requiring app restart once the approval is recorded, and the entry disappears once the photographer cancels the request.

### 8.3 Assignment Details Screen — P0

- Tapping a line item on the Schedule pushes a full Assignment Details screen onto the Schedule tab's navigation stack (it is not a sheet). Smaller tasks launched from it (timesheet, report an issue, QR code, notes, offer assignment) are sheets.
- **Date format:** dates on detail screens use a short month with the weekday spelled out, for example "Wednesday, Oct 14" (with the year where needed, "Monday, Oct 5, 2026"). Calendar headings keep the full month and year ("October 2026").
- **Toolbar:** a back arrow with no label (returns to the Schedule list); a two-line title (client name, then abbreviated date and times, for example "Mon, Oct 5 · 7:30 – 11:00 AM"); and, at the trailing edge, a pair of chevron buttons for moving between entries, following the iOS Mail pattern: an up chevron (`chevron.up`) opens the previous entry (earlier in time) and a down chevron (`chevron.down`) opens the next one (later in time).
  - **Sequence:** the chevrons move through one continuous timeline made of the Past 5 days list followed by the Upcoming list, in the same order as the Schedule screen. A photographer can therefore tap back through the previous 5 days, for example when asked to re-upload images.
  - **Time Off entries are stops in the sequence.** They are not skipped, because they come from approved requests and appear on the Schedule screen.
  - **Days with no assignments are skipped,** because they are empty states and not active entries on the Schedule screen.
  - At the oldest entry in the Past 5 days window the up chevron is dimmed and disabled; at the last upcoming entry the down chevron is dimmed and disabled. Neither is hidden, so the toolbar does not shift between screens.
  - Moving to another entry replaces the Details content in place. Back still returns to the Schedule list; it does not step back through the entries visited.
  - There is no horizontal swipe between entries, because it would conflict with the system edge-swipe back gesture.
  - Each chevron is at least 44 × 44 pt and has a VoiceOver label ("Previous assignment", "Next assignment").
  - The tab bar stays visible on Details.
- **Fixed top section (no labels, stays pinned while content scrolls):** assignment type (Sports or School), status, and the contextual actions for the current journey step (at most one green primary button), followed by a segmented control: **Details | Notes | Schedule**. Details is the default segment. The type row shows the type glyph (hidden with Show assignment icons off) and the type name before the status chip. The header has no reserved height: the segmented control sits 12 pt below the last visible item, so it and the content move up when actions are removed (decisions 89 and 90). **Secondary actions:** when there is a primary button they sit in a More (…) menu beside it (44 × 44 pt, labelled "More actions"); when there is none they are bordered buttons. The order is Can't attend, Report issue, Timesheet. Offer assignment is not drawn yet (decision 110).
- **Details segment:**
  - At the top: a small, tappable, real QR code (Sports assignments only; shown in every status; tapping opens a larger sheet).
  - Client name (first row, labeled Client).
  - Date and times.
  - Location, with an icon showing it is tappable. The first tap opens an action sheet titled Open in Maps with Apple Maps, Google Maps and Cancel (decision 124). The app remembers the choice (decision 125): the chosen app opens with the address, and later taps open it directly. If the chosen app is not installed, its App Store page opens so the photographer can download it.
  - Meeting location (for example, Main Entrance).
  - **People, in two cards with no headings (decision 104):** the first holds the lead photographer and the other photographers, the second the client contact and the account manager (16 pt between the cards). Each row has the name as the title, "Role · phone number" as the subtitle in the secondary text colour, and a trailing phone symbol. The whole row is one `tel:` link that opens the Phone app, at least 56 pt tall, with the VoiceOver label "Call <name>, <role>, <number>". The numbers are not styled as links; the symbol, not colour, marks the row as a call.
- **Notes segment:** free-form text and images added by schedulers and lead photographers for information unique to the assignment (for example, a detailed property map showing where the meeting location sits). Images need alt text. Only lead photographers can add notes; other photographers see notes read-only.
- **Schedule segment:** the shoot schedule as a list broken down by time, team name, and number of athletes (Sports) or students (School).
- The screen also shows the timestamps the photographer has already logged.
- Actions are contextual to the step the photographer is at in the assignment journey. An action is not shown before it applies and is removed once it no longer applies. There is at most one primary (VIP Green) button per screen.
- Draft never appears.
- Design shows the full-milestone experience so the app feels cohesive. Each element is annotated with its phase (see Section 12) so engineering can separate v1 from later work.

**Actions by journey step**

| Step | Primary button | Secondary actions |
|---|---|---|
| Scheduled, before the assignment day | None | Can't attend; Report issue; Offer assignment (if permitted, P2); Add note (lead) |
| Scheduled, from midnight on the assignment day | Start Travel (opens the Start travel sheet), with a leave-by note | Can't attend; Report issue; Add note (lead) |
| Traveling to the assignment | Confirm Arrival (opens the Travel log sheet) | Can't attend; Report issue; Add note (lead) (no Timesheet until arrival) |
| Arrived (after Confirm Arrival is saved) | Start Assignment | Can't attend; Report issue; Timesheet; Add note (lead) |
| Assignment in progress | End Assignment | Report issue; Timesheet; Add note (lead) |
| Assignment ended, photos not uploaded | Upload Photos (with reminder) | Skip upload for now; Timesheet; Add note (lead) |
| Upload skipped, photos still to upload | Start Travel (to the next assignment or home) | Upload Photos; Timesheet; Add note (lead) |
| Traveling after the assignment | Confirm Arrival | Upload Photos; Timesheet; Add note (lead) |
| Uploading | None (Upload Photos shows progress and is disabled) | Start Travel (to the next assignment or home); Timesheet; Add note (lead) |
| Traveling while uploading | Confirm Arrival (the upload continues) | Timesheet; Add note (lead) |
| Upload failed (interrupted or error) | Upload again (with a failure notice) | Timesheet; Add note (lead) |
| Photos uploaded, timesheet not submitted | Submit Timesheet (opens the Timesheet sheet) | Add note (lead) |
| Processing (timesheet submitted, photos not uploaded) | Upload Photos (with reminder) | Timesheet (view); Add note (lead) |
| Uploaded | None (earnings shown as pending) | Add note (lead) |
| Completed | None (final earnings) | None |
| Cancelled | None (read-only) | None |

- **Report issue** is shown to every photographer (lead or field) at every step from Scheduled through Assignment in progress and is removed after End Assignment. It opens an action sheet with Call scheduler, Call account coordinator and Equipment issue (see 8.9).
- **v2 placeholder:** the leave-by note shown with Start Travel advises when the photographer should leave to arrive on time given traffic conditions. Design includes it as a placeholder labeled v2; v1 does not ship it because it needs a traffic/mapping API (see Open Questions and Section 13).
- Start Travel replaces Offer assignment at midnight on the assignment day: offering an assignment is only available before that day. Offer assignment has no screen yet; it is a Phase 2 candidate (8.12, decision 110), so the "Offer assignment" entry in the table above is a placeholder and no build item refers to it.
- Can't attend is available only until Start Assignment has been logged.
- **Acceptance criteria:**
  - [ ] Detail screen always reflects the authoritative current status from the backend.
  - [ ] Available actions are determined by journey step + photographer role + assignment type (e.g., Offer assignment only if permitted; Add note only for leads; QR code only for Sports).
  - [ ] No action is shown before it applies (e.g., Submit Timesheet is not the primary action until photos are uploaded or the photographer chooses Timesheet from the secondary actions; the Timesheet action is not shown before Confirm Arrival is saved).
  - [ ] Start Travel is not available before midnight on the assignment day.
  - [ ] Dates on detail screens use the short month format ("Wednesday, Oct 14").
  - [ ] The toolbar shows Back, the title, and up and down chevrons; the down chevron opens the next entry in Schedule order and the up chevron opens the previous one.
  - [ ] The chevrons continue from the Upcoming list back into the Past 5 days list, so a photographer can reach any assignment from the previous 5 days.
  - [ ] Approved Time Off entries are included in the previous / next sequence; days with no assignments are skipped.
  - [ ] On the oldest entry in the Past 5 days window the up chevron is dimmed and disabled; on the last upcoming entry the down chevron is dimmed and disabled; neither is hidden.
  - [ ] Moving between entries with the chevrons does not change what Back does: Back returns to the Schedule list.
  - [ ] Both chevrons are at least 44 × 44 pt and announce "Previous assignment" and "Next assignment" to VoiceOver.

### 8.4 Assignment Time & Travel Tracking — P0

- Photographers log, in sequence, per assignment: Start Travel (to assignment), Confirm Arrival, Start Assignment, End Assignment, and then Start Travel and Confirm Arrival again for the trip after the assignment (to their next assignment or home). Each Start Travel and each Confirm Arrival opens a sheet that confirms or records the trip (see below), so the logging is a deliberate two-step action, not a single tap.
- **Start travel sheet (before every trip):** tapping Start Travel opens a sheet (Cancel at the top left, title "Start travel") with three rows, all read-only except the start address:
  - **Start address** (editable, pen icon). It defaults to the photographer's home address. If the photographer is already at an assignment (they are leaving one), it defaults to that assignment's address. Tapping it opens a Start address sheet to type a new address (with suggestions for Home and the last assignment location and a Use this address button); saving recalculates the figures below.
  - **Assignment address** (the destination: the assignment being travelled to, or for the trip after an assignment, the next assignment that day or home when there is none).
  - **Approximate miles** (an estimate from a distance-only API; read-only). There is no drive-time estimate, because there is no mapping API for time. **Manual fallback:** if the distance cannot be calculated, the row becomes an editable Miles field ("Enter miles") so the photographer is never blocked.
  - A green **Start Travel** button (the single primary on the sheet) logs the Start Travel timestamp.
- **After Arrived (decision 105):** saving the Travel log logs Arrived and Start Assignment becomes the primary; there is no "Start now or Wait" dialog. A banner says "Arrived at <time>" with "Tap Start Assignment when you're ready." If the assignment is still not started at its scheduled start, a local notification asks "Ready to start?". Tapping Start Assignment more than 10 minutes before the scheduled start asks "Start the assignment now?" with Not yet and Start now (the 10-minute threshold is a placeholder).
- **Travel log sheet (after every trip):** tapping Confirm Arrival opens a sheet titled "Travel log" (no Cancel; the log must be saved) with the **travel time** from Start Travel to Arrived **rounded up to the next 15-minute interval** (the actual times are shown in the detail line) and the **miles** between the two addresses. A note says the information is added to the photographer's timesheet for this assignment automatically. A green **Save log information** button (the single primary) saves it and logs Arrived. **Travel time and miles share one Edit button** (sheet header) in case a tap was late or the distance is wrong. **Editing requires a reason:** Edit opens an Edit travel log sheet with open Travel time and Distance fields pre-filled with the current values and a required Reason; Save changes is disabled until a reason is entered. A second state of the sheet shows the new values and the reason; Save changes returns to the read-only log, which shows the edited time and miles with the recorded values and the reason. The system keeps the system-provided and the photographer-provided values and the reason, and the scheduler can see both (and the reason) when reviewing the timesheet.
- **Start Travel while uploading:** while photos upload, the primary stays disabled with progress and a secondary **Start Travel** button lets the photographer leave without waiting. The upload continues in the background (the upload status bar stays visible). Start Travel then follows the same Start travel sheet, Confirm Arrival and Travel log sequence, and the log is added to the timesheet of the assignment just finished.
- **Skip upload for now:** after End Assignment the primary is Upload Photos and a secondary **Skip upload for now** appears. Photographers may skip the upload when there is not enough time between assignments, and upload later from Past 5 days (up to 5 days after the assignment). Skipping makes Start Travel the primary so the photographer can go to the next assignment or home; the upload reminder stays. The travel log for that trip is added to the timesheet of the assignment just finished.
- Each event is timestamped when logged.
- These events transition the assignment into/through the Active status and, once travel time and distance are submitted, into Processing or Uploaded (see Section 6).
- These events fall into two distinct, separately-tracked categories because they carry different pay rates:
  - **Photography assignment time** — from Start Assignment to End Assignment. Duration is derived automatically from the Start Assignment / End Assignment timestamps.
  - **Travel time** — from Start Travel to Arrived for each trip (to the assignment and after it), rounded up to the next 15 minutes. The Travel log sheet records it automatically.
- **Travel distance and travel time (updated October 11):** the Start travel sheet shows an approximate distance (no drive-time estimate), and the Travel log sheet records the travel time from the Start Travel and Confirm Arrival taps (rounded up to the next 15 minutes) and the miles between the two addresses for each trip. Both are editable with a reason. These feed the Timesheet automatically. This replaces the earlier v1 plan of manual entry; the distance estimate needs a distance source (Section 11), and there is still no mapping API for time. GPS tracking while travelling is still deferred (Section 13).
- System calculates and stores assignment time and travel time as two separate totals (never combined into a single "hours worked" figure), plus total distance traveled (the distance-API estimate, or the photographer's edited value, with the system value kept alongside it).
- The assignment details screen and any in-progress/summary view must always label and display assignment time and travel time as distinct line items, not a single blended duration.
- **Acceptance criteria:**
  - [ ] Each of the four events can only be logged once and in the correct order (no logging "End Assignment" before "Start Assignment").
  - [ ] A photographer can see the timestamps they've already logged for an assignment.
  - [ ] Start Travel opens the Start travel sheet; only the start address is editable; it defaults to home, or to the current assignment's address when the photographer is already at an assignment.
  - [ ] The Start travel sheet shows the assignment address and approximate miles as read-only, and Start Travel logs the timestamp only when tapped on the sheet.
  - [ ] Confirm Arrival opens the Travel log sheet with travel time rounded up to the next 15-minute interval and the miles between addresses, both editable, a note that they are added to the timesheet automatically, and Save log information.
  - [ ] If the distance cannot be calculated, the Start travel sheet shows an editable Miles row and Start Travel still works.
  - [ ] The Travel log has a single Edit button for both travel time and distance. It opens one sheet with pre-filled open fields for time and distance and a required reason typed into a free-form text field; Save changes is disabled until the field has text, and saving returns to the read-only Travel log with the new values. This applies to every trip: to the assignment, after an assignment and while photos upload.
  - [ ] When a photographer edited a time or distance, the timesheet is flagged for payroll review. The photographer sees "Flagged for payroll review" on the Timesheet sheet; payroll sees the flag, the system values, the photographer's values and the reasons, and decides what to do.
  - [ ] Start Travel and Submit Timesheet are separate actions: after photos upload, Submit Timesheet is the one primary and Start Travel is a secondary button.
  - [ ] The system stores the system-provided and the photographer-provided travel time (and distance) and the reason, and the scheduler can see both values and the reason on review.
  - [ ] While an upload runs, a secondary Start Travel button is shown with the primary disabled; the upload continues during travel and the Travel log is saved to the assignment just finished.
  - [ ] Skip upload for now appears after End Assignment and makes Start Travel the primary; the photographer can still upload within 5 days.
  - [ ] The Timesheet sheet shows logged times and travel logs pre-populated before submitting.
  - [ ] A photographer can submit the timesheet whether or not photos are uploaded. Photo upload never blocks timesheet submission.
  - [ ] A photographer can come back to a past assignment (within 5 days) to submit the timesheet and to upload or re-upload photos, in either order.
  - [ ] Assignment time is computed server-side from timestamps; travel time and distance are stored server-side from the Travel log (system value, any edited value and the reason) — both as separate values, not just displayed client-side.
  - [ ] The UI never merges assignment time and travel time into one number anywhere a photographer can see duration or pay.

### 8.5 Timesheet (Time, Distance, Tolls & Parking Receipts) — P0

- "Timesheet" is a secondary action on Assignment Details from Confirm Arrival onward (not while traveling to the assignment), including after End Assignment. **Before End Assignment** the sheet shows what is recorded so far (travel to the assignment, travel distance, tolls); the photographer can add tolls and correct travel with a note, and save, but cannot submit. **After End Assignment** the full timesheet (Photography time, Travel after assignment) can be edited, saved and submitted (decision 119). It replaces the earlier "Tolls and receipts" action. After End Assignment the primary action is **Upload Photos**; once photos are uploaded the primary becomes **Submit Timesheet**, which opens the same sheet (the Timesheet secondary action is hidden at that step so the screen does not show two buttons for one task).
- Selecting Timesheet opens a sheet (Cancel at the top left, title "Timesheet"). It shows, already populated from what the app captured:
  - Travel to the assignment (logged start – end, duration rounded up to the next 15 minutes, from the Travel log; editable).
  - Assignment time (start – end, duration).
  - Travel after the assignment (from the Travel log for the trip after the assignment; editable). It must have a value before Submit works: the photographer enters it, or enters 0 if they went straight home. Entering it for the first time is not an edit and needs no note. Total travel time (travel to plus travel after) is shown and submitted with the timesheet (decision 114).
  - Total travel distance (editable).
  - Tolls entered so far, with an inline Toll amount field and an Add button. Tolls are an amount only; they need no receipt.
  - Receipts entered so far, with an "Add receipt" control: the type (**Parking** or **Equipment**, for equipment the photographer bought for the assignment and is reimbursed for), the amount, and a **required photo** of the receipt, taken or chosen with the iOS system photo picker. Each photo is up to 2 MB, and a timesheet can have at most 3 receipts, stated by a persistent "Max 3 receipts allowed" note under the Add receipt control (the control is removed after the third). Parking receipts go to payroll. Equipment receipts go to the equipment coordinator, who is notified and can see the receipt.
  - A note that photos upload separately and do not block submission.
  - The Timesheet sheet has a single Edit button in its header (no pen icons on the rows). Edit pushes an Edit timesheet screen inside the sheet (a plain Back chevron in the sheet header, not Cancel; Back leaves without saving) with open, pre-filled fields in this order: Photography time (hours), Travel to assignment (hours), Travel after assignment (hours), Travel distance (miles), Tolls ($, one total), and a required reason. Only fields that already have a value appear (before Start Assignment there is no Photography time, and before End Assignment no Travel after assignment). The same form is used on the Timesheets tab (8.6); labels and units are the same everywhere, using "Travel", not "Driving" (decision 114). The form is treated as a long form: Save changes stays enabled, and tapping it with a problem shows an inline error under each field that needs fixing and moves focus to the first ("Enter a number, 0 or more.", "Enter a reason for the change."; an unchanged form shows "Change at least one value to save."). Saving returns to the read-only sheet with the edited rows marked "edited", the system values, the reason and the payroll flag. **Photography time is editable only before the timesheet is submitted**: it is pre-filled with the system value from the Start Assignment and End Assignment taps, and a changed value needs a note. After submission it is not editable. Payroll sees the system value, the photographer's value and the note (decision 114). "Add toll or receipt" shows a plus icon.
  - A **Submit Timesheet** button (the single green primary on the sheet).
- Times are displayed as separate line items (assignment time and travel time are never combined).
- The photographer can add tolls and receipts before submitting, and can open the sheet from Confirm Arrival onward to add a toll as it happens. Submit is not available before End Assignment.
- Submitting the timesheet does not depend on photo upload. The status moves per Section 6.
- **Acceptance criteria:**
  - [ ] The Timesheet action is available from Confirm Arrival onward (not while traveling to the assignment) and opens a sheet showing what is captured so far. Before End Assignment the sheet can be edited and saved but has no Submit; after End Assignment Photography time and Travel after assignment appear and the sheet can be edited, saved and submitted.
  - [ ] Toll entries (amount only) and receipts (type Parking or Equipment, amount, photo) are attributed to the specific assignment and persist with it. A receipt cannot be added without a type, an amount and a photo.
  - [ ] Entered tolls and attached receipts are included in what feeds the timesheet for reimbursement.
  - [ ] Submit Timesheet is enabled whether or not photos have been uploaded.
  - [ ] After End Assignment the primary is Upload Photos; once photos are uploaded it becomes Submit Timesheet. Timesheet remains available as a secondary action throughout.
  - [ ] Assignment time and travel time are shown as separate line items in the sheet.
  - [ ] Editable values are changed through one Edit button; there are no pen icons on the rows. Photography time is editable before submission only, with a required note; the logged Start and End timestamps themselves cannot be edited. Once the timesheet is submitted the sheet is locked.
  - [ ] Submit is blocked until Travel after assignment has a value (0 is allowed); tapping Submit without one shows "Enter a number, 0 or more. Enter 0 if you went straight home." and focuses the field.

### 8.6 Earnings Calculation & Timesheet — P0

- Assignment time and travel time are each paid at their own configured rate (rates may vary by photographer and/or organization — see Open Questions); the backend applies the correct rate to each category independently rather than a single blended rate.
- Using assignment time, travel time, distance/mileage, tolls, and any other configured pay rules, the app (or its backend) calculates what the photographer earned for a completed assignment, itemized by category.
- Calculated assignments feed a timesheet, which becomes visible to the photographer once a scheduler has reviewed and approved it and it has been sent to payroll.
- Photographers can view historical approved timesheets in-app.
- **Timesheets tab (main screen):** a list of the photographer's timesheet entries (assignments and other paid work such as meetings or vacation) from the last two years, based on the existing VIP Staff web Timesheet page. A segmented control separates **Open** (New and Pending), **Approved** and **Paid**. Entries are grouped by date. Each row shows the client or description, the department and location, hours and miles entered, and a status chip. A "Current pay rates" button sits under the segmented control, and a short rule note explains what can be changed.
  - **New** — no hours entered yet; can be edited (pen icon).
  - **Pending** — hours entered; can still be updated (pen icon).
  - **Approved** — in the process of being paid; cannot be updated (lock icon, view only).
  - **Paid** — shows the paid-on date; cannot be updated (lock icon, view only).
  - **Disabled** — does not allow hours to be entered.
  - **Paid period selector:** on the Paid segment, a selector under the segmented control shows the chosen period. It defaults to the **Current pay period** and shows that period's dates (for example "Oct 19 – Oct 25"). Tapping it opens a "Time period" menu anchored directly below the selector (a native pull-down menu, not a bottom sheet; tapping outside dismisses it) with six choices in three groups: **Current pay period** and **Previous pay period** (each with its dates underneath), **Last month**, **Year to date**, **Last year** and **Select a date range**. The checked choice is the active one. Pay periods are assumed to be weekly (confirm the real length). "Last 7 days" and "Last 30 days" were removed because a rolling window does not match payment statements. Last month, Year to date and Last year filter by work date, so a pay period that straddles a boundary can appear in both. Year to date and Last year show a summary row with totals (paid entries, photography time, driving time, driving miles, tolls and total paid, paid entries only). **Select a date range** opens a "Date range" sheet (Cancel at the top left): Start date and End date rows, a month calendar with previous and next month arrows, and a green **Show timesheets** button (the single primary on the sheet). The first tap sets the start date, the second sets the end date, and the days between are shaded. Future dates are dimmed and cannot be selected, and the range is limited to the last two years of data shown on the Timesheets tab. Choosing a period applies immediately and closes the sheet; the selector then shows the chosen period. The selector is shown on Paid only.
  - **Scroll behavior (same as Schedule):** the title starts as a large "Timesheets" title. As the list scrolls, it collapses into the standard inline title in the navigation bar and the Open / Approved / Paid segmented control stays pinned directly beneath the bar, on the page background with the system scroll-edge effect behind it. Only the segmented control pins; the rule note, the Current pay rates button and the Paid period selector scroll away with the list. Engineering builds this with the standard collapsing large-title navigation bar. The design shows the collapsed state as a separate Scrolled screen (on the Paid segment, which has enough entries to scroll) because a prototype cannot animate scrolling.
  - **Timesheets can only be adjusted before they are paid.** Tapping an editable row opens the Timesheet sheet (8.5); tapping an Approved or Paid row opens it read-only.
- **Acceptance criteria:**
  - [ ] An assignment's earnings are not shown to the photographer as final until scheduler approval (pending vs. approved states should be visually distinct — see Open Questions on whether photographers see a pre-approval estimate).
  - [ ] Timesheet view lists assignments with their component breakdown, itemized by pay category: assignment pay, travel pay, mileage reimbursement, and tolls — each shown separately, never combined into one lump sum.
  - [ ] The Timesheets tab lists entries from the last two years grouped by date, with status chips New, Pending, Approved, Paid or Disabled, and hours and miles per entry.
  - [ ] When the Timesheets list scrolls, the large title collapses to an inline "Timesheets" title and the Open / Approved / Paid control remains pinned directly under the navigation bar, in Light and Dark.
  - [ ] Select a date range opens a calendar sheet with start and end date rows; the photographer picks a start and end date (not in the future), then taps Show timesheets to apply the range, and the selector then shows the range.
  - [ ] On the Paid segment, a selector defaults to the Current pay period; tapping it opens a menu with Current pay period, Previous pay period, Last month, Year to date, Last year and Select a date range, and the list updates to the chosen period.
  - [ ] Year to date and Last year each show a summary row that opens a totals screen for that period (paid entries only).
  - [ ] New and Pending entries show their values read-only with one Edit button in the navigation bar; Edit pushes an Edit timesheet screen (a back button in the navigation bar, no Cancel) with Travel to assignment, Travel after assignment, Travel distance, Tolls and a required reason, and no Photography time (it cannot be changed after submission, decision 114). The tab bar is hidden on this screen so Save changes stays pinned at the bottom. Saving sends the entry for approval again (it stays Pending) and shows "Changes saved. Sent for approval again.". Entry screens label rows Entry, Photography time, Travel to assignment, Travel after assignment, Travel distance, Tolls (not "Driving"); the payment statement PDF keeps payroll's own terms (Driving time, Mileage). Approved and Paid entries show a lock icon, have no Edit button and open read-only. No entry can be changed after it is paid.
  - [ ] Changing the assignment-time rate or the travel-time rate independently (e.g., a rate update from finance) does not require re-deriving the other category.

### 8.7 QR Code for Tablet Handoff (Sports assignments) — P1 (Phase 2)

- Applies to Sports assignments only in this section. The QR code never appears on other assignment types here (the Photo Data Capture addendum extends QR to School portraits as a P2 stream).
- The Assignment Details screen displays the assignment's actual QR code inline as a card at the top of the Details tab (there is no separate QR code button in the header), in every status, for as long as the assignment is a Sports assignment. It is not hidden behind a button.
- Tapping the inline QR code opens a sheet with a larger version. The sheet has a grabber, a "QR code" title, a Done button, a large QR code on a white tile (always white with a black code, in light and dark mode, so tablet cameras can scan it), the client name and a line reading "Contains 188 total records" (the number is the count of records for that sports organization or school and is dynamic), and a hint to hold the phone steady and raise screen brightness if it won't scan.
- **No QR code for this client (manual team log):** some clients do not have a QR code. For those Sports assignments the QR card is replaced by a "Log teams manually" card ("This client has no QR code. Tap to enter image numbers for each team."). Tapping opens a **Team log** sheet (Done at the top): a list of the teams logged so far, each with its range of image numbers from the camera (for example, Varsity Football, Images 0001 – 0042), followed by an "Add the next team" form with Choose team (from the shoot schedule), First image number and Last image number, and a green **Save team** button (the single primary on the sheet). The next first image number is suggested from the last logged range. A single **Edit** button in the sheet header opens an Edit team log sheet to change teams and ranges together. A "Where do I find image numbers?" action under the instructions opens an **Image numbers** help sheet: an illustration of the camera's review screen with the image number highlighted, and three steps (find the first photo, find the last photo, enter the range). The team log is saved with the assignment.
- **QR code unavailable state:** if the code can't be loaded (for example, no connection or the code hasn't been generated yet), the card shows a warning icon in place of the code, the title "QR code unavailable", and "We couldn't load it. Try again, or log each team manually." Two buttons sit under the text: **Try again** (reloads the code) and **Log manually** (opens the Team log sheet described above, so the photographer is never blocked when the code can't load). The larger sheet does not open until the code has loaded.
- Scanning the code loads the assignment's data — including the names of the athletes to be photographed — into a separate, existing tablet application (out of scope here beyond code generation/display).
- **Acceptance criteria:**
  - [ ] QR code is scoped to a single assignment and does not expose more data than the tablet app is meant to receive.
  - [ ] QR code is shown on Sports assignments only (until the School stream in the Photo Data Capture addendum ships).
  - [ ] Tapping the inline QR code opens a sheet with a larger version of the same code, on a white tile in both light and dark mode.
  - [ ] A Sports assignment whose client has no QR code shows the "Log teams manually" card instead of the QR code; the Team log sheet lets the photographer add and view teams with first and last image numbers, and a single Edit button in its header opens one Edit team log sheet to change a team's name and its image range together, with one Save changes.
  - [ ] The Team log sheet has a "Where do I find image numbers?" action that opens a help sheet showing where the image number appears on the camera.
  - [ ] A team's last image number cannot be lower than its first, and ranges for one assignment cannot overlap.
  - [ ] If the code can't be loaded, the card reads "QR code unavailable" with a warning icon and two options: Try again, which reloads the code, and Log manually, which opens the Team log sheet. The enlarge sheet is not available until the code loads.
  - [ ] The QR code is shown in every status (Scheduled through Cancelled) as an inline card on the Details tab, not as a separate action.

### 8.8 Photo Upload via SDK Chip Adapter — P0 (ships in Phase 2, once the SDK is chosen)

- App integrates with an SDK for a hardware memory-card adapter that connects to the phone, allowing the photographer to upload assignment photos directly from the card used during the shoot.
- Photo upload is independent of the timesheet. A photographer can submit the timesheet before, during, or after uploading photos. Upload never blocks timesheet submission.
- Upload Photos stays available on an assignment for 5 days after the assignment date (reached from the Past 5 days list on Schedule, or by stepping back with the chevrons on Assignment Details), so photos can be uploaded or re-uploaded the next day if there was an issue.
- The Upload Photos action becomes available as soon as the photographer logs End Assignment. Upload Photos is the primary action immediately after End Assignment.
- Until photos are confirmed uploaded, the app reminds the photographer to upload them: a reminder on the Assignment Details screen, a small reminder on the assignment's Schedule line item once the journey is complete, and a push notification (see 8.11). The push fires only if the photographer has not started an upload on their own after End Assignment is logged.
- A successful upload moves the assignment toward Uploaded (see Section 6).
- While an upload runs, the upload status bar reads "Uploading photos" (see 8.14).
- **Upload failed state:** if an upload is interrupted or errors (for example, connectivity loss or the adapter disconnects), Assignment Details shows a failure notice ("Upload didn't finish. Check your connection and try again. Your timesheet isn't affected.") and the primary action becomes **Upload again**. The upload status bar reads "Upload failed · tap to try again" and opens the assignment. Upload again resumes without duplicating files already uploaded. The Timesheet secondary action stays available, and the Schedule line item and the Past 5 days chip show "Upload failed" (red dot) until a retry succeeds, then "Upload photos" clears.
- **Acceptance criteria:**
  - [ ] Upload Photos is not shown before End Assignment has been logged.
  - [ ] Upload can be resumed with Upload again if interrupted (e.g., connectivity loss) without duplicating files.
  - [ ] A failed upload shows a failure notice and Upload again as the primary action; the timesheet can still be submitted.
  - [ ] A failed upload shows an "Upload failed" chip on the Schedule line item and in Past 5 days, replacing "Upload photos", and the chip clears when the upload is confirmed.
  - [ ] Status only advances to Uploaded once the upload is confirmed complete, not merely started.
  - [ ] Photographer sees upload progress and confirmation.
  - [ ] The reminder disappears once the upload is confirmed.
  - [ ] The push reminder is sent only if End Assignment is logged and no upload has been started; it is not sent if the photographer has already started uploading.

### 8.9 Issue Reporting & Can't Attend — P0

**Report issue**

- "Report issue" is a secondary action on Assignment Details, shown to every photographer (lead or field) at every step from Scheduled through Assignment in progress. It is removed after End Assignment.
- Tapping it opens a native iOS action sheet titled "Report an issue" with a short message ("Running late or a no-show: call your scheduler. A client issue: call the account coordinator. A gear problem: report it here."), three single-line options and Cancel. Options carry no sub-lines, in line with the iOS HIG; the guidance lives in the message and the numbers are shown by the Phone app when the call starts:
  - **Call scheduler** — (888) 555-0142 (placeholder). For delays and no-shows. If the lead photographer does not show up, any field photographer uses this option. The call is enough: there is no in-app no-show report and no field to name the missing person.
  - **Call account coordinator** — (888) 555-0178 (placeholder). For problems with the client.
  - **Equipment issue** — Opens the Equipment issue form (below).
- The two call options use link styling (blue), never the destructive red or the green primary. Tapping one opens the Phone app with the number already entered (`tel:`); the photographer places the call. Both numbers are placeholders until real numbers are supplied.
- Running late and no-show are handled by phone. There is no in-app "running late" report.

**Equipment issue form**

- A standard sheet (Cancel at the top left, title "Equipment issue"), opened by the Equipment issue option. Caption: "Describe the problem. Your equipment coordinator is notified as soon as you send it."
- **What equipment?** chips: Camera, Lens, Lighting, Other (one selected).
- **Description:** free-text field (placeholder "Describe what failed and what you need").
- **Photos (optional):** an "Add photos" row ("Optional · up to 4 photos, 20 MB total"). Tapping it opens the iOS system photo picker (camera or photo library); there is no custom picker. With photos attached the row reads "1 of 4 photos attached" with the total size (for example "2.1 MB of 20 MB"), and tapping it opens a review of the attached photos.
  - **Compression:** the app compresses the selected photos on the phone to fit the 20 MB total, so the photographer does not have to resize anything.
  - **Over the limit:** if more than 4 photos are selected, or the photos are still over 20 MB in total after compression, the photographer sees an error on the row (for example "These photos are over the 20 MB limit. Remove a photo to continue.") and Send report stays disabled until the selection fits. The error appears at selection time, not after the photographer taps Send report.
  - **Delete before sending:** the review lists each attached photo with a delete control, and the photographer can remove any or all of them (or add others, up to 4) before tapping Send report. Once the report is sent, photos cannot be changed.
- A green **Send report** button (the single primary on the sheet), disabled until an equipment type and a description are entered. Photos are never required.
- On send, the app creates the report (assignment, photographer, equipment type, description, photos, timestamp) and notifies the equipment coordinator. The sheet closes and a banner under the status bar says "Report sent" / "Your coordinator has been notified." It clears itself after a few seconds; there is no OK button (decision 127: a success message is not an alert).
- Equipment issues are not treated as emergencies: the lead photographer carries backup equipment, so there is no urgent or "blocking" option on the form and no scheduler alert or assignment flag. If the problem puts the assignment at risk, the photographer uses Call scheduler.
- The equipment coordinator follows up with the photographer directly, and is expected to respond the same day. The app shows no follow-up in v1 (see Section 11 for the channel).
- **No connection:** Send report still works. The report and its photos are saved on the phone and sent automatically when the connection returns, and the alert says it will send when the photographer is back online (there is no separate screen for this state in the designs; engineering decides how the queued state is shown). Call options need the phone network, not a data connection.
- Reporting an issue does not change the assignment's status; that remains a scheduler decision.

**Call logging**

- The system logs an entry each time a photographer taps a Call action: Can't attend, Report issue → Call scheduler, and Report issue → Call account coordinator. The entry records photographer, assignment, which action, journey step and timestamp.
- The log records the tap, not whether the call connected, because the call happens in the Phone app. It goes to the scheduler-facing system so schedulers and coordinators can see that the photographer tried to reach them. The app shows no extra confirmation.

- **Acceptance criteria:**
  - [ ] Report issue is shown to every photographer from Scheduled through Assignment in progress and not after End Assignment.
  - [ ] The Report issue sheet shows Call scheduler, Call account coordinator, Equipment issue and Cancel to every photographer (lead or field), at every step where it is shown.
  - [ ] Each Call option opens the Phone app with the number populated and writes a call-log entry (photographer, assignment, action, step, timestamp).
  - [ ] Send report is disabled until an equipment type and a description are entered; photos are optional (maximum 4 photos, 20 MB in total) and chosen with the iOS system photo picker.
  - [ ] Selected photos are compressed on the device to fit the 20 MB total.
  - [ ] If more than 4 photos are selected, or the total is still over 20 MB after compression, an error is shown on the Photos row and Send report is disabled until the selection fits.
  - [ ] The photographer can delete any attached photo (and add others, up to 4) before sending; photos cannot be changed after the report is sent.
  - [ ] Sending creates the report, notifies the equipment coordinator, shows the "Report sent" banner and does not change the assignment's status.
  - [ ] With no connection, the report and photos are queued on the device and sent automatically when the connection returns.
  - [ ] Cancel on Equipment issue with a description or photos entered shows "Discard changes?" (Discard Changes, Keep Editing); Cancel on an empty form closes it.
  - [ ] Add note has no Equipment issue or Location issue tags; equipment problems are reported only through Report issue.

**Can't attend (call the scheduler)**

- "Can't attend" is a secondary action on the Assignment Details screen. It is available only before the photographer has started the assignment (until Start Assignment is logged).
- Tapping it opens a native action sheet with a message telling the photographer to call the scheduler so the assignment can be reassigned, a single **Call scheduler** action, and Cancel (decision 127; the same wording as Report issue). The number is not shown in the sheet; the Phone app shows it when the call starts. Designs use a placeholder central-time scheduling line, (888) 555-0142, until the real number is supplied.
- Tapping Call scheduler opens the Phone app with the number already entered; the photographer places the call.
- The app does not create a report, send a push notification or change the assignment's status; it only logs that Call scheduler was tapped (see Call logging). The scheduler cancels or reassigns in the scheduler-facing system.
- **Acceptance criteria:**
  - [ ] Can't attend is shown on Scheduled and Active assignments only until Start Assignment is logged, and is not shown after.
  - [ ] The action sheet shows a call-the-scheduler message and a tappable scheduler phone number.
  - [ ] Tapping the number opens the Phone app with the number populated.
  - [ ] The app creates no in-app "cannot attend" report type and changes no status; the tap on the number is logged.

### 8.10 Lead Photographer Notes — P1

- Lead photographers can append a note to an assignment.
- Notes are visible to schedulers and account managers.
- The **Add note** button sits at the top of the Notes tab, directly under the segmented control and above the list, so it stays visible however many notes there are and a new note appears right below it (decision 116). It opens an Add note sheet (Cancel, title "Add note") with one multi-line field labelled "Description (required)", a caption ("Let schedulers and teammates know what to plan for at this location.") and a green **Save note** button that is disabled until the field has text (short-form rule, decision 117).
- Notes are free text. There are no issue tags (the earlier Equipment issue and Location issue tags were removed); equipment problems are reported through Report issue (see 8.9).
- Photos attached to notes so they can be reused for future assignments at the location are not yet specified (see Open Questions).
- **Acceptance criteria:**
  - [ ] Notes are timestamped and attributed to the lead photographer who wrote them.
  - [ ] Only users with the lead photographer role see the ability to add a note (regular field photographers do not).

### 8.11 Notifications — P1 (Phase 1)

- Push notifications for: new/changed assignments, approaching assignment start, a reminder to upload photos, sent only if the photographer has logged End Assignment and has not started an upload (see 8.8), confirmation once a timesheet is approved, and a decision on a time-off request (see 8.13).
- **Notifications settings (Account, A1d):** a pushed screen from Account with an **Allow notifications** switch and, under "What to notify me about", one switch per type: New or changed assignments, Assignment starting soon, Photo upload reminders, Timesheet approved, Time off decisions. If notifications are off in iPhone Settings, the screen shows a "Notifications are off for VIP" card with an Open Settings button, the switches are off and dimmed, and the footnote says to turn them on in iPhone Settings.
- **Acceptance criteria:**
  - [ ] Notifications are configurable by the photographer: one master switch and one switch per notification type.
  - [ ] When iOS notification permission is denied, the screen explains it and offers Open Settings; the type switches are disabled.

### 8.12 Offer Assignment — P2 (Phase 2 candidate)

- Photographers who have been granted permission (a scheduler-controlled setting) can indicate they would like to give up the assignment to another eligible photographer or trade assignments with one.
- Offer assignment is available only before the day of the assignment. It is removed at midnight on the assignment day, when Start Travel appears.
- Photographers without that permission do not see the Offer assignment action.
- **Acceptance criteria:**
  - [ ] Offer assignment is hidden entirely (not just disabled) for photographers without permission.
  - [ ] Offer assignment is not shown from midnight on the assignment day onward.
  - [ ] An assignment is removed from the photographer's list once it has been accepted by the receiving photographer and is reflected in the schedule for both photographers and the scheduler.
  - [ ] Scheduler is notified when a new photographer has taken the assignment.

### 8.13 Time-Off Requests — P1 (Phase 1)

- Time Off is its own tab in the app and ships in Phase 1 (decision 122; it was Phase 2 before).
- Photographers can request time off for specific dates directly from the app.
- **Time Off screen:** the title "Time Off" (tab selected), a green **Request Time Off** button (the single primary), then the photographer's record grouped under **Pending**, **Approved**, **Denied** and **Cancelled** headings. Each entry shows the date or date range, the hours (for example "16 hours"), when it was requested, approved, denied or cancelled, and a status chip (Pending, Approved, Denied, Cancelled). The Cancelled chip has a red dot and the row reads "Cancelled <date>".
- **Request Time Off sheet:** opened by the Request Time Off button (Cancel at the top left). It has Start date and End date rows, a read-only **Total time off** row (8 hours a day; a single date set to Before Noon or Afternoon is 4 hours), a **native iOS date picker** (graphical `DatePicker`, decision 122) for the Start date and End date rows; only dates from tomorrow through 14 days ahead can be chosen, and the picker's range is limited to them (the custom month calendar is dropped), a **time-of-day selector below the calendar** (segmented control: **All Day** default, **Before Noon**, **Afternoon**), shown when a single date is selected (when a date range is selected, every day is All Day and the selector is not used), a note ("You can request time off up to 14 days ahead. Your scheduler will approve or deny your request.") and a green **Submit Request** button (the single primary on the sheet). Submitting closes the sheet and adds the request to Pending.
- A request can only be submitted for a date within the next two weeks (14 days) of the current date; the app does not allow requesting time off further out than that window.
- A submitted request goes to the scheduler for review. The approve/deny decision itself is made in the scheduler-facing system (see Non-Goals, Section 4) — this app's role is to let the photographer submit the request, reflect its current status, and cancel or withdraw it, not to provide a review/decision UI.
- A request has four states: **Pending** (submitted, not yet decided), **Approved**, **Denied**, and **Cancelled** (withdrawn or cancelled by the photographer).
- Once a request is approved, the date(s) it covers show a "Time Off" entry on the photographer's weekly schedule (see 8.2), styled consistently with how assignment entries are shown. The entry is also a stop when stepping with the previous / next chevrons on Assignment Details (see 8.3).
- **Time Off detail screen:** tapping an approved Time Off entry opens a pushed detail screen. The toolbar matches Assignment Details (Back, a title of "Time Off" with a subtitle that includes the weekday, for example "Mon, Oct 12 – Tue, Oct 13" or "Wed, Oct 14", and the previous / next chevrons). The header row holds only the status chip (Approved here); the plain "Time Off" label that repeated the title was removed (decisions 87 and 88). A single-day approved request is the same detail screen reached from the Schedule or the chevrons, with the same cancel flow (decisions 106 and 113); there is no Details | Notes | Schedule control and no journey actions. A request card lists Date (a single day or a range), Time of day, Total time off, Requested and Approved, followed by a note ("Approved by your scheduler. You can cancel until the day before. Your scheduler will be notified.").
- **Cancelling approved time off (single day or multi-day):** a **Cancel Time Off** button (secondary styling with a red label; never the green primary) sits under the request card whenever the first day of the request is at least a day away. Tapping it opens an iOS action sheet: "Cancel this Time Off?" with the message "Your scheduler will be notified. You can cancel up to a day before.", a destructive **Cancel Time Off** action and **Keep Time Off**. Confirming cancels the whole request immediately, without scheduler approval, and notifies the scheduler. The screen then shows a Cancelled status chip and a Cancelled row, every Time Off entry for the request is removed from the Schedule, and the request moves to the Cancelled group on the Time Off screen. Within a day of the first day (or once it has passed) the button is not shown, and the photographer calls the scheduler to change it.
- **A request is cancelled whole, never in part.** There is no way to cancel one day, or one time band (Before Noon, Afternoon), of a multi-day request. To shorten approved time off, the photographer cancels the request and submits a new one for the dates still needed, if they are inside the 14-day request window. Time bands apply only when a single date is requested.
- **Withdrawing a pending request:** tapping a Pending entry opens a detail screen like the approved one (Pending chip; request card with Date, Time of day, Total time off and Requested). A secondary **Withdraw request** button (red label) opens an iOS action sheet: "Withdraw this request?", message "Your scheduler will no longer see it.", destructive **Withdraw request** and **Keep request**. A Pending request can be withdrawn at any time. It is withdrawn immediately with no approval, the screen shows a Cancelled chip and row, and it moves to Cancelled; the scheduler-facing system no longer shows it for review.
- A pending request is visible to the photographer with its status, but does not yet show as a "Time Off" entry on the schedule — only an approved request does.
- If a request is denied, the photographer receives a notification informing them of the decision (see 8.11) so they know they may still be scheduled on those dates.
- **Enforcement is a flag, not a hard block.** Once approved, the scheduler-facing system surfaces the time-off to the scheduler so they know not to assign that photographer on those dates — but it does not technically prevent the scheduler from doing so anyway (e.g., for an urgent coverage need). This app does not enforce it either, since assignment creation happens in the scheduler-facing system (see Non-Goals). A cancelled approval removes the flag.
- **Acceptance criteria:**
  - [ ] The Time Off screen lists requests under Pending, Approved, Denied and Cancelled with dates, hours and a status chip, and has a Request Time Off button.
  - [ ] The Request Time Off sheet's calendar only allows dates from tomorrow through 14 days ahead; the total hours update as the range or time-of-day selection changes (All Day = 8 hours a day, Before Noon / Afternoon = 4); Submit Request is enabled once a start and end date are chosen.
  - [ ] A photographer cannot submit a time-off request for a date more than two weeks from the current date.
  - [ ] A submitted request is visible to the photographer with a clear status: Pending, Approved, Denied or Cancelled.
  - [ ] A "Time Off" entry appears on the weekly schedule (8.2) only once the request has been approved; a Pending, Denied or Cancelled request never shows as a schedule entry.
  - [ ] A "Time Off" entry is visually distinguished from, but styled consistently with, a scheduled assignment entry.
  - [ ] Tapping an approved Time Off entry opens the Time Off detail screen, and the previous / next chevrons keep working from it.
  - [ ] Cancel Time Off is shown on single-day and multi-day Approved requests only when the first day is at least a day away, is styled as a secondary (red label) action, and opens a confirmation action sheet before anything changes.
  - [ ] Confirming the cancellation takes effect immediately without scheduler approval, notifies the scheduler, removes every Schedule entry for the request, and shows the request as Cancelled.
  - [ ] There is no way to cancel part of a request (a single day or time band) in the app.
  - [ ] A Pending request can be withdrawn at any time from its detail screen and moves to Cancelled without scheduler action.
  - [ ] A denied request triggers a push notification to the photographer.
  - [ ] Approving or denying a request happens in the scheduler-facing system, not this app (see Non-Goals).
  - [ ] An approved time-off date is surfaced to the scheduler as a visible flag/warning when they attempt to assign that photographer — it does not block the assignment from being created.

### 8.14 Upload Status Bar — P1 (ships in Phase 2 with photo upload)

- A persistent bar sits above the tab bar and is visible from every tab while a photo upload runs, so the photographer can see progress and return to the assignment.
- **"Uploading photos"** appears while a photo upload is running, with progress, and clears when the upload finishes. If the upload fails, the bar reads "Upload failed · tap to try again" and opens Assignment Details, where the primary action is Upload again.
- There is no "On assignment" bar. The journey state is shown on Assignment Details, not in a persistent bar.
- Tapping the bar opens that assignment's Details screen.
- **Acceptance criteria:**
  - [ ] The bar is shown only while an upload is running.
  - [ ] The label is "Uploading photos" with progress.
  - [ ] The bar is hidden on every tab when no upload is running.
  - [ ] Tapping the bar opens the correct assignment.

### 8.15 Account — P1 (Phase 1)

- **Profile photo:** the photographer's photo at the top of the screen with a secondary **Update photo** button (opens a sheet of sources).
- **Profile:** name, job title, phone number, email, address and password as rows in one card, each with a pen icon. Each row opens its own pushed screen (back button, the field name in the bar, one line of explanation, one prefilled field and a green Save button that is disabled while the field is empty), the same pattern as Change password. Changing a phone number or email does not take effect until it is confirmed: a phone number by a six-digit code sent by text message, an email by a link sent to the new address. The old value stays until then. Phone numbers are US only, formatted as typed as (312) 555-0123 (a leading country code 1 is dropped when 11 digits are pasted), and need exactly 10 digits: Save stays disabled until then, and a live message "Enter a 10-digit phone number." appears under the field (neutral while 1 to 9 digits, in the error colour with a red border above 10; none when empty) (decision 100). The Profile screens (Notifications, Appearance, Change password and each edit screen) put the title in the navigation bar only, with no large heading; the explanatory line leads the content; on Change password the Update password button scrolls with the page (decision 95). Every password field has a Show / Hide password eye button.
- **App settings:** one card with **Notifications** (opens the notification settings), **Appearance** (opens a pushed screen with **System default** (selected by default), **Light** and **Dark** as a checked list; the choice applies to the whole app immediately) **Maps** (opens a pushed screen with **Apple Maps** and **Google Maps** as a checked list; this is the app the photographer's address taps open, decision 126) and a **Show assignment icons** switch (on by default; turns off the school and sports type glyphs on Schedule entries and the Assignment Details header).
- **Sign out:** a separate row at the bottom of the screen with a red label. It signs the photographer out of the app.
- There is no green primary button on this screen.
- **Acceptance criteria:**
  - [ ] Appearance defaults to System default and follows the iPhone's Light or Dark setting until the photographer picks Light or Dark.
  - [ ] The Maps row shows the remembered app ("Not chosen yet" until the first choice) and changing it on the Maps screen applies to every address tap right away. If the chosen app is not installed, its App Store page opens.
  - [ ] The password is masked unless the photographer turns on Show password for that field.
  - [ ] Pen icons, the photo and the Update photo button have VoiceOver labels (for example "Edit phone number"). The Show / Hide password buttons are 44 × 44 pt and announce their state.

### 8.16 Offline notice — P1 (Phase 1; decision 122)

- When the app cannot reach the VIP servers, it tells the photographer: a notice below the header reads **"The app is offline"** with a second line **"Last synced on Dec 16, 2026 at 3:42 PM"** (the date and time of the last successful data sync, in the phone's time zone). The notice stays until the connection returns, then clears itself without a tap. It is information only: no button, no green.
- It appears on the four tab screens, Assignment Details and the sheets that show server data, so the photographer knows the schedule, timesheets and Time Off list on screen may be out of date.
- Before the first sync on a new install there is no date; the second line is omitted.
- What the photographer can still do while offline (queueing journey taps, notes, timesheet edits and time-off requests) is not decided; only Equipment issue reports queue (8.9). The notice therefore does not promise that changes will send later. See Section 11 and backend question 12.
- **Accessibility:** the notice is one element read as "The app is offline. Last synced on December 16, 2026 at 3:42 PM." It is announced once when it appears (and once when the connection returns: "Back online"); it is not an alert that interrupts. Text meets 4.5:1 in Light, Dark and Increase Contrast; the state is carried by the words and the icon, not by colour alone.
- **Acceptance criteria:**
  - [ ] Losing connection shows the notice within a few seconds; regaining it clears the notice.
  - [ ] The second line shows the last successful sync, not the current time.
  - [ ] The notice does not cover content or block taps, and scrolls under the header like other content.
  - [ ] VoiceOver announces the notice once on each change.

## 9. Key Data Captured Per Assignment

- Assignment type (including whether it is a Sports assignment, which determines whether the QR code is shown), organization, location (city + address), scheduled start/end, assigned photographer(s), status.
- Event timestamps: travel-to start, arrival, assignment start, assignment end.
- Travel edits: for each trip, the system-provided travel time and distance, the photographer-provided values (if edited) and the reason for each edit, all visible to the scheduler and to payroll. A timesheet with any edit carries a flag for payroll review.
- Derived/captured: total assignment time (derived from timestamps) and total travel time (from the Travel log sheets, rounded up to 15 minutes, editable with a reason) — tracked as two distinct pay categories, never blended — plus total distance (distance-API estimate from the Travel log sheets, editable with a reason).
- Expenses: toll amount(s); receipts for parking or equipment (type, amount, receipt image).
- Photos: upload status, file count/confirmation from SDK adapter.
- Notes: lead-photographer entries (author, timestamp, text).
- Issue reports: Equipment issues only (equipment type, description, up to 4 photos, timestamp, assignment, photographer). Call log: each tap on a Call action (Can't attend, Call scheduler, Call account coordinator) records photographer, assignment, action, journey step and timestamp. ("Can't attend", running late and no-show are not in-app report types — see 8.9.)
- Key data captured per time-off request: photographer, requested date(s), time of day (All Day, Before Noon or Afternoon; Before Noon and Afternoon only for a single date), submission timestamp; status (Pending, Approved, Denied, or Cancelled); decision timestamp (once decided); cancellation or withdrawal timestamp (once cancelled). The decision itself is made and recorded in the scheduler-facing system (see 8.13 and Non-Goals); this app reads and displays the resulting status and records the photographer's own cancellation.

## 10. Success Metrics

**Leading indicators (days–weeks post-launch):**

- % of eligible photographers who complete onboarding (invite → MFA → first login) within 7 days of invite.
- % of assignments where all four time-tracking events are logged (vs. incomplete/manual follow-up needed).
- Median time from a call-in (Can't attend or Call scheduler) to assignment reassignment, and from an Equipment issue report to the equipment coordinator's follow-up (target: same day).
- % of assignments reaching Uploaded via the SDK adapter without a support ticket.
- % of timesheets submitted with time and distance pre-populated from the travel logs, and with no manual edits.
- Median time from End Assignment to a submitted timesheet.

**Lagging indicators (weeks–months post-launch):**

- Reduction in timesheet disputes/corrections requiring manual payroll intervention.
- Reduction in payroll time spent correcting timesheets, and in pay corrections after approval (accuracy of pay).
- Reduction in missed/uncovered assignments due to late reassignment.
- Photographer satisfaction with the app (survey/NPS-style).

*(Specific numeric targets to be set once baseline data from current manual processes is available — see Open Questions. In v1, time and distance are pre-populated from the travel logs; tolls and receipts are still added by the photographer, and automated capture is a future milestone, see Section 13.)*

## 11. Open Questions

- **Assignment Details content:** where are note images stored and what size limits apply?
- ~~**Previous / next order:**~~ **Resolved:** the chevrons move through the Past 5 days list followed by the Upcoming list in Schedule order, include approved Time Off entries, and skip days with no assignments (see 8.3). The Time Off detail screen is designed (see 8.13).
- ~~**Distance capture method (Engineering):**~~ **Resolved (updated):** v1 uses a distance-only API estimate between the two addresses, with a manual fallback when it fails, and travel time from the Start Travel and Confirm Arrival taps rounded up to 15 minutes; both are editable with a reason (see 8.4). GPS tracking or a mapping API for travel time is deferred to a future milestone (see Section 13). Still open: the distance API provider and cost.
- ~~**Leave-by note:**~~ **Resolved for scope:** shown in designs as a v2 placeholder; not in v1. Engineering to decide the traffic API and the trip start point when it is scoped (see Section 13).
- ~~**Status model with early upload:**~~ **Resolved:** status stays Active until travel time and distance are submitted (see Section 6). Engineering to confirm the Processing/Uploaded transition after that point.
- ~~**Distance edit reason:**~~ **Resolved:** a distance edit requires a reason, the same as a time edit, and flags the timesheet for payroll review (see 8.4).
- **Start Travel / Confirm Arrival sheets (Engineering/Product):** confirm how the app knows the photographer is at an assignment (to default the start address); how the destination after an assignment is chosen (next assignment that day, otherwise home) and whether it can be changed; whether the rounded-up (15-minute) time is what is paid; whether the scheduler is alerted to an edit or only sees both values at review; who can change the final value (payroll, the scheduler or both); and whether Start Travel after an assignment also appears once photos are uploaded and the timesheet is not yet submitted.
- **Upload reminder repeat (Product):** The push fires only when End Assignment is logged and no upload has started. Still open: how long after End Assignment it fires and whether it repeats.
- **Scheduler phone number (Product):** Designs use a placeholder central-time line, (888) 555-0142. Confirm the real number, whether there is one line per time zone, or whether the assigned scheduler's number is shown.
- **Timesheet visibility before approval (Product):** Should photographers see an *estimated* earnings figure immediately after an assignment, clearly marked as pending, or only after scheduler approval?
- ~~**Issue report and status coupling (Product):**~~ **Resolved:** neither an Equipment issue report nor a Call action changes the assignment status; status stays under scheduler control (see 8.9).
- ~~**Urgent (blocking) Equipment issues (Product):**~~ **Resolved:** Equipment issues are not emergencies because the lead photographer carries backup equipment, so there is no urgent switch, and the equipment coordinator is expected to respond the same day, with no minute-level target (see 8.9).
- **Equipment issue follow-up (Product):** The equipment coordinator follows up with the photographer directly. Still open: the channel (phone call, text or in-app message), and whether the report becomes a ticket.
- ~~**Equipment issue photos (Engineering):**~~ **Resolved:** up to 4 photos, 20 MB in total, chosen with the iOS system photo picker; the app compresses photos to fit, shows an error if the selection is still over the limit, and lets the photographer delete photos before sending (see 8.9). Still open: the compression quality floor and the exact error copy.
- **Queued Equipment issue reports (Engineering):** reports and photos are queued when there is no connection. Confirm the retry policy, how long a queued report may wait, and how the photographer can see that a report is still waiting.
- **Coordinator phone numbers (Product):** placeholders are (888) 555-0142 (scheduler, central time) and (888) 555-0178 (account coordinator). Confirm real numbers, one line per time zone, or the assigned person's number.
- **Offer assignment mechanics (Product):** Is it a direct 1:1 swap, a "give away to anyone eligible" offer, or both? Does the receiving photographer need to accept, or can the offering photographer assign it directly to another eligible photographer?
- **QR code scope and expiry (Engineering/Security):** What exact data does the tablet app need from the QR code (including athlete names), and should the code expire or rotate for security? (Status gating is resolved: always shown for Sports assignments.)
- **Lead notes with photos (Product):** What are the requirements for adding photos to notes and reusing them for future assignments at the same location?
- **SDK chip adapter (Engineering):** Which specific hardware/SDK is VIP standardizing on for iOS and Android? Does it differ by platform?
- **Android (Design/Engineering):** the PRD scopes iOS and Android, but the designs follow iOS conventions. Decide whether Android gets its own pass (Material patterns for action sheets, menus and toolbars) or a shared cross-platform layer.
- ~~**MFA method (Engineering/Security):**~~ **Resolved:** SMS (text message) only; there is no authenticator app option (see 8.1). Still open: the sign-in-length and re-authentication policy.
- **Offline behavior (Engineering):** Photographers are often on location with poor connectivity — do time-tracking events, notes, and photo uploads need to queue and sync when connectivity returns? Decided for Equipment issue reports: they are queued and sent when the connection returns (see 8.9). Decided December 16 (decision 122): the app shows an offline notice with the time of the last sync (8.16); what else queues is still open.
- **Pay rate rules (Finance):** Confirmed that assignment time and travel time are paid at different rates and must be tracked/displayed separately (see 8.4/8.6). Still open: what are the actual rate values, is mileage reimbursed as its own rate on top of travel-time pay, and are any of these rates configurable per photographer or per client organization?
- ~~**Empty-day display (Design):**~~ **Resolved:** a day with no assignments shows an empty state (see 8.2).
- ~~**Time-off enforcement (Product):**~~ **Resolved:** It's a flag, not a hard block — the scheduler-facing system surfaces approved time-off so the scheduler knows not to assign that photographer, but scheduling over it is still technically possible (see 8.13).
- **Time-off and existing assignments (Product):** If a photographer already has a Scheduled assignment on a date they then request off, is that flagged as a conflict, blocked outright, or left for the scheduler to resolve manually?
- **Time-off decision turnaround (Product):** Is there a maximum response time for a scheduler to approve or deny a request, given the two-week request window leaves limited lead time either way?
- ~~**Time-off cancel / withdraw (Product):**~~ **Resolved:** a Pending request can be withdrawn at any time; an Approved one (single day or multi-day) can be cancelled whole by the photographer when its first day is at least a day away, with no approval, and the scheduler is notified (see 8.13). Partial cancel was considered and dropped as too complicated. Still open: can a photographer have more than one pending or approved request at a time, and can a cancelled request be re-submitted for dates still inside the 14-day window (assumed yes, as a new request)?
- ~~**Timesheet after submission (Product):**~~ **Resolved:** a timesheet can be edited until it is paid (New and Pending); once Approved or Paid it is locked. Still open: is the scheduler told when photos are still outstanding at approval time, and should a photographer be able to unlock an Approved entry by contacting payroll?
- **Re-upload rules (Product/Engineering):** After an assignment is Uploaded, can the photographer replace or add photos for 5 days, and does re-upload change the status back to Processing? Does anything block re-upload once the timesheet is approved?

## 12. Timeline Considerations

- No hard external deadline specified yet; recommend confirming target launch quarter with stakeholders.
- Dependency: the separate tablet application must support the QR handoff format before 8.7 can be considered complete end-to-end.
- Dependency: SDK/hardware adapter selection (Open Question above) blocks 8.8 design and estimation.
- Dependency: the leave-by note (8.3, v2 placeholder) depends on the mapping/traffic API decision.
- Suggested phasing (priority labels in Section 8 rank importance; this list sets delivery order):
  - **Phase 1 (v1 core, four tabs: Schedule, Time Off, Timesheets, Account; decision 122):** Auth/MFA/invite-only, weekly schedule view (Upcoming), assignment details, full time/travel tracking, timesheet (time, distance, tolls and receipts), earnings calc feeding timesheet, Timesheets tab, Report issue (Call scheduler, Call account coordinator and Equipment issue with offline queueing), call logging, the Can't attend call action, Account (profile, appearance, notification settings, sign out), push notifications (8.11), Time Off requests including cancel and withdraw (8.13), and the offline notice (8.16).
  - **Phase 2:** QR code handoff (Sports), SDK photo upload (with the "Uploading photos" status bar, upload reminders and the Past 5 days list), offer assignment and lead photographer notes. (Notifications and Time Off moved to Phase 1 on December 16, 2026.)
  - **Phase 3 (future milestone):** In-app chat. Photo Data Capture work streams (see PRD-Addendum-Photo-Data-Capture-Work-Streams) ship after Phase 2 as separate streams.

## 13. Future Milestones

- **Leave-by note (v2).** A note with Start Travel that tells the photographer when to leave to arrive on time given traffic. Needs a traffic-aware mapping API and a trip start point.
- **In-app chat** between photographers and schedulers/account managers, reducing reliance on phone/email for day-of coordination.
- **Automated travel distance/time capture (Google integration).** Distance estimates and per-trip logs are now captured in the Start travel and Travel log sheets (see 8.4); this milestone adds GPS tracking during the travel events and/or a mapping API (e.g., Google Maps/Directions API) estimate between the photographer's locations, reducing self-report error and photographer data-entry burden. Engineering to weigh battery and location-privacy implications when scoped.

## 14. Development

Everything a developer needs, in one place. Start with `HANDSHAKE.md` in the repo, then read this PRD for behaviour. All documents named below are in the repo under `docs/` (index: `docs/README.md`); where a design decision in `docs/decisions/` disagrees with this PRD, the newer decision wins until it is merged here. Open items before work starts are in the Developer Handshake Checklist. Screen codes (SC1, S4, TO3, TS3, A1d, N4, SI1 and so on) are the same in Figma, the FigJam sitemap, the demo and every document below; the Screen Codes Reference lists them.

### 14.1 Links

| What | Where |
|---|---|
| Clickable demo (working prototype, Light and Dark, Jump menu) | https://vip-eta-six.vercel.app/ (redeploys from `main`) |
| Repository (tokens, SwiftUI design system, demo, docs) | https://github.com/aporterfield23/vip |
| Figma screens file (Ready for dev pages, Prototype – Light and Dark, High Contrast subset) | https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs |
| Figma component library (iOS 27 Builder based) | https://www.figma.com/design/UKJs1nj5C7wh3un3tjd4wm |
| FigJam sitemap (tree of every screen, boxes link to Figma frames) | https://www.figma.com/board/iXfLZYFm7MJKrpjausURbk |
| Developer instructions (tokens, fonts, Xcode setup, website) | `HANDSHAKE.md` in the repo |
| This PRD | https://github.com/aporterfield23/vip/blob/main/docs/PRD-VIP-Photographer-App.md (the web copy at https://vip-eta-six.vercel.app/prd.html is older and should not be used) |
| Component specs (system components mapped to SwiftUI, eight custom components, shared patterns) | https://vip-eta-six.vercel.app/component-specs.html |
| Accessibility spec (VoiceOver reading order per screen, global and component rules, Dynamic Type, High Contrast) | https://github.com/aporterfield23/vip/blob/main/docs/accessibility-spec.md |
| Display settings spec (Increase Contrast, Reduce Transparency, Differentiate Without Color) | https://github.com/aporterfield23/vip/blob/main/docs/Display-Settings-Spec.md |
| SwiftUI implementation notes and open checks (Assignment Details header only) | https://github.com/aporterfield23/vip/blob/main/ios/IMPLEMENTATION-NOTES.md |
| Backend requirements (screen by screen) and workbook for the backend team | https://github.com/aporterfield23/vip/blob/main/docs/BACKEND-REQUIREMENTS.md, https://github.com/aporterfield23/vip/blob/main/docs/VIP-backend-needs.xlsx |
| Design tokens (source of truth, written by Tokens Studio) | `tokens/tokens.json`; generated Swift in `ios/DesignSystem`, colours in `ios/Assets.xcassets`, fonts in `ios/Fonts` |
| Design system | https://github.com/aporterfield23/vip/blob/main/docs/VIP-Design-System.md |
| Design decisions (87–121 supersede the PRD where they differ; 1–86 are in the Nav and Flow Map) | https://github.com/aporterfield23/vip/blob/main/docs/decisions/ and https://github.com/aporterfield23/vip/blob/main/docs/Nav-and-Flow-Map-VIP-App.md; rationale and screenshots at https://vip-eta-six.vercel.app/design-decisions.html |
| Sitemap, screen codes and flow | https://github.com/aporterfield23/vip/blob/main/docs/Sitemap-VIP-App.md, https://github.com/aporterfield23/vip/blob/main/docs/Screen-Codes-Reference.md |
| Usability and HIG evaluation (Figma and demo compared) | https://vip-eta-six.vercel.app/heuristic-evaluation.html |
| Open items before a developer starts | https://github.com/aporterfield23/vip/blob/main/docs/Developer-Handshake-Checklist.md |
| Upload photos four-step flow and Add note (not yet merged into 8.8 and 8.10) | https://github.com/aporterfield23/vip/blob/main/docs/PRD-Addendum-Add-Note-and-SD-Upload-Journeys.md |
| Library change requests still waiting on the Figma library | https://github.com/aporterfield23/vip/blob/main/docs/Library-Change-Requests.md |

### 14.2 What a developer can rely on

- **Behaviour:** Sections 6 and 8 of this PRD, with acceptance criteria. Decisions 87 to 121 are merged into the sections above; a later decision overrides the text if they disagree.
- **Screens:** the Figma pages under the READY FOR DEV divider (Schedule, Assignment Details, Timesheets, Time Off, Account, Sign in, App icon and launch screen), Light and Dark, each screen once. They include the sheets, menus, alerts, Account subpages and Notifications. Prototype – Light and Dark hold the clickable flow only (screen counters and navigation triangles); do not build from them. Pages under REFERENCE are history and overview. The clickable demo shows the same flows with working behaviour.
- **Look:** variables and tokens, never hard-coded values. Use system components first (Component Specs, Tier 1) and the eight custom components second.
- **Accessibility:** WCAG AA, Light and Dark, High Contrast, VoiceOver, Dynamic Type, all in the accessibility spec. Dynamic Type at the largest sizes and VoiceOver on a device are not yet tested.
- **Data and services:** backend requirements and workbook; open engineering questions are in Section 11 (SDK chip adapter, distance API, offline behaviour, QR code data, MFA session length).

### 14.3 What is not ready

Items in the Developer Handshake Checklist: the Figma library is published (December 16), final screens are not yet marked "Ready for dev", Code Connect mappings do not exist, and Android scope, time-zone and offline rules are undecided. Phase 2 and Phase 3 features are designed but out of the first build (Section 12).
