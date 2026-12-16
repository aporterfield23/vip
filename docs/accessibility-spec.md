# VIP Photographer App – Accessibility Spec (VoiceOver, Dynamic Type, High Contrast)

Plain-text source of truth for developers. It replaces the "VoiceOver Specs" page and the Dev Mode accessibility annotations in the Figma screens file, so nothing here depends on Figma access or a paid seat.

Screen codes (SC1, S4, TO3, TS3, A1d, N4, SI1 …) match `docs/` and the Figma frame names; see the Screen Codes Reference in the project docs.

## How to use this document

1. Read **Global rules** and **Shared components** once. They apply everywhere.
2. For a screen, find its code in **Per-screen reading order** (Part 3). Each entry is the order VoiceOver visits elements, with role, state, value and hint.
3. Anything not listed on a screen follows the global rules.

Status and trust level:
- Hand-verified: Notifications (A1d, A1d off, N1–N5), Part 1 and Part 2 rules.
- Generated from the Figma layer structure (reading order by on-screen position) and not yet reviewed line by line: all other screens in Part 3. Review order, hints and values on a real device before release. Where a generated entry conflicts with Part 1 or 2, Part 1 or 2 wins.
- Dark mode mirrors Light: same order, labels, values and hints. Only High Contrast has separate notes (Part 4).

## Part 1 – Global rules

**Labels and roles**
- Every interactive element has a label that makes sense out of context ("Add note", not "Add"). Role comes from the native control (Button, Toggle, Heading, Text field). Do not put the role in the label.
- Selected state is announced as "Selected" (segmented controls and tabs). Segmented controls also announce position ("Details, Position 1 of 3").
- Icon-only buttons are labelled by purpose. The ellipsis button is "More actions", with hint "Opens a menu of other actions".
- Decorative images and icons are hidden from VoiceOver. Photos that carry meaning get a label.

**Grouping**
- A list row is one element: label first, then value ("Client, Lincoln High School"). The row is a button only if tapping it does something.
- A row with a toggle is one element: "Title, Subtitle — Toggle (switch) — Value; Hint". The toggle is not a separate stop.
- Notifications and banners are read as one element.
- Screen titles are Headings; a subtitle (date and time) is read with the title.

**Modal sheets, action sheets and alerts**
- While a sheet or alert is open, VoiceOver visits only that surface's content. Content behind it is not reachable (`accessibilityViewIsModal`). The generated panels in Part 3 list the screen behind a sheet too, for reference only; do not expose it.
- On open, focus moves to the sheet's first element (its title or Cancel). On close, focus returns to the control that opened it.
- Alerts announce title then message; focus lands on the first button.

**Announcements** (post `UIAccessibility.post(.announcement)` unless noted)
- Banners and confirmations ("Saved", "Timesheet submitted"): announce when shown; do not steal focus.
- Upload progress: announce start, then at 25%, 50%, 75% and done. Not on every percent.
- Upload failure and validation errors: announce the message; move focus to the first field in error.
- Screen change (push, sheet): `.screenChanged` with the new title element.

**Tab bar**
- Four tabs, announced "Schedule, Tab, 1 of 4" and so on; the selected tab says "Selected". Standard `TabView` provides this; do not rebuild it.

**Touch targets and focus**
- Minimum 44 × 44 pt, including icon buttons and close/"Done" controls.
- Focus order follows reading order top to bottom, then left to right. Pinned header and toolbar come first; the tab bar comes last.
- Dimmed (disabled) buttons stay in the order and are announced "Dimmed".
- Show a visible focus ring for keyboard and Switch Control; do not remove the system one.

**Dynamic Type**
- Use text styles, never fixed sizes, and support up to AX5. Rows grow in height; text wraps, never truncates, except single-line titles in the nav bar.
- At accessibility sizes, two-column rows (label left, value right) stack vertically.
- Fixed-height surfaces (tab bar, toolbar) keep their height but their labels may wrap to two lines.
- Status: not yet tested at large sizes in the demo or Figma. Test with AX3 and AX5.

**Color and contrast**
- WCAG AA: text 4.5:1, large text and UI components 3:1. Green is only the primary action; never use color alone to convey state (pair with text or an icon).
- Increase Contrast and Reduce Transparency: see Part 4 and `Display-Settings-Spec.md`.
- Reduce Motion: replace slide and zoom transitions with a cross-fade.

## Part 2 – Shared components

Define once; screens refer to these by name.

| Component | VoiceOver behaviour |
|---|---|
| **Assignment header** (Back, Previous assignment, Next assignment, Title) | Back: "Back, Button". Previous/Next: "Previous assignment" / "Next assignment", hint "Shows the previous/next assignment". Title: Heading, subtitle (date and time) read with it. |
| **Primary action button** (Start Assignment, Arrived, Submit Timesheet, Upload again) | Label = verb phrase, Button. Only one per screen. Dimmed when unavailable. |
| **More actions button** | "More actions, Button", hint "Opens a menu of other actions". Shown only while a primary action is present. |
| **Segmented control** (Details / Notes / Schedule; Upcoming / Past 5 days; Open / Approved / Paid) | One Button per segment, "Position n of N", selected one adds "Selected". |
| **Assignment QR code** | "Assignment QR code, Button", hint "Opens a larger code to scan with the tablet". Sheet has "Done". |
| **Info row** (Client, Date, Times, Meeting location) | One element: "Label, Value". Not a button. |
| **Location row** | "Location, address — Button", hint "Opens Maps". Tap opens a map-app chooser. |
| **Team contact** (5 per assignment) | "Name, Role" Button; value = phone number; hint "Calls Name". |
| **Schedule / timesheet row** | One element: "Type Client, time range" or "All day, Time Off". |
| **Toolbar buttons** (Cancel, Done, Save, Submit) | Plain Buttons in toolbar order: leading first, then trailing. |
| **Sheet (modal)** | See global rules. Grabber is hidden from VoiceOver; Cancel/Done closes. |
| **Action sheet** | Title (if any) then actions then Cancel. Destructive actions say so in the label ("Cancel Time Off"). |
| **Alert** | Title, message, buttons. Focus on the first button; Cancel/default per HIG. |
| **Banner / toast** | One element; announce on show; auto-dismiss not shorter than 6 s and pausable by VoiceOver focus. |
| **Toggle row** | One element: "Title, Subtitle, Toggle (switch), On/Off", hint "Double-tap to turn on/off". |
| **Text field** | Label, "Text field", value; placeholder is not a label. Error text is read after the value and announced when it appears. |
| **Photo upload stepper** (Upload photos steps 1–4) | Each step is a Heading "Step n of 4, title"; progress announced per global rules. |
| **Tab bar** | See global rules. |

## Part 3 – Per-screen reading order

Generated from the Figma panels (Light). Lines in brackets are shared components from Part 2 and are shown once per screen. "Static text (one element)" means label then value read as one stop. Where a sheet or alert is shown, only that surface is exposed to VoiceOver (see global rules), even though the generated list also contains the screen behind it.

#### SC1 Schedule – Upcoming – Light
- Upcoming — Button · Selected — Position: 1 of 2
- Past 5 days — Button — Position: 2 of 2
- Sports Portraits Lincoln High School, 7:30 AM – 11:00 AM — Static text (one element)
- School Portraits Maple Elementary, 1:00 PM – 4:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- All day, Time Off — Static text (one element)
- All day, Time Off — Static text (one element)
- [Tab bar follows]

#### SC1 Schedule – Upcoming – Light – Offline
- Schedule — Heading
- Upcoming — Button · Selected — Position: 1 of 2
- Past 5 days — Button — Position: 2 of 2
- The app is offline. Last synced on Dec 16, 2026 at 3:42 PM — Static text (one element, announced once when it appears; “Back online” when it clears; not an alert)
- [Day groups follow as in SC1]

#### SC1 Schedule – Upcoming – Light – Uploading photos
- Upcoming — Button · Selected — Position: 1 of 2
- Past 5 days — Button — Position: 2 of 2
- Sports Portraits Lincoln High School, 7:30 AM – 11:00 AM — Static text (one element)
- School Portraits Maple Elementary, 1:00 PM – 4:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- [Tab bar follows]

