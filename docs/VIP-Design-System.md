# VIP App Design System

Reference for designing the VIP photo app (Visual Image Photography, vipis.com) for iOS. Every value here is live in the Figma file and the code repo. Use these tokens; never pick colors, sizes or spacing by eye.

## Where things live

| What | Where |
|---|---|
| Figma file (design source) | https://www.figma.com/design/JwPYZIyCV0DVkTjrR6EuCs (built on the iOS 27 Builder kit) |
| Code repo (token source of truth) | https://github.com/aporterfield23/vip (`tokens/tokens.json`) |
| Live web demo | https://vip-eta-six.vercel.app |
| Brand Token Spec (values + contrast checks) | https://claude.ai/artifact/WuPpMdpEbdxHoN3peaR9wB |

How a change flows: edit the Brand Token Spec or Tokens Studio in Figma, push `tokens/tokens.json`, and GitHub rebuilds the Swift files, color sets, CSS and Tailwind theme, checks that they compile, and Vercel redeploys. Always pull in Tokens Studio before pushing.

## Brand

- Personality: a photography studio. Clean, calm, confident; the photos are the hero, the UI stays quiet.
- Primary color: VIP Green. Brand dark: VIP Navy. Supporting: VIP Teal, VIP Light Green.
- Fonts: **Encode Sans** for titles (Large Title, Title 1 to 3); **SF Pro** (system font) for everything else.

## Color tokens

Figma variable names are in the Colors collection under `Brand/`. Swift: `Color.Brand.<name>`. CSS: `var(--color-<token>)`.

### Brand colors

| Token | Swift | Light | Dark | Use |
|---|---|---|---|---|
| accent | `accent` | #278462 | #278462 | VIP Green. App tint: fills (buttons, toggles, selection) and icons. Not for text in Dark (see rule 4) |
| accent-strong | `accentStrong` | #006642 | #80CCB1 | Green text and glyphs on the page, links, pressed states (at least 6.3:1 in Light, 7.8:1 in Dark) |
| on-accent | `onAccent` | #FFFFFF | #FFFFFF | Text and icons on green fills (4.60:1 in both modes, a narrow pass). Increase Contrast, Dark only: #11182C |
| brand-navy | `brandNavy` | #202944 | #8993AE | Headers, brand accents |
| secondary | `secondary` | #397874 | #62A39E | VIP Teal: secondary actions, tags |
| success | `success` | #41794F | #5AA86E | Confirmations |
| warning | `warning` | #B25000 | #FFB340 | Warnings |
| destructive | `destructive` | #C4121F | #EB737D | Errors in custom UI (system delete buttons stay iOS red). Light darkened from #DA1528 on Dec 13, 2026 so red text on tinted buttons reaches 4.5:1 |

### Neutrals (VIP's own, from vipis.com)

| Token | Swift | Light | Dark | Use |
|---|---|---|---|---|
| background | `background` | #FFFFFF | #11182C | Screen background |
| background-secondary | `backgroundSecondary` | #F2F3F5 | #17203B | Second level |
| background-tertiary | `backgroundTertiary` | #FFFFFF | #1B2749 | Third level |
| surface | `surface` | #F2F3F5 | #11182C | Grouped background behind lists and cards |
| surface-raised | `surfaceRaised` | #FFFFFF | #17203B | Cards and list rows |
| surface-tertiary | `surfaceTertiary` | #F2F3F5 | #1B2749 | Content inside cards |
| text-primary | `textPrimary` | #202944 | #FFFFFF | Titles and body (VIP Navy in light) |
| text-secondary | `textSecondary` | #4A4E57 | #9EA0A4 | Captions, metadata |
| separator | `separator` | #E2E2E2 | #2E3B60 | Dividers. Decorative (about 1.5:1 in Dark); never the only cue. Increase Contrast: #848998 Light, #7D8392 Dark (about 3.5:1 and 4.2:1; same as field-border) |
| field-fill | `fieldFill` | #FFFFFF | #273049 | Fill of text fields and code boxes (added to the repo December 17, 2026; was in Figma only) |
| field-border | `fieldBorder` | #848998 | #7D8392 | Resting border of text fields and code boxes, at least 3:1 against the field and the page (WCAG 1.4.11) |

The kit's own background, label and separator variables (Backgrounds/*, Labels/Primary, Labels/Secondary, Separators/*) point at these, so kit components pick them up automatically. Dark mode is navy-tinted (the brand hue, 225°), not black or grey. The values changed on October 5, 2026; the old dark neutrals (#1D242D and similar) are retired.

### Increase Contrast

Every brand color has a stronger variant (at least 7:1) that iOS and browsers switch to automatically; colours already at 7:1 keep their value. Do not design separate high-contrast screens. Example: accent becomes #015D42 (Light) / #6EC6A0 (Dark).

