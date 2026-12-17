# VIP Photographer App: Developer Handshake

Status: design not yet approved or tagged (add a Git tag, e.g. `design-v1.0`, when it is signed off). Last updated December 16, 2026.

| Resource | Link |
|---|---|
| Clickable demo (Light and Dark, Jump menu) | https://vip-eta-six.vercel.app |
| Figma screens | https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs |
| Figma component library | https://www.figma.com/design/UKJs1nj5C7wh3un3tjd4wm |
| FigJam sitemap (every screen, boxes link to Figma) | https://www.figma.com/board/iXfLZYFm7MJKrpjausURbk |
| This repo | https://github.com/aporterfield23/vip |

## Start here

Read in this order. Everything is in this repo; you do not need Claude or Figma access to read the documents (you need Figma to inspect frames).

1. **`docs/README.md`**: index of every document and which one wins when two disagree.
2. **`docs/PRD-VIP-Photographer-App.md`**: what to build, with acceptance criteria. Section 14 lists every resource. Section 12 sets the phases.
3. **`docs/decisions/`**: design decisions 87–121 that change or supersede PRD text. They were merged into the PRD on December 16, 2026; the addenda keep the rationale. If a later decision disagrees with the PRD, the decision wins and the PRD needs fixing. Earlier decisions (1–86) are in `docs/Nav-and-Flow-Map-VIP-App.md`.
4. **`docs/Screen-Codes-Reference.md` and `docs/Sitemap-VIP-App.md`**: how screen codes (SC1, S4, TO3, TS3, A1d, SI1 …) map to Figma frames and demo screens.
5. **`web/component-specs.html`**: system components mapped to SwiftUI, custom component specs, shared patterns.
6. **`docs/accessibility-spec.md`** and **`docs/Display-Settings-Spec.md`**: VoiceOver, Dynamic Type, High Contrast, Reduce Transparency.
7. **`ios/IMPLEMENTATION-NOTES.md`**: SwiftUI notes for the Assignment Details header decisions and open checks.
8. **`docs/BACKEND-REQUIREMENTS.md`** and **`docs/VIP-backend-needs.xlsx`**: what the app needs from the backend.
9. **`docs/Developer-Handshake-Checklist.md`**: what is still open before you can start, and what is not designed.

## Scope

The app is a native photographer app for VIP (Visual Image Photography): Sign in and Register (invite only, SMS code), four tabs (Schedule, Time Off, Timesheets, Account), Assignment Details with the whole shoot-day journey, and sheets, menus and alerts. About 100 distinct screens, each in Light and Dark. Devices: iPhone 13 and later. Phase 1 is the core with all four tabs, push notifications, Time Off and an offline notice (no QR handoff, no photo upload, no lead notes); Phase 2 adds those. See PRD Section 12.

Open before you start (details in the checklist): Android scope is undecided; the Figma library is published and the screens are updated; minimum iOS is 27 (CI still type-checks for iOS 17 until the runner has an iOS 27 SDK); final screens are not yet marked "Ready for dev", and the Time Off screens still need the native date picker redrawn. Decided December 16 (decision 123): minimum iOS 27, distribution through MDM, Add note button 44 pt, Light accent-text #006642 approved. Decision 122: In progress chip uses Accent, native date picker, green VIP logo for app icon and launch screen, iPhone 13 and later, Time Off and Notifications in Phase 1, offline notice with "Last synced on …".

Where to find the final screen: every screen to build from is on the pages under the READY FOR DEV divider in Figma: Schedule, Assignment Details, Timesheets, Time Off, Account (including Account subpages and Notifications), Sign in, and App icon and launch screen. Use the screen code to find it; the sitemap links each code to its frame. The Prototype – Light and Dark pages are the clickable flow (they carry a screen counter and navigation triangles); do not build from them. Pages under REFERENCE (Proposal, Assignment Journey – states, Moved from Ready for dev) are history and overview, not for build.

## Design tokens
Generated from `tokens/tokens.json` by `npm install && npm run tokens` (Node 22+). Do not edit the generated files by hand.