#### SC2 Schedule – Past 5 days – Light
- Upcoming — Button — Position: 1 of 2
- Past 5 days — Button · Selected — Position: 2 of 2
- Sports Portraits Naperville North High School, 9:00 AM – 1:00 PM — Static text (one element)
- School Portraits Prairie Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- School Portraits Eastview Elementary, 1:00 PM – 4:00 PM — Static text (one element)
- [Tab bar follows]

#### SC1 Schedule – Upcoming – Light – Upload failed
- Upcoming — Button · Selected — Position: 1 of 2
- Past 5 days — Button — Position: 2 of 2
- Sports Portraits Lincoln High School, 7:30 AM – 11:00 AM — Static text (one element)
- School Portraits Maple Elementary, 1:00 PM – 4:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- [Tab bar follows]

#### SC1 Schedule – scrolled – Light
- Sports Portraits Lincoln High School, 7:30 AM – 11:00 AM — Static text (one element)
- Upcoming — Button · Selected — Position: 1 of 2
- Past 5 days — Button — Position: 2 of 2
- School Portraits Maple Elementary, 1:00 PM – 4:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- School Portraits Riverside Elementary, 8:00 AM – 12:00 PM — Static text (one element)
- All day, Time Off — Static text (one element)
- All day, Time Off — Static text (one element)
- All day, Time Off — Static text (one element)
- [Tab bar follows]

#### TO1 Time Off – Light
- Request Time Off — Button
- 16 hours, Mon Oct 12 – Tue Oct 13 — Static text (one element)
- 24 hours, Wed Oct 14 – Fri Oct 16 — Static text (one element)
- 8 hours, Fri Oct 9 — Static text (one element)
- 8 hours, Mon Sep 28 — Static text (one element)
- 8 hours, Sat Oct 10 — Static text (one element)
- 8 hours, Sat Oct 3 — Static text (one element)
- [Tab bar follows]

#### TO1b Request sheet – Light
- Cancel — Button
- Start date, Mon Oct 12 — Static text (one element)
- Request Time Off — Button
- End date, Mon Oct 12 — Static text (one element)
- 16 hours, Mon Oct 12 – Tue Oct 13 — Static text (one element)
- Total time off, 8 hours — Static text (one element)
- 24 hours, Wed Oct 14 – Fri Oct 16 — Static text (one element)
- 8 hours, Fri Oct 9 — Static text (one element)
- 8 hours, Mon Sep 28 — Static text (one element)
- Submit Request — Button
- 8 hours, Sat Oct 10 — Static text (one element)
- 8 hours, Sat Oct 3 — Static text (one element)
- [Tab bar follows]

#### TO2 Pending request – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Monday, Oct 12 – Tuesday, Oct 13 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 16 hours — Static text (one element)
- Requested, Wednesday, Oct 7, 2026 — Static text (one element)
- Withdraw request — Button
- [Tab bar follows]

#### TO2b Withdraw request – action sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Monday, Oct 12 – Tuesday, Oct 13 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 16 hours — Static text (one element)
- Requested, Wednesday, Oct 7, 2026 — Static text (one element)
- Withdraw request — Button
- [Tab bar follows]

#### TO4 Request withdrawn – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Monday, Oct 12 – Tuesday, Oct 13 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 16 hours — Static text (one element)
- Requested, Wednesday, Oct 7, 2026 — Static text (one element)
- Withdrawn, Thursday, Oct 8, 2026 — Static text (one element)
- [Tab bar follows]

#### TO3 Approved multi-day – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Wednesday, Oct 14 – Friday, Oct 16 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 24 hours — Static text (one element)
- Requested, Thursday, Oct 1, 2026 — Static text (one element)
- Approved, Thursday, Oct 8, 2026 — Static text (one element)
- Cancel Time Off — Button
- [Tab bar follows]

#### TO3b Cancel Time Off – action sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Wednesday, Oct 14 – Friday, Oct 16 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 24 hours — Static text (one element)
- Requested, Thursday, Oct 1, 2026 — Static text (one element)
- Approved, Thursday, Oct 8, 2026 — Static text (one element)
- Cancel Time Off — Button
- [Tab bar follows]

#### TO5 Time Off cancelled – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Dates, Wednesday, Oct 14 – Friday, Oct 16 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 24 hours — Static text (one element)
- Requested, Thursday, Oct 1, 2026 — Static text (one element)
- Cancelled, Thursday, Oct 8, 2026 — Static text (one element)
- [Tab bar follows]

#### TS1 Open – Light
- Open — Button · Selected — Position: 1 of 3
- Approved — Button — Position: 2 of 3
- Paid — Button — Position: 3 of 3
- Current pay rates — Button
- School Sports, Saint Viator Lion’s Hockey Club — Static text (one element)
- [Tab bar follows]

#### TS3 Paid – Light
- Open — Button — Position: 1 of 3
- Approved — Button — Position: 2 of 3
- Paid — Button · Selected — Position: 3 of 3
- Last 7 days 􀆈 — Button
- Current pay rates — Button
- School Pictures, Elk Grove High School — Static text (one element)
- School Sports, St. Ignatius College Prep — Static text (one element)
- Meeting 0.75 h, Townhall — Static text (one element)
- School Sports, Rich Township High School — Static text (one element)
- [Tab bar follows]

#### TS3b Paid – Period sheet – Light
- Open — Button — Position: 1 of 3
- Approved — Button — Position: 2 of 3
- Paid — Button · Selected — Position: 3 of 3
- Last 7 days 􀆈 — Button
- Current pay rates — Button
- School Pictures, Elk Grove High School — Static text (one element)
- School Sports, St. Ignatius College Prep — Static text (one element)
- Cancel — Button
- Oct 2 – Oct 8, Last 7 days — Static text (one element)
- Meeting 0.75 h, Townhall — Static text (one element)
- Sep 9 – Oct 8, Last 30 days — Static text (one element)
- Choose a start and end date, Select a date range — Static text (one element)
- School Sports, Rich Township High School — Static text (one element)
- [Tab bar follows]

#### TS3c Paid – Date range sheet – Light
- Open — Button — Position: 1 of 3
- Approved — Button — Position: 2 of 3
- Paid — Button · Selected — Position: 3 of 3
- Cancel — Button
- Last 7 days 􀆈 — Button
- Current pay rates — Button
- Start date, Thu, Oct 1 — Static text (one element)
- School Pictures, Elk Grove High School — Static text (one element)
- End date, Mon, Oct 5 — Static text (one element)
- School Sports, St. Ignatius College Prep — Static text (one element)
- Meeting 0.75 h, Townhall — Static text (one element)
- Show timesheets — Button
- School Sports, Rich Township High School — Static text (one element)
- [Tab bar follows]

#### TS3 Paid – scrolled – Light
- Last 7 days 􀆈 — Button
- Current pay rates — Button
- Open — Button — Position: 1 of 3
- Approved — Button — Position: 2 of 3
- Paid — Button · Selected — Position: 3 of 3
- School Pictures, Elk Grove High School — Static text (one element)
- School Sports, St. Ignatius College Prep — Static text (one element)
- Meeting 0.75 h, Townhall — Static text (one element)
- School Sports, Rich Township High School — Static text (one element)
- [Tab bar follows]

#### Account – Light
- Update photo — Button
- Name, Jordan Ellis — Static text (one element)
- Job title, Event Photographer — Static text (one element)
- Phone number, (312) 555-0148 — Static text (one element)
- Email, jordan.ellis@example.com — Static text (one element)
- Address, 2418 N Lincoln Ave, Chicago, IL 60614 — Static text (one element)
- Password, •••••••••• — Static text (one element)
- Alerts and reminders, Notifications — Static text (one element)
- System default, Appearance — Static text (one element)
- Sign out — Button
- [Tab bar follows]

#### Account scrolled – Light
- Update photo — Button
- Name, Jordan Ellis — Static text (one element)
- Job title, Event Photographer — Static text (one element)
- Phone number, (312) 555-0148 — Static text (one element)
- Email, jordan.ellis@example.com — Static text (one element)
- Address, 2418 N Lincoln Ave, Chicago, IL 60614 — Static text (one element)
- Password, •••••••••• — Static text (one element)
- Alerts and reminders, Notifications — Static text (one element)
- System default, Appearance — Static text (one element)
- Sign out — Button
- [Tab bar follows]