Text on a green fill follows the fill. In Light, on-accent stays white (7.97:1 on #015D42). In Dark the stronger fill is lighter, so on-accent switches to #11182C (8.61:1); white there would be 2.05:1. The token build (`sd.config.mjs`) does this automatically for any `on-` token.

## Typography

Dynamic Type text styles only; never fixed point sizes. Swift: `Font.Brand.<style>`. Figma text styles: `iOS/<Style>/Regular|Emphasized`.

| Style | Size / line (pt, default text size) | Font | Weight |
|---|---|---|---|
| Large Title | 34 / 41 | Encode Sans | Bold |
| Title 1 | 28 / 34 | Encode Sans | Bold |
| Title 2 | 22 / 28 | Encode Sans | Bold |
| Title 3 | 20 / 25 | Encode Sans | SemiBold |
| Headline | 17 / 22 | SF Pro | Semibold |
| Body | 17 / 22 | SF Pro | Regular |
| Callout | 16 / 21 | SF Pro | Regular |
| Subheadline | 15 / 20 | SF Pro | Regular |
| Footnote | 13 / 18 | SF Pro | Regular |
| Caption | 12 / 16 | SF Pro | Regular |

Check long Encode Sans titles at the largest accessibility text sizes (Typography collection modes AX1 to AX5); wide letterforms can wrap.

## Spacing and radius (points)

| Spacing | none 0 | xxs 2 | xs 4 | s 8 | m 12 | l 16 | xl 24 | xxl 32 | xxxl 48 |
|---|---|---|---|---|---|---|---|---|---|

| Radius | none 0 | xs 5 | s 8 | m 12 | l 16 | bubble 18 | xl 20 | xxl 26 | sheet 38 | full |
|---|---|---|---|---|---|---|---|---|---|---|

One scale, three places: Figma `Layout` collection (source), Figma `Brand` `space/*` and `radius/*` (aliases to Layout), and code (`--space-l`, `Spacing.l`, `Radius.sheet`). Names changed in Dec 2026: the old `md` (16) is now `l`, `lg` (24) is `xl`, `xl` (32) is `xxl`; radius `lg` (20) is `xl`. Do not reuse the old names.

Standard screen margin: l (16). Nested corners: inner radius = outer radius minus padding.

## Rules that keep designs accurate and accessible

1. **Use components, not drawings.** Build screens from iOS 27 Builder components (toolbars, tab bars, lists, sheets, buttons). Don't detach them; their descriptions name the SwiftUI API the developer will use.
2. **Buttons on green:** labels use on-accent, which is white in Light and in Dark (4.60:1 on the Dark green is a narrow pass). Both Bordered Prominent and Glass Prominent buttons are VIP Green. Do not hand-colour labels black in Dark.
3. **System accents map to brand:** in the library, `Accents/Red`, `Green` and `Orange` now alias Brand Destructive, Success and Warning, so Builder components that use them stay on brand. `Labels/Link` and `Sidebar Text - Selected` alias Accent Strong. Because link text is now green, text-only links (no container) are underlined: 1 pt, 3 pt offset, in the demo (`.link`, body `.btn.plain`). Bordered and tinted buttons already have a shape cue, and toolbar or sheet-bar actions (Cancel, Done) follow iOS convention and are not underlined. In Figma every accent text control on the Ready-for-dev screens is a Bordered button or a toolbar action, so no screen needed the underline; apply it to a Plain button label when one is used as an inline link (for example Welcome and Sign in, which are not designed yet). Yellow, Pink, Purple and Indigo remain only for Builder chart and row-tile components; do not use them on VIP screens.
4. **Contrast targets (WCAG AA):** 4.5:1 for text, 3:1 for icons and large text. Every token meets its target for its role on every VIP background and surface in both modes, with one limit: **Dark accent (#278462) is a fill and icon colour only**. On Dark surfaces it measures 3.18 to 3.83:1, which passes for icons and graphics but not for text. Green text and glyphs that carry meaning on the page use accent-strong in Dark (and in Light, where accent is 4.61 to 5.11:1 and also passes). If a new color is needed, add it as a token and check it against every background and surface value in both modes.
5. **Appearance is a variable mode.** Set Light or Dark on the frame; never duplicate screens with recolored layers.
6. **Photos first.** Prefer full-bleed imagery, neutral surfaces around it, and green reserved for the primary action on a screen.
7. **Colour comes from tokens, not hand-set fills.** Several Figma changes are overrides on single frames (for example the translucent fills on bordered buttons and the round More button fill in Dark). Do not copy them into code; the native fix is a token or a system style. Keep a list of overrides and request token changes in the Library change requests doc.
8. **Layer names:** name roles (BG, Title, Subtitle, Icon, Image, Buttons, Content), not "Frame 427".

## For a developer or a website

- iOS: `ios/DesignSystem/*.swift` and `ios/Assets.xcassets` from the repo (AccentColor is the app tint). Encode Sans font files must be bundled. See `HANDSHAKE.md`.
- Web: `web/src/fonts.css`, `tokens.css`, `tokens-dark.css` (follows system dark mode) and `web/tailwind.preset.js`.
