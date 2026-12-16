# PRD Addendum — Add Note and SD Card Upload Journeys

**Author:** Alan Porterfield, drafted with Claude
**Status:** Draft, October 7, 2026 (Add note revised October 8, 2026: issue tags removed). Later changes: decision 117 (December 15) changed the Add note field label to "Description (required)" and the button to "Save note"; decision 116 puts the Add note button at the top of the Notes tab.
**Amends:** PRD 8.8 (Photo Upload via SDK Chip Adapter) and 8.10 (Lead Photographer Notes). The four-step Upload photos flow below is NOT yet in the PRD body; this addendum is its only written spec.
**Figma:** screens file, Prototype pages, flows "Add note" and "Upload photos" (Light and Dark).

---

## 1. Add note (lead photographer) — amends 8.10, P1

**Why:** Lead photographers record information so colleagues are aware and can plan better for future assignments at the same location.

**Entry:** Assignment Details → Notes segment → "Add note" (lead photographers only; other photographers see notes read-only).

**Add note sheet** (Cancel at top left, title "Add note"):
- **Description:** freeform multi-line field.
- **Save note:** the single green primary on the sheet, pinned to the bottom. Disabled until a description is entered.
- Saving closes the sheet. The note appears at the top of the Notes segment, attributed to the lead and timestamped.
- **No issue tags.** The earlier Equipment issue and Location issue tags were removed (October 8). Equipment problems are now reported through Report issue → Equipment issue (PRD 8.9), which notifies the equipment coordinator. Add note is for information to plan around, not for reporting problems.

**Acceptance criteria**
- [ ] Only lead photographers see Add note.
- [ ] Save note is disabled until the description has text.
- [ ] A saved note shows author, role, timestamp and description, newest first.
- [ ] Schedulers and account managers can see the description (see 8.10).

**Open questions:** Are tags needed later (for example Access, Safety, Power) now that equipment issues have their own flow? Is a note editable after saving? Photos on notes remain an open question in the PRD.

## 2. SD card upload — amends 8.8, P0 (phase 2 with SDK adapter)

**Why:** The photographer must supply the photos and also verify the upload settings, which are smart-defaulted from the client order but sometimes change on the day (for example an assignment moves from inside to outside).

**Entry:** Upload Photos primary button on Assignment Details (after End Assignment, or from Past 5 days). The flow opens as one full-height sheet; steps push inside it with a Back button and a "Step n of 4" indicator. Cancel is shown on step 1 only.

| Step | Screen | What the photographer does |
|---|---|---|
| 1 | Load card | Connect the SD card adapter and insert the card. The app shows adapter and card status (for example "128 GB · 3 folders found"). Continue |
| 2 | Select folder | Pick the folder with this assignment's photos. The newest folder is preselected; each shows photo count and size. Continue |
| 3 | Select photos | All photos in the folder are selected by default. Shows "265 of 265 photos selected" and total size when available; individual photos can be deselected. Continue with N photos |
| 4 | Review & upload | Confirms the photo count and size, then the settings below. Upload N photos (single green primary) |

**Settings on step 4 (smart-defaulted from the client order, always editable):**
- **Category:** Composite Teams, Individual, Composite Background, Service, Banner, Power Poster, Senior Parent Night, Wall of Fame, Poster, Teams. Opens an iOS menu. Defaults to the category on the client order.
- **Background replacement:** on or off (switch). Defaults to the setting on the client order. A note reminds the photographer to update it if the shoot moved between inside and outside.

**While uploading:** the Upload Photos button and the upload status bar read "Uploading… 5 of 265 photos", counting up until it reaches the total. The photographer can leave the sheet, submit the timesheet and use other tabs. A failure follows the existing "Upload failed" behavior in 8.8.

**Acceptance criteria**
- [ ] The app counts the photos in the selected folder (and shows total size when available) before upload starts.
- [ ] Category and Background replacement are prefilled from the client order and can be changed before upload.
- [ ] The photo count shown on step 4 matches the number selected on step 3.
- [ ] The progress label shows "Uploading… X of N photos" and X increases until it equals N.
- [ ] The timesheet can still be submitted during the upload (8.8).
- [ ] Changed settings are saved with the assignment and sent with the photos.

**Open questions:** Which Category values apply to School assignments? Does a changed setting notify the scheduler or production? Can the photographer upload from more than one folder? What if the card has no matching folder? What happens when the adapter disconnects mid-upload (resume behavior is in 8.8)? Is the date range of files used to suggest the folder?