#### S1 Scheduled – before assignment day – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Can’t attend — Button
- Report issue — Button
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S2 Scheduled – assignment day – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Travel — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- Client, Maple Elementary — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 1:00 PM – 4:00 PM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S3 Traveling to assignment – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Arrived — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4 Arrived – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S5 Assignment in progress – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- End Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S6 Assignment ended – upload photos – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Upload Photos — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S7 Photos uploaded – submit timesheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Submit Timesheet — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S8 Uploading photos – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S9 Time submitted – Uploaded – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S10 Completed – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S11 Cancelled – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4 Arrived – Notes tab – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- Add note — Button
- [Tab bar follows]

#### S4 Arrived – Schedule – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- 8:00 AM, Varsity Football — Static text (one element)
- 8:30 AM, JV Football — Static text (one element)
- 9:15 AM, Girls Soccer — Static text (one element)
- 10:00 AM, Boys Soccer — Static text (one element)
- 10:30 AM, Cheer — Static text (one element)
- [Tab bar follows]

#### S3b Location tapped – choose map app – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Arrived — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4 Notes tab – photographer view (no Add note) – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Tab bar follows]

#### S7b Timesheet sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Cancel — Button
- Submit Timesheet — Button
- [More actions button]
- Travel to assignment, 7:02 – 7:28 AM · 26 min — Static text (one element)
- Assignment time, 7:30 – 11:00 AM · 3 h 30 min — Static text (one element)
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Travel after assignment, 41 min — Static text (one element)
- Client, Lincoln High School — Static text (one element)
- Total travel distance, 38.4 mi — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Toll, $4.50 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Enter an amount or attach a photo, Add toll or receipt — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- Submit Timesheet — Button
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### S8b Upload failed – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Upload again — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4c QR code sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Submit Timesheet — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Done — Button
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### S4d QR code unavailable – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4f Team log sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Submit Timesheet — Button
- Done — Button
- [More actions button]
- Where do I find image numbers? — Button
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Images 0001 – 0042, Varsity Football — Static text (one element)
- Images 0043 – 0097, JV Football — Static text (one element)
- Client, Lincoln High School — Static text (one element)
- Images 0098 – 0131, Freshman Football — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Team, Choose team — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- First image number, 0132 — Static text (one element)
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- Last image number, Enter number — Static text (one element)
- Save team — Button
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### S4e No QR code – log teams manually – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### S4g Image numbers help sheet – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Submit Timesheet — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Press Play on your camera and scroll to the first photo of the team. Note the number on the screen., Find the first photo — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Scroll to the team’s last photo and note that number., Find the last photo — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Type both numbers into the Team log, then tap Save team., Enter the range — Static text (one element)
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### TO3 Approved single day – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Date, Friday, Oct 9, 2026 — Static text (one element)
- Time of day, All day — Static text (one element)
- Total time off, 8 hours — Static text (one element)
- Requested, Thursday, Oct 1, 2026 — Static text (one element)
- Approved, Friday, Oct 2, 2026 — Static text (one element)
- Cancel Time Off — Button
- [Tab bar follows]

#### S4a More menu open – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- Actions — Menu · container — Items read in order, each as a Button
- [Segmented control Details / Notes / Schedule]
- Can’t attend — Button · menu item — Hint: Double-tap to choose
- Report issue — Button · menu item — Hint: Double-tap to choose
- [Assignment QR code button]
- Timesheet — Button · menu item — Hint: Double-tap to choose
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### HC – S4 Arrived – Light HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### HC – S4 Arrived – Dark HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### HC – S4a More menu open – Light HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- Actions — Menu · container — Items read in order, each as a Button
- [Segmented control Details / Notes / Schedule]
- Can’t attend — Button · menu item — Hint: Double-tap to choose
- Report issue — Button · menu item — Hint: Double-tap to choose
- [Assignment QR code button]
- Timesheet — Button · menu item — Hint: Double-tap to choose
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- [Tab bar follows]

#### HC – S4a More menu open – Dark HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Start Assignment — Button
- [More actions button]
- Actions — Menu · container — Items read in order, each as a Button
- [Segmented control Details / Notes / Schedule]
- Can’t attend — Button · menu item — Hint: Double-tap to choose
- Report issue — Button · menu item — Hint: Double-tap to choose
- [Assignment QR code button]
- Timesheet — Button · menu item — Hint: Double-tap to choose
- Client, Lincoln High School — Static text (one element)
- Date, Thursday, Oct 8, 2026 — Static text (one element)
- Times, 7:30 AM – 11:00 AM — Static text (one element)
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text (one element)
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### HC – S1 Scheduled – no primary – Light HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Can’t attend — Button
- Report issue — Button
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text · one element — Reads label first, then value
- Date, Thursday, Oct 8, 2026 — Static text · one element — Reads label first, then value
- Times, 7:30 AM – 11:00 AM — Static text · one element — Reads label first, then value
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### HC – S1 Scheduled – no primary – Dark HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Can’t attend — Button
- Report issue — Button
- [Segmented control Details / Notes / Schedule]
- [Assignment QR code button]
- Client, Lincoln High School — Static text · one element — Reads label first, then value
- Date, Thursday, Oct 8, 2026 — Static text · one element — Reads label first, then value
- Times, 7:30 AM – 11:00 AM — Static text · one element — Reads label first, then value
- Location, 1 Redhawk Way, Naperville, IL 60540 — Button — Hint: Opens Maps
- Meeting location, Main Entrance, by the trophy case — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]

#### HC – N4 Notification settings – on – Light HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Allow notifications — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- New or changed assignments — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Assignment starting soon — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Photo upload reminders — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Timesheet approved — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Time off decisions — Toggle (switch) — Value: On; Hint: Double-tap to turn off

#### HC – N4 Notification settings – on – Dark HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Allow notifications — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- New or changed assignments — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Assignment starting soon — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Photo upload reminders — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Timesheet approved — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Time off decisions — Toggle (switch) — Value: On; Hint: Double-tap to turn off

#### HC – N5 Notifications off in iPhone Settings – Light HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Open Settings — Button
- Allow notifications — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- New or changed assignments — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Assignment starting soon — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Photo upload reminders — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Timesheet approved — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Time off decisions — Toggle (switch) — Value: Off; Hint: Double-tap to turn on

#### HC – N5 Notifications off in iPhone Settings – Dark HC
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Open Settings — Button
- Allow notifications — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- New or changed assignments — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Assignment starting soon — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Photo upload reminders — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Timesheet approved — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Time off decisions — Toggle (switch) — Value: Off; Hint: Double-tap to turn on

#### HC – Account – Light HC
- Update photo — Button
- Name, Jordan Ellis — Static text · one element — Reads label first, then value
- Job title, Event Photographer — Static text · one element — Reads label first, then value
- Phone number, (312) 555-0148 — Static text · one element — Reads label first, then value
- Email, jordan.ellis@example.com — Static text · one element — Reads label first, then value
- Address, 2418 N Lincoln Ave, Chicago, IL 60614 — Static text · one element — Reads label first, then value
- Password, •••••••••• — Static text · one element — Reads label first, then value
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Alerts and reminders, Notifications — Static text · one element — Reads label first, then value
- System default, Appearance — Static text · one element — Reads label first, then value
- Show assignment icons — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Sign out — Button

#### HC – Account – Dark HC
- Update photo — Button
- Name, Jordan Ellis — Static text · one element — Reads label first, then value
- Job title, Event Photographer — Static text · one element — Reads label first, then value
- Phone number, (312) 555-0148 — Static text · one element — Reads label first, then value
- Email, jordan.ellis@example.com — Static text · one element — Reads label first, then value
- Address, 2418 N Lincoln Ave, Chicago, IL 60614 — Static text · one element — Reads label first, then value
- Password, •••••••••• — Static text · one element — Reads label first, then value
- Alerts and reminders, Notifications — Static text · one element — Reads label first, then value
- System default, Appearance — Static text · one element — Reads label first, then value
- Show assignment icons — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Sign out — Button