- `ios/DesignSystem/Colors.swift`: `Color.Brand.*`. Colours iOS owns (backgrounds, label colours, separator) are references such as `Color(uiColor: .systemBackground)` and `Color.primary`, so they follow iOS in dark mode and future releases. Brand colours point to the asset catalog.
- `ios/Assets.xcassets`: brand-owned colours only, each with light, dark and Increase Contrast appearances (the stronger variants reach at least 7:1 against every background and surface; colours already at 7:1 keep their value). Add the folder to the app target (or merge its colorsets into the app's catalog).
- `ios/Assets.xcassets/AccentColor`: the app tint, with the same values as `Color.Brand.accent`. New Xcode projects already use the asset named AccentColor (build setting "Global Accent Color Name"), so controls, toggles and links pick up the brand colour with no extra code. Remove the template's own AccentColor if it has one.
- Every token build is checked on GitHub with Apple's tools: the Swift is type-checked for iOS 17 and the asset catalog is compiled (job `check-ios` in `.github/workflows/tokens.yml`). A green run means the generated files compile.
- `ios/DesignSystem/Typography.swift`: `Font.Brand.*` built on iOS text styles (`.body`, `.largeTitle` and so on), so Dynamic Type works. A custom brand font uses `Font.custom(_:size:relativeTo:)`. `Tracking.*` holds letter spacing; apply with `.tracking()`.
- `ios/DesignSystem/Spacing.swift`: `Spacing.*` and `Radius.*` in points, 1:1 with Figma.
- `ios/DesignSystem/kit-tokens.json`: manifest mapping each Figma token to its Swift expression and colorset, for syncing changes back to Figma.
- `ios-system-map.json` decides which tokens are system-owned. Edit it to move a token between system and brand.

## Fonts
Titles (Large Title, Title 1 to 3) use **Encode Sans**; everything else uses SF Pro, the system font, which needs no files.

- Font files are in `ios/Fonts/`, taken unmodified from the Encode Sans project (SIL Open Font License; keep `OFL.txt` with them):

  | File | Weight | PostScript name | Used by |
  |---|---|---|---|
  | `EncodeSans-Bold.ttf` | 700 | `EncodeSans-Bold` | Large Title, Title 1, Title 2 |
  | `EncodeSans-SemiBold.ttf` | 600 | `EncodeSans-SmBold` | Title 3 |
  | `EncodeSans-Regular.ttf` | 400 | `EncodeSans-Regular` | Not used by the tokens yet; included for app copy that needs it |

- Setup: drag the three `.ttf` files into Xcode with the app target ticked, then add them to Info.plist under "Fonts provided by application" (`UIAppFonts`):

  ```xml
  <key>UIAppFonts</key>
  <array>
      <string>EncodeSans-Bold.ttf</string>
      <string>EncodeSans-SemiBold.ttf</string>
      <string>EncodeSans-Regular.ttf</string>
  </array>
  ```

- `Typography.swift` asks for the family `"Encode Sans"` and sets the weight (`.bold`, `.semibold`), so iOS picks the matching file. Check a title on a device: if it shows in SF Pro, the font isn't registered (check the target membership and the Info.plist names). Don't rename the family token in Figma to fix it, because the website loads the font by that name.
- Dynamic Type still works: each style uses `relativeTo:` an iOS text style. Encode Sans is wide, so check long titles at the largest accessibility sizes.
- The website loads Encode Sans from Google Fonts (`web/src/fonts.css`), so these files are for the app only.
- Never bundle SF Pro; the generated code uses the system font for it.

## Website
The same tokens style a website. Everything is in `web/`:
- `web/src/tokens.css` and `web/src/tokens-dark.css`: CSS variables (`var(--color-accent)`, `var(--space-md)`, `var(--type-body-size)` and so on). Dark mode follows the visitor's system setting; set `data-mode="light"` or `data-mode="dark"` on any element to force a mode. Stronger colours apply automatically when the browser asks for more contrast.
- `web/src/fonts.css`: loads the brand fonts from Google Fonts. Font variables already include a system-font fallback; SF Pro is licensed for Apple platforms only, so the web uses the device's system font (SF on Apple devices).
- `web/tailwind.preset.js`: a Tailwind theme pointing at the CSS variables (Tailwind 3: `presets: [...]`; Tailwind 4: `@config`). Classes like `bg-accent`, `p-md`, `rounded-lg`, `font-display` and `text-body` switch with light, dark and contrast settings, so colour needs no `dark:` variants.
- Text sizes are fixed pixel values from the iOS default size; use them with responsive units if the site needs to scale.

## Screens and behaviour
Overview with screen counts and links to everything: `docs/App-Overview.md`.

Screen list and codes: `docs/Screen-Codes-Reference.md`. SwiftUI notes for the Assignment Details header decisions and their open checks: `ios/IMPLEMENTATION-NOTES.md`. Behaviour and acceptance criteria: the PRD.

When using the Figma MCP, link to one screen frame, not a section or page (a section can exceed 150k tokens). The sitemap links each screen code to a single frame.

## Accessibility
- Full VoiceOver, Dynamic Type and High Contrast spec: `docs/accessibility-spec.md` (Part 3 is generated and unreviewed except Notifications; VoiceOver and large Dynamic Type are untested).
- WCAG AA contrast checked in the Brand Token Spec
- Increase Contrast supported: brand colours switch to stronger variants (at least 7:1) automatically, in the app and on the web (prefers-contrast: more)
- 44x44 pt minimum tap targets

## Contact
Alan Porterfield (design and product owner)

## Component specs

See `web/component-specs.html` (https://vip-eta-six.vercel.app/component-specs.html): system components mapped to SwiftUI, full specs for the custom components, and shared patterns. Accessibility labels in it are proposed and untested until the iOS app is built.