#### SI1 Welcome – Light
- VIP — Image — Label: VIP logo (placeholder)
- Welcome to VIP — Heading
- VIP is invite only. Use the invite from your scheduler to set up your account. — Static text
- Enter invite code — Button
- I already have an account — Button
- Need an invite? Contact your scheduler. — Static text

#### SI7 Enter verification code – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Enter the code — Heading
- We sent a 6-digit code to (312) •••-0188. — Static text
- Digit 1 of 6 … Digit 6 of 6 — Text field — Hint: Enter one digit. Focus moves to the next box. (Autofill from Messages offers the whole code)
- Verify — Button (dimmed until six digits are entered)
- Resend code — Button — Hint: Sends a new code by text message

#### SI8 Stay up to date – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Notifications — Image (decorative, hidden from VoiceOver)
- Stay up to date — Heading
- Turn on notifications so you don’t miss changes to your schedule. — Static text
- Four notification types — each row reads title, then description
- Turn on notifications — Button — Hint: Asks iOS for permission
- Not now — Button

#### A5b Confirm number – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Confirm number — Heading (navigation title)
- We sent a 6-digit code to (312) •••-0188. — Static text
- Digit 1 of 6 … Digit 6 of 6 — Text field
- Verify — Button (dimmed until six digits are entered)
- Resend code — Button — Hint: Sends a new code by text message

#### A5c Confirm email – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Confirm email — Heading (navigation title)
- Mail — Image (decorative, hidden from VoiceOver)
- Check your email — Heading
- We sent a link to the new address. Open it on this phone to confirm. — Static text
- Your email changes only after you confirm. — Static text
- Open the link (demo) — Button (demo only; real flow is tapping the email link)
- Resend link — Button — Hint: Sends a new link by email

#### SI2 Enter invite code – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Enter your invite code — Static text
- Your scheduler sent it by text message or email. — Static text
- Invite code — Text field
- Continue — Button

#### SI2b Invalid invite code – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Enter your invite code — Static text
- Your scheduler sent it by text message or email. — Static text
- Invite code, VIP-0000-XX, This code isn’t valid or has expired. Check the code or ask your scheduler for a new invite. — Text field
- Continue — Button

#### SI3 Invite code entered – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Enter your invite code — Static text
- Your scheduler sent it by text message or email. — Static text
- Invite code, VIP-4829-KQ — Text field
- Continue — Button

#### SI4 Create your account – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Invite verified — Static text
- Welcome, Jordan — Static text
- Confirm your details. Your name and email come from your invite. — Static text
- Jordan Lee, Name · from your invite — Static text · one element — Reads label first, then value
- jordan.lee@example.com, Email · from your invite — Static text · one element — Reads label first, then value
- (312) 555-0188, Mobile phone — Static text · one element — Reads label first, then value
- By continuing you agree to the Terms of Use and Privacy Policy. — Static text
- Continue — Button

#### SI5 Create password – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Create a password — Static text
- You’ll use it with a verification code to sign in. — Static text
- Password, •••••••••••• — Text field
- At least 12 characters — Static text
- A number — Static text
- A symbol — Static text
- Continue — Button

#### SI6 Verify it’s you – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Verify it’s you — Static text
- We’ll text a verification code to your mobile phone every time you sign in. — Static text
- Text message, (312) •••-0148 — Static text · one element — Reads label first, then value
- Send code — Button

#### SI9 iOS notification permission – Light
- “VIP” Would Like to Send You Notifications — Static text
- Notifications may include alerts, sounds and icon badges. These can be configured in Settings. — Static text
- Don’t Allow, Allow — Button

#### SI10 You’re all set – Light
- You’re all set — Static text
- Your schedule shows your upcoming assignments as soon as your scheduler adds them. — Static text
- Go to Schedule — Button

#### SI11 Sign in – returning – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Sign in — Static text
- You’re signed out. Enter your email and password, then confirm with a text-message code. — Static text
- Email, name@example.com — Text field
- Password — Text field
- Continue — Button

#### S5b Report issue – action sheet – Light
- Report an issue — Static text
- Running late or a no-show: call your scheduler. A client issue: call the account coordinator. A gear problem: report it here. — Static text
- Call scheduler — Static text
- Call account coordinator — Static text
- Equipment issue — Static text
- Cancel — Static text

#### S5c Equipment issue form – empty – Light
- Cancel — Button
- Equipment issue — Static text
- Describe the problem. Your equipment coordinator is notified as soon as you send it. — Static text
- What equipment? — Static text
- Camera — Static text
- Lens — Static text
- Lighting — Static text
- Other — Static text
- Description — Static text
- Describe what failed and what you need — Text field
- Photos (optional) — Static text
- Add photos, Optional · up to 4 photos, 20 MB total — Static text · one element — Reads label first, then value
- Send report — Button

#### S5c Equipment issue form – filled – Light
- Cancel — Button
- Equipment issue — Static text
- Describe the problem. Your equipment coordinator is notified as soon as you send it. — Static text
- What equipment? — Static text
- Camera — Static text
- Lens — Static text
- Lighting — Static text
- Other — Static text
- Description — Static text
- Main flash stopped firing after the first setup. I have a backup, but it recycles slowly. — Text field
- Photos (optional) — Static text
- 1 of 4 photos attached, 2.1 MB of 20 MB · tap to review or delete — Static text · one element — Reads label first, then value
- Send report — Button

#### S5d Equipment issue sent – alert – Light
- Report sent, Your equipment coordinator has been notified. — Static text · one element — Reads label first, then value
- OK — Button

#### S4h Can’t attend – action sheet – Light
- Can't attend this assignment? — Static text
- Call your scheduler as soon as you can so this assignment can be reassigned. — Static text
- Call (888) 555-0142 — Static text
- Cancel — Button

#### S4i Timesheet sheet – Light
- Cancel — Button
- Edit — Button
- Timesheet — Static text
- Recorded so far. Correct a travel time or distance, or add a toll. You can submit after End Assignment. — Static text
- 7:02 – 7:28 AM · 30 min, Travel to assignment — Static text · one element — Reads label first, then value
- Not started, Assignment time · logged from Start Assignment — Static text · one element — Reads label first, then value
- 14.8 mi, Travel distance to assignment — Static text · one element — Reads label first, then value
- $4.50, Toll — Static text · one element — Reads label first, then value
- Toll amount, 0.00 — Text field
- Add — Button
- Add receipt, Parking or equipment · photo required — Button
- Photography time and travel after the assignment are added when you end the assignment. — Static text

#### S4j Edit timesheet – current values – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Edit timesheet — Static text
- Correct any value that’s wrong. Payroll sees the original values, your changes and the reason. — Static text
- Travel to assignment (hours), 0.5 — Text field
- Travel distance (miles), 14.8 — Text field
- Tolls ($), 4.50 — Text field
- Reason for the change (required), Describe what happened — Text field
- Save changes — Button

#### S4k Timesheet sheet – edited – Light
- Cancel — Button
- Edit — Button
- Timesheet — Static text
- Recorded so far. Correct a travel time or distance, or add a toll. You can submit after End Assignment. — Static text
- 7:02 – 7:28 AM · 45 min · edited, Travel to assignment · system recorded 30 min — Static text · one element — Reads label first, then value
- Not started, Assignment time · logged from Start Assignment — Static text · one element — Reads label first, then value
- 17.2 mi · edited, To assignment · system calculated 14.8 mi — Static text · one element — Reads label first, then value
- Train crossing and a detour on the way in, Reason for the changes — Static text · one element — Reads label first, then value
- $4.50, Toll — Static text · one element — Reads label first, then value
- Toll amount, 0.00 — Text field
- Add — Button
- Add receipt, Parking or equipment · photo required — Static text · one element — Reads label first, then value
- Flagged for payroll review. Payroll sees the system values, your values and your reason. — Static text

#### S4o Add receipt – empty – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Add receipt — Static text
- For parking or equipment you bought for this assignment. Tolls don’t need a receipt. — Static text
- Type, Parking, Equipment — Text field
- Receipt amount ($), 0.00 — Text field
- Receipt photo (required), Attach receipt photo — Text field
- Save receipt — Button

#### S4p Add receipt – filled – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Add receipt — Static text
- For parking or equipment you bought for this assignment. Tolls don’t need a receipt. — Static text
- Type, Parking, Equipment — Text field
- Receipt amount ($), 45.50 — Text field
- Receipt photo (required), Photo attached, Remove — Text field
- Save receipt — Button

#### S4n Edit team log sheet – Light
- Cancel — Button
- Edit team log — Static text
- Choose a team from the list, then change its first and last image numbers. One Save updates both. — Static text
- Team 1 · choose from list, Varsity Football, First image number, 0001, Last image number, 0042 — Text field
- Team 2 · choose from list, JV Football, First image number, 0043, Last image number, 0097 — Text field
- Team 3 · choose from list, Freshman Football, First image number, 0098, Last image number, 0131 — Text field
- Save changes — Button

#### S2b Can't attend – action sheet – Light
- Can't attend this assignment? — Static text
- Call your scheduler as soon as you can so this assignment can be reassigned. — Static text
- Call (888) 555-0142 — Static text
- Cancel — Static text

#### S2c Start travel – confirm sheet – Light
- Cancel — Button
- Edit — Button
- Start travel — Static text
- Check where you are starting from. Tap Edit to change the start address. — Static text
- 1428 Elm St, Naperville, IL, Edit · defaults to home — Static text · one element — Reads label first, then value
- 450 Maple Ave, Aurora, IL, Assignment address — Static text · one element — Reads label first, then value
- Choose map app — Button
- ≈ 14.8 mi, Approximate distance — Static text · one element — Reads label first, then value
- Distance is approximate. Your travel time is recorded when you arrive, and you can edit it. — Static text
- Start Travel — Button

#### S3c Arrived – travel log sheet – Light
- Cancel — Button
- Edit — Button
- Travel log — Static text
- You have arrived at Maple Elementary. Check your travel to this assignment and edit it if needed. — Static text
- 30 min, Travel time · 7:02 – 7:28 AM, rounded up — Static text · one element — Reads label first, then value
- 14.8 mi, Distance between addresses — Static text · one element — Reads label first, then value
- This information is added to your timesheet for this assignment automatically. — Static text
- Done — Button

#### S4b Arrived – saved banner – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Arrived at 7:08 AM — Static text
- VIP — Static text
- Tap Start Assignment when you’re ready. — Static text
- Sports Portraits — Static text
- Active — Static text
- Start Assignment — Button
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### S4l Arrived – start-time reminder – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Ready to start? — Static text
- VIP — Static text
- Lincoln High School is scheduled for 7:30 AM. Open Details to start the assignment. — Static text
- Sports Portraits — Static text
- Active — Static text
- Start Assignment — Button
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### S4m Start now? – alert – Light
- Start the assignment now? — Static text
- It’s scheduled to start at 7:30 AM. Your Start Assignment time is logged as soon as you tap Start now. — Static text
- Not yet, Start now — Button

#### S6b Upload skipped – start travel – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Start Travel — Button
- Photos must be uploaded before tomorrow. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### S6c Start travel – confirm sheet – Light
- Cancel — Button
- Edit — Button
- Start travel — Static text
- You are leaving your assignment. Tap Edit to change the start address. — Static text
- 1 Redhawk Way, Naperville, IL, Edit · your current assignment — Static text · one element — Reads label first, then value
- 450 Maple Ave, Aurora, IL, Next: Maple Elementary, 1:00 PM — Static text · one element — Reads label first, then value
- Choose map app — Button
- ≈ 11.6 mi, Approximate distance — Static text · one element — Reads label first, then value
- Distance is approximate. Your travel time is recorded when you arrive, and you can edit it. — Static text
- Start Travel — Button

#### S6d Traveling after assignment – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Confirm Arrival — Button
- Traveling to Maple Elementary, Aurora. Tap Confirm Arrival when you get there. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### S6e Arrived – travel log sheet – Light
- Cancel — Button
- Edit — Button
- Travel log — Static text
- You have arrived at Maple Elementary. Check your travel from your last assignment and edit it if needed. — Static text
- 30 min, Travel time · 11:20 – 11:46 AM, rounded up — Static text · one element — Reads label first, then value
- 11.6 mi, Distance between addresses — Static text · one element — Reads label first, then value
- This information is added to your timesheet for the assignment you just finished automatically. — Static text
- Done — Button

#### S6f Edit travel log – current values – Light
- Cancel — Button
- Travel log — Static text
- Change the travel time or distance if either is wrong. Recorded by the app: 30 min and 11.6 mi. A reason is required. — Static text
- Travel time, 30 min — Text field
- Distance, 11.6 mi — Text field
- Reason · required, Describe what happened — Text field
- Your scheduler and payroll see the recorded values, your values and your reason. The timesheet is flagged for payroll review. — Static text
- Save changes — Button

#### S6g Edit travel log – changes entered – Light
- Cancel — Button
- Travel log — Static text
- Change the travel time or distance if either is wrong. Recorded by the app: 30 min and 11.6 mi. A reason is required. — Static text
- Travel time, 45 min — Text field
- Distance, 14.0 mi — Text field
- Reason · required, Accident on I-90, took the long way around — Text field
- Your scheduler and payroll see the recorded values, your values and your reason. The timesheet is flagged for payroll review. — Static text
- Save changes — Button

#### S6h Arrived – travel log edited – Light
- Cancel — Button
- Edit — Button
- Travel log — Static text
- You have arrived at Maple Elementary. Check your travel from your last assignment and edit it if needed. — Static text
- 45 min · edited, System recorded 30 min — Static text · one element — Reads label first, then value
- 14.0 mi · edited, System calculated 11.6 mi — Static text · one element — Reads label first, then value
- Accident on I-90, took the long way around, Reason for the changes — Static text · one element — Reads label first, then value
- Edits are flagged for payroll review. Your scheduler and payroll see the recorded and edited values and your reason. This information is added to your timesheet for the assignment you just finished automatically. — Static text
- Done — Button

#### S8c Start travel while uploading – confirm sheet – Light
- Cancel — Button
- Edit — Button
- Start travel — Static text
- Your photos keep uploading while you travel. Tap Edit to change the start address. — Static text
- 1 Redhawk Way, Naperville, IL, Edit · your current assignment — Static text · one element — Reads label first, then value
- 1428 Elm St, Naperville, IL, Home — Static text · one element — Reads label first, then value
- Choose map app — Button
- ≈ 6.4 mi, Approximate distance — Static text · one element — Reads label first, then value
- Distance is approximate. Your travel time is recorded when you arrive, and you can edit it. — Static text
- Start Travel — Button

#### S8d Traveling while uploading – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Confirm Arrival — Button
- Uploading 5 of 265 photos continues while you travel home. Tap Confirm Arrival when you get home. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### S8e Arrived – travel log sheet – Light
- Cancel — Button
- Edit — Button
- Travel log — Static text
- You have arrived home. Check your travel from your last assignment and edit it if needed. — Static text
- 30 min, Travel time · 11:20 – 11:46 AM, rounded up — Static text · one element — Reads label first, then value
- 6.4 mi, Distance between addresses — Static text · one element — Reads label first, then value
- This information is added to your timesheet for the assignment you just finished automatically. — Static text
- Done — Button

#### S7c Edit timesheet – current values – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Edit timesheet — Static text
- Correct any value that’s wrong. Payroll sees the original values, your changes and the reason. — Static text
- Photography time (hours), 3.5 — Text field
- Travel to assignment (hours), 0.75 — Text field
- Travel after assignment (hours), 0.75 — Text field
- Travel distance (miles), 33.2 — Text field
- Tolls ($), 4.50 — Text field
- Reason for the change (required), Describe what happened — Text field
- Save changes — Button

#### S7d Edit timesheet – changes entered – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Edit timesheet — Static text
- Correct any value that’s wrong. Payroll sees the original values, your changes and the reason. — Static text
- Photography time (hours), 3.5 — Text field
- Travel to assignment (hours), 0.75 — Text field
- Travel after assignment (hours), 0.75 — Text field
- Travel distance (miles), 36.0 — Text field
- Tolls ($), 4.50 — Text field
- Reason for the change (required), Train crossing and a longer route home — Text field
- Save changes — Button

#### S7e Timesheet sheet – edited – Light
- Cancel — Button
- Edit — Button
- Timesheet — Static text
- Review what was logged and add your travel after the assignment, any tolls and receipts, then submit. — Static text
- 7:02 – 7:28 AM · 45 min · edited, Travel to assignment · system recorded 30 min — Static text · one element — Reads label first, then value
- 7:30 – 11:00 AM · 3 h 30 min, Assignment time — Static text · one element — Reads label first, then value
- 45 min · edited, Travel after assignment · system recorded 41 min — Static text · one element — Reads label first, then value
- 36.0 mi · edited, Total travel distance · system calculated 33.2 mi — Static text · one element — Reads label first, then value
- Train crossing and a longer route home, Reason for the changes — Static text · one element — Reads label first, then value
- $4.50, Toll — Static text · one element — Reads label first, then value
- Add receipt, Parking or equipment · photo required — Static text · one element — Reads label first, then value
- Flagged for payroll review: you edited travel time or distance. Payroll sees the system values, your values and your reason. — Static text
- Submit Timesheet — Button

#### Add note – Notes (lead) – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Start Assignment — Button
- Details — Button
- Notes — Button
- Schedule — Button
- Add note — Button
- Casey Moreno · Scheduler — Static text
- Oct 3, 4:12 PM — Static text
- Park in the north lot and check in at the main office before setting up. The gym opens at 7:00 AM. Photograph each team at the east end of Field 2. The meeting location is marked on the property map below. — Static text
- Image: property map with the meeting location marked — Static text
- Jordan Ellis · Lead photographer — Static text
- Oct 4, 9:30 AM — Static text
- Cones and the backdrop will be at Field 2 by 7:15 AM. Teams arrive in schedule order, about every 30 minutes. — Static text
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### Add note – Sheet empty – Light
- Cancel — Button
- Add note — Static text
- Let schedulers and teammates know what to plan for at this location. — Static text
- Description (required) — Static text
- Describe what happened and what to plan for next time — Text field
- Save note — Button

#### Add note – Sheet filled – Light
- Cancel — Button
- Add note — Static text
- Let schedulers and teammates know what to plan for at this location. — Static text
- Description (required) — Static text
- Gym outlets on the north wall are dead, so bring an extension cord. The side entrance locks at 7:30 AM; use the main office door. — Text field
- Save note — Button

#### Add note – Notes with saved note – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Start Assignment — Button
- Details — Button
- Notes — Button
- Schedule — Button
- Add note — Button
- You · Lead photographer — Static text
- Oct 8, 8:05 AM — Static text
- Gym outlets on the north wall are dead, so bring an extension cord. The side entrance locks at 7:30 AM; use the main office door. — Static text
- Casey Moreno · Scheduler — Static text
- Oct 3, 4:12 PM — Static text
- Park in the north lot and check in at the main office before setting up. The gym opens at 7:00 AM. Photograph each team at the east end of Field 2. The meeting location is marked on the property map below. — Static text
- Image: property map with the meeting location marked — Static text
- Jordan Ellis · Lead photographer — Static text
- Oct 4, 9:30 AM — Static text
- Cones and the backdrop will be at Field 2 by 7:15 AM. Teams arrive in schedule order, about every 30 minutes. — Static text
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### Upload photos – Assignment ended – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Upload Photos — Button
- Photos are not uploaded yet. Upload them now, or submit your timesheet first. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### Upload photos – 1 Load card – Light
- Cancel — Button
- Load card — Static text
- Step 1 of 4 · Load card — Static text
- Connect your SD card adapter to your iPhone, then insert the card. — Static text
- SD card adapter, Connected — Static text · one element — Reads label first, then value
- SD card, 128 GB · 3 folders found — Static text · one element — Reads label first, then value
- Keep the adapter connected until the upload finishes. — Static text
- Continue — Button

#### Upload photos – 2 Select folder – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Select folder — Static text
- Step 2 of 4 · Select folder — Static text
- Choose the folder with this assignment’s photos. The newest folder is selected. — Static text
- 100EOS_R6, 265 photos · 2.4 GB — Static text · one element — Reads label first, then value
- 101EOS_R6, 12 photos · 108 MB — Static text · one element — Reads label first, then value
- MISC, 3 files · 4 MB — Static text · one element — Reads label first, then value
- Continue — Button

#### Upload photos – 3 Select photos – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Select photos — Static text
- Step 3 of 4 · Select photos — Static text
- 265 of 265 photos selected, 2.4 GB total · 100EOS_R6 — Static text · one element — Reads label first, then value
- All photos in this folder are selected. Tap a photo to deselect it. — Static text
- Continue with 265 photos — Button

#### Upload photos – 4 Review and upload – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Review & upload — Static text
- Step 4 of 4 · Review & upload — Static text
- Photos to upload, 265 photos · 2.4 GB — Static text · one element — Reads label first, then value
- Settings — Static text
- Category, Teams — Static text · one element — Reads label first, then value
- Background replacement — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Pre-filled from the client order. Tap a setting to change it if the shoot changed, for example if you moved between inside and outside. — Static text
- Upload 265 photos — Button

#### Upload photos – 4 Category menu – Light
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Review & upload — Static text
- Step 4 of 4 · Review & upload — Static text
- Photos to upload, 265 photos · 2.4 GB — Static text · one element — Reads label first, then value
- Settings — Static text
- Category, Teams — Static text · one element — Reads label first, then value
- Background replacement — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Composite Teams — Static text
- Individual — Static text
- Composite Background — Static text
- Pre-filled from the client order. Tap a setting to change it if the shoot changed, for example if you moved between inside and outside. — Static text
- Service — Static text
- Banner — Static text
- Power Poster — Static text
- Senior Parent Night — Static text
- Wall of Fame — Static text
- Poster — Static text
- Teams — Static text
- Upload 265 photos — Button

#### Upload photos – Uploading – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Uploading… 5 of 265 photos — Button
- Uploading… 5 of 265 photos. You can submit your timesheet while the upload runs. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### Upload photos – Photos uploaded – Light
- Lincoln High School, Thu, Oct 8 · 7:30 – 11:00 AM — Heading (navigation title)
- [More actions button]
- Sports Portraits — Static text
- Active — Static text
- Review & Submit Timesheet — Button
- Photos uploaded. Review and submit your timesheet. — Static text
- Details — Button
- Notes — Button
- Schedule — Button
- Assignment QR code — Static text
- Tap to enlarge and scan with the tablet — Static text
- Lincoln High School, Client — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Date — Static text · one element — Reads label first, then value
- 7:30 AM – 11:00 AM, Times — Static text · one element — Reads label first, then value
- 1 Redhawk Way, Naperville, IL 60540, Location · opens Maps — Static text · one element — Reads label first, then value
- Main Entrance, by the trophy case, Meeting location — Static text · one element — Reads label first, then value
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TO3c Cancel Time Off – action sheet (single day) – Light
- Cancel this Time Off? — Static text
- Your scheduler will be notified. You can cancel up to a day before. — Static text
- Cancel Time Off — Static text
- Keep Time Off — Static text

#### TO5 Time Off cancelled (single day) – Light
- Time Off, Fri, Oct 9 — Heading (navigation title)
- [More actions button]
- Cancelled — Static text
- Friday, Oct 9, 2026, Date — Static text · one element — Reads label first, then value
- All day, Time of day — Static text · one element — Reads label first, then value
- 8 hours, Total time off — Static text · one element — Reads label first, then value
- Thursday, Oct 1, 2026, Requested — Static text · one element — Reads label first, then value
- Friday, Oct 2, 2026, Approved — Static text · one element — Reads label first, then value
- Thursday, Oct 8, 2026, Cancelled — Static text · one element — Reads label first, then value
- You cancelled this request. Your scheduler has been notified, and this date no longer appears on your Schedule. — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button · Selected — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS4 Open entry – Light
- Open entry, Pending approval — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Edit — Button
- Saint Viator Lion’s Hockey Club, School Sports · Thu, Oct 8 — Static text · one element — Reads label first, then value
- 4.75 h, Photography time — Static text · one element — Reads label first, then value
- 0.50 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0.25 h, Travel after assignment — Static text · one element — Reads label first, then value
- 37 mi, Travel distance — Static text · one element — Reads label first, then value
- $0.00, Tolls — Static text · one element — Reads label first, then value
- Tap Edit to correct a value. Changes are sent for approval again. — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS7 Edit timesheet – Light
- Edit timesheet, Saint Viator Lion’s Hockey Club — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Correct any value that’s wrong. Photography time can’t be changed after you submit. Payroll sees the original values, your changes and the reason. — Static text
- Travel to assignment (hours), 0.5 — Text field
- Travel after assignment (hours), 0.25 — Text field
- Travel distance (miles), 37 — Text field
- Tolls ($), 0 — Text field
- Reason for the change (required), For example: the drive took longer because of a detour — Text field
- Save changes — Button

#### TS7 Edit timesheet – errors – Light
- Edit timesheet, Saint Viator Lion’s Hockey Club — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Travel to assignment (hours), 0.5 — Text field
- Travel after assignment (hours), 0.25 — Text field
- Travel distance (miles), Enter a number, 0 or more. — Text field
- Tolls ($), 0 — Text field
- Reason for the change (required), For example: the drive took longer because of a detour, Enter a reason for the change. — Text field
- Save changes — Button

#### TS2 Approved – Light
- Timesheets — Static text
- Open — Button
- Approved — Button
- Paid — Button
- Approved timesheets are locked until they are paid. — Static text
- Pay rates — Button
- Wed Oct 7 — Heading
- Maple Elementary, School Pictures · Chicago, IL
- 50 h · 22 mi — Button
- Approved — Static text
- Tue Oct 6 — Heading
- Lincoln High School, School Pictures · Chicago, IL
- 25 h · 18 mi — Button
- Approved — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS5 Approved entry – Light
- Approved entry, Approved Oct 9 — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Maple Elementary, School Pictures · Wed, Oct 7 — Static text · one element — Reads label first, then value
- 6.50 h, Photography time — Static text · one element — Reads label first, then value
- 0.25 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0.25 h, Travel after assignment — Static text · one element — Reads label first, then value
- 22 mi, Travel distance — Static text · one element — Reads label first, then value
- $0.00, Tolls — Static text · one element — Reads label first, then value
- Approved entries are locked. Contact your scheduler to request a change. — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS6 Paid entry – Elk Grove – Light
- Paid entry, Paid Oct 7 — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Elk Grove High School, School Pictures · Fri, Oct 2 — Static text · one element — Reads label first, then value
- 10.25 h, Photography time — Static text · one element — Reads label first, then value
- 0.75 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0.50 h, Travel after assignment — Static text · one element — Reads label first, then value
- 40 mi, Travel distance — Static text · one element — Reads label first, then value
- $4.80, Tolls — Static text · one element — Reads label first, then value
- In payment statement · Oct 7, Sep 28 – Oct 4 · PDF — Button
- PDF — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS6 Paid entry – St. Ignatius – Light
- Paid entry, Paid Oct 7 — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- St. Ignatius College Prep, School Sports · Thu, Oct 1 — Static text · one element — Reads label first, then value
- 3 h, Photography time — Static text · one element — Reads label first, then value
- 0.5 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0.5 h, Travel after assignment — Static text · one element — Reads label first, then value
- 14 mi, Travel distance — Static text · one element — Reads label first, then value
- $3.20, Tolls — Static text · one element — Reads label first, then value
- In payment statement · Oct 7, Sep 28 – Oct 4 · PDF — Button
- PDF — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS6 Paid entry – Townhall – Light
- Paid entry, Paid Oct 7 — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Townhall, Meeting · Thu, Oct 1 — Static text · one element — Reads label first, then value
- 0.75 h, Photography time — Static text · one element — Reads label first, then value
- 0 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0 h, Travel after assignment — Static text · one element — Reads label first, then value
- 0 mi, Travel distance — Static text · one element — Reads label first, then value
- $0.00, Tolls — Static text · one element — Reads label first, then value
- In payment statement · Oct 7, Sep 28 – Oct 4 · PDF — Button
- PDF — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS6 Paid entry – Rich Township – Light
- Paid entry, Paid Oct 7 — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Rich Township High School, School Sports · Thu, Oct 1 — Static text · one element — Reads label first, then value
- 5 h, Photography time — Static text · one element — Reads label first, then value
- 0.75 h, Travel to assignment — Static text · one element — Reads label first, then value
- 0.50 h, Travel after assignment — Static text · one element — Reads label first, then value
- 80 mi, Travel distance — Static text · one element — Reads label first, then value
- $9.60, Tolls — Static text · one element — Reads label first, then value
- In payment statement · Oct 7, Sep 28 – Oct 4 · PDF — Button
- PDF — Static text
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS3 Paid – year to date – Light
- Timesheets — Static text
- Open — Button
- Approved — Button
- Paid — Button
- Approved and paid timesheets can’t be changed. — Static text
- Year to date 􀆈 — Button
- Pay rates — Button
- Jan 1 – Oct 4 — Heading
- 71, Paid entries — Static text · one element — Reads label first, then value
- 548.5 h, Photography time — Static text · one element — Reads label first, then value
- 4,860 mi, Travel distance — Static text · one element — Reads label first, then value
- 92.25 h, Travel time — Static text · one element — Reads label first, then value
- $318.40, Tolls — Static text · one element — Reads label first, then value
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS3 Paid – last year – Light
- Timesheets — Static text
- Open — Button
- Approved — Button
- Paid — Button
- Approved and paid timesheets can’t be changed. — Static text
- Last year 􀆈 — Button
- Pay rates — Button
- Jan 1 – Dec 31, 2025 — Heading
- 104, Paid entries — Static text · one element — Reads label first, then value
- 812.25 h, Photography time — Static text · one element — Reads label first, then value
- 6,970 mi, Travel distance — Static text · one element — Reads label first, then value
- 131.5 h, Travel time — Static text · one element — Reads label first, then value
- $356.10, Tolls — Static text · one element — Reads label first, then value
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### TS8 Payment statement PDF – Light
- Payment statement, Sep 28 – Oct 4 · PDF — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Port4Ward · VIP Photography — Static text
- Payment statement — Static text
- Pay period Sep 28 – Oct 4 · Paid Oct 7 — Static text
- Photography time — Static text
- $760.00 — Static text
- 19 h × $40.00 — Static text
- Driving time — Static text
- $70.00 — Static text
- 3.5 h × $20.00 — Static text
- Mileage — Static text
- $93.80 — Static text
- 134 mi × $0.70 — Static text
- Tolls — Static text
- $17.60 — Static text
- 4 entries — Static text
- Total paid — Static text
- $941.40 — Static text
- Share or save PDF — Button
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button · Selected — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### A1b Account – Settings (scrolled) – Light
- Shown to your schedulers and team — Static text
- JE — Static text
- Update photo — Button
- Profile — Heading
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Account — Static text
- Event Photographer, Job title — Static text · one element — Reads label first, then value
- (312) 555-0148, Phone number — Static text · one element — Reads label first, then value
- jordan.ellis@example.com, Email — Static text · one element — Reads label first, then value
- 2418 N Lincoln Ave, Chicago, IL 60614, Address — Static text · one element — Reads label first, then value
- ••••••••••, Password — Static text · one element — Reads label first, then value
- App settings — Heading
- Notifications, Alerts and reminders — Static text · one element — Reads label first, then value
- Appearance, System default — Static text · one element — Reads label first, then value
- Show assignment icons, School and sports icons — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Sign out — Button
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button · Selected — Position: tab 4 of 4

#### A1c Appearance – Light
- Appearance — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- System default, Match your iPhone setting — Static text · one element — Reads label first, then value
- Light, Always use light — Static text · one element — Reads label first, then value
- Dark, Always use dark — Static text · one element — Reads label first, then value
- The choice applies to the whole app right away. — Static text

#### A2 Edit name – Light
- Name — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Shown to your schedulers and team. — Static text
- Name, Jordan Ellis — Text field
- Save — Button

#### A3 Edit job title – Light
- Job title — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Shown to your schedulers and team. — Static text
- Job title, Event Photographer — Text field
- Save — Button

#### A4 Edit phone number – Light
- Phone number — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- We’ll text a code to confirm a new number. — Static text
- Mobile phone, (312) 555-0148 — Text field
- Save — Button

#### A5 Edit email – Light
- Email — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- We’ll email a link to confirm a new address. — Static text
- Email, jordan.ellis@example.com — Text field
- Save — Button

#### A6 Edit address – Light
- Address — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Used as your starting point for travel and mileage. — Static text
- Home address, 2418 N Lincoln Ave, Chicago, IL 60614 — Text field
- Save — Button

#### A7 Change password – Light
- Change password — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Choose a new password you don’t use anywhere else. — Static text
- Current password, •••••••••••• — Text field
- New password, •••••••••••• — Text field
- Confirm new password, •••••••••••• — Text field
- At least 12 characters — Static text
- A number — Static text
- A symbol — Static text
- Update password — Button

#### A8 Password updated – Light
- Password updated — Static text
- You’ve been signed out on your other devices. Use your new password next time you sign in. — Static text
- Done — Button

#### A9 Update photo sheet – Light
- Profile photo — Static text
- Take photo — Static text
- Choose from library — Static text
- Remove photo — Static text
- Cancel — Static text

#### A10 Sign out confirmation – Light
- Sign out of VIP? — Static text
- To sign back in you’ll need your email, password and a text-message code. — Static text
- Cancel, Sign out — Button

#### A1d Notifications – Light
- Notifications — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Allow notifications — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- What to notify me about — Heading
- New or changed assignments, Schedule changes and new assignments — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Assignment starting soon, Before you need to travel — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Photo upload reminders, After you log End Assignment — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Timesheet approved, When time and mileage are approved — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Time off decisions, Approved or denied requests — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Notifications are sent only for your own assignments and requests. You can change this any time. — Static text

#### A1d Notifications – off in iPhone Settings – Light
- Notifications — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Notifications are off for VIP, You won’t get schedule changes or reminders. Turn notifications on in iPhone Settings. — Static text · one element — Reads label first, then value
- Open Settings — Button
- Allow notifications — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- What to notify me about — Heading
- New or changed assignments, Schedule changes and new assignments — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Assignment starting soon, Before you need to travel — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Photo upload reminders, After you log End Assignment — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Timesheet approved, When time and mileage are approved — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Time off decisions, Approved or denied requests — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Turn notifications on in iPhone Settings to choose what you’re notified about. — Static text

#### N1 Lock screen – Light
- Thursday, October 8, 9:41 — Static text (lock screen date and time)
- VIP, Schedule updated, Lincoln High School now starts at 7:30 AM, now — Notification · Button — Hint: Double-tap to open VIP
- VIP, Assignment starts soon, Maple Elementary starts at 1:00 PM, 12 minutes ago — Notification · Button — Hint: Double-tap to open VIP
- VIP, Upload your photos, Photos from Lincoln High School are ready to upload, 2 hours ago — Notification · Button — Hint: Double-tap to open VIP
- VIP, Timesheet approved, Your Oct 1 – Oct 7 timesheet was approved, 1 day ago — Notification · Button — Hint: Double-tap to open VIP

#### N2 In-app banner – Light
- VIP, Schedule updated, Lincoln High School now starts at 7:30 AM, now — Banner · Button — Announced automatically when it appears, then dismisses after a few seconds; Hint: Double-tap to open Schedule
- Schedule — Heading (navigation title)
- Upcoming — Button
- Past 5 days — Button
- Thu Oct 8 · Today — Heading
- 7:30 AM – 11:00 AM, Sports Portraits
Lincoln High School · Naperville — Static text · one element — Reads label first, then value
- Upload photos — Static text
- 1:00 PM – 4:00 PM, School Portraits
Maple Elementary · Aurora — Static text · one element — Reads label first, then value
- In progress — Static text
- Fri Oct 9 — Heading
- Time Off, All day · Approved — Static text · one element — Reads label first, then value
- Sat Oct 10 — Heading
- 8:00 AM – 12:00 PM, School Portraits
Riverside Elementary · Joliet — Static text · one element — Reads label first, then value
- Sun Oct 11 — Heading
- 8:00 AM – 12:00 PM, School Portraits
Riverside Elementary · Joliet — Static text · one element — Reads label first, then value
- Mon Oct 12 — Heading
- No assignments — Static text
- Tue Oct 13 — Heading
- No assignments — Static text
- Wed Oct 14 — Heading
- Time Off, All day · Approved — Static text · one element — Reads label first, then value
- Thu Oct 15 — Heading
- Time Off, All day · Approved — Static text · one element — Reads label first, then value
- Fri Oct 16 — Heading
- Time Off, All day · Approved — Static text · one element — Reads label first, then value
- Schedule — Tab · Button · Selected — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button — Position: tab 4 of 4

#### N3 Account – Notifications row – Light
- Shown to your schedulers and team — Static text
- JE — Static text
- Update photo — Button
- Profile — Heading
- [Team contacts: 5 buttons "Name, Role", value = phone number, hint "Calls Name"]
- Account — Static text
- Event Photographer, Job title — Static text · one element — Reads label first, then value
- (312) 555-0148, Phone number — Button
- jordan.ellis@example.com, Email — Static text · one element — Reads label first, then value
- 2418 N Lincoln Ave, Chicago, IL 60614, Address — Static text · one element — Reads label first, then value
- ••••••••••, Password — Button
- App settings — Heading
- Notifications, Alerts and reminders — Button
- Appearance, System default — Static text · one element — Reads label first, then value
- Show assignment icons, School and sports icons — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Sign out — Button
- Schedule — Tab · Button — Position: tab 1 of 4
- Time Off — Tab · Button — Position: tab 2 of 4
- Timesheets — Tab · Button — Position: tab 3 of 4
- Account — Tab · Button · Selected — Position: tab 4 of 4

#### N4 Notification settings – Light
- Notifications — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Allow notifications — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- What to notify me about — Heading
- New or changed assignments, Schedule changes and new assignments — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Assignment starting soon, Before you need to travel — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Photo upload reminders, After you log End Assignment — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Timesheet approved, When time and mileage are approved — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Time off decisions, Approved or denied requests — Toggle (switch) — Value: On; Hint: Double-tap to turn off
- Notifications are sent only for your own assignments and requests. You can change this any time. — Static text

#### N5 Notifications off in iPhone Settings – Light
- Notifications — Heading (navigation title)
- [Assignment header: Back, Previous assignment, Next assignment, Title heading]
- Notifications are off for VIP — Static text
- You won’t get schedule changes or reminders. Turn notifications on in iPhone Settings. — Static text
- Open Settings — Button
- Allow notifications — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- What to notify me about — Heading
- New or changed assignments, Schedule changes and new assignments — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Assignment starting soon, Before you need to travel — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Photo upload reminders, After you log End Assignment — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Timesheet approved, When time and mileage are approved — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Time off decisions, Approved or denied requests — Toggle (switch) — Value: Off; Hint: Double-tap to turn on
- Turn notifications on in iPhone Settings to choose what you’re notified about. — Static text

## Part 4 – High Contrast, Reduce Transparency, Dark

- Panels for High Contrast exist for S1, S4, S4a, N4, N5 and Account (Light HC and Dark HC; listed in Part 3 as "HC – …"). Their VoiceOver order is identical to the normal state; only color and borders differ.
- High Contrast: increase text and border contrast per `Display-Settings-Spec.md`; separators become opaque; do not rely on tints.
- Reduce Transparency: header and tab-bar blur becomes an opaque fill (already opaque on scrolled headers).
- Dark: same VoiceOver content as Light.

## Part 5 – Known gaps

- Dynamic Type and VoiceOver have not been tested on a device.
- Part 3 is generated and unreviewed except Notifications (A1d, A1d off, N1–N5). Sheets list the screen behind them; expose only the sheet.
- High Contrast covers only the screens in Part 4.
- Announcements in Part 1 are proposed behaviour, not yet in the PRD.
