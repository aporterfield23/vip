# Display accessibility settings: Increase Contrast and Reduce Transparency

Status: spec for developers and designers, December 13, 2026. Companion to the VIP Design System doc. Figma shows the default appearance only (Light and Dark); the rules below say what changes when a person turns these settings on in iOS. Do not design separate screens for them.

## What iOS does for you, and what is custom

VIP builds on iOS 27 system components (toolbars, tab bars, sheets, alerts, menus, toggles, lists). The system already adapts those: Liquid Glass turns opaque under Reduce Transparency and gains borders under Increase Contrast. The work below applies only to **custom** pieces and to **VIP colour tokens**.

| Setting | SwiftUI environment value | Web (demo) |
|---|---|---|
| Increase Contrast | `@Environment(\.colorSchemeContrast) == .increased` (asset catalog "High Contrast" appearances switch automatically) | `prefers-contrast: more` |
| Reduce Transparency | `@Environment(\.accessibilityReduceTransparency)` | `prefers-reduced-transparency: reduce` |
| Differentiate Without Color | `@Environment(\.accessibilityDifferentiateWithoutColor)` | not exposed in browsers; keep a second cue always |
| Bold Text | `@Environment(\.legibilityWeight) == .bold` | none |

## 1. Increase Contrast

### Colour tokens (already in the repo; Figma has default values only)

| Token | Light | Light, Increase Contrast | Dark | Dark, Increase Contrast |
|---|---|---|---|---|
| accent (fills, tint) | #278462 | #015D42 | #278462 | #6EC6A0 |
| accent-strong (green text, glyphs) | #006642 | #02482E | #80CCB1 | #80CCB1 (already above 7:1) |
| on-accent (label on green) | #FFFFFF | #FFFFFF | #FFFFFF | #11182C |
| destructive | #C4121F | #950312 | #EB737D | #FEA2A6 |
| text-secondary | #4A4E57 | unchanged | #9EA0A4 | #C2C4C9 |
| success / warning / secondary / brand-navy | see tokens | stronger variants in `tokens.css` and `tokens-dark.css` | | |

Targets under Increase Contrast: 7:1 for text, 4.5:1 for icons and control edges. Values live in `tokens/tokens.json` and the `*.colorset` files ("High Contrast" slots); do not hand-pick.

### Component rules

| Component | Default appearance | With Increase Contrast |
|---|---|---|
| Segmented control | 1.5 pt `text-secondary` outline on the selected segment, semibold label | 1 pt outline on the track as well; selected outline becomes 2 pt `text-primary` |
| Toggle | ON track `accent`; OFF track gray #8E8E93 (3.3:1 on white); knob white | OFF track `text-secondary`; knob gets a 1 pt `text-primary` ring. Keep the I and O marks |
| Tab bar | glass; selected tab is a green pill with white label (4.6:1) | 1 pt `text-secondary` border; pill uses the stronger accent; label switches to `on-accent` |
| Round More button | glass circle | 1 pt `text-secondary` outline |
| Action Menu | glass panel | 1 pt `text-secondary` border |
| Cards, grouped rows | hairline separator (decorative) | separator becomes `text-secondary` at 40%; the card gets a visible edge |
| Tinted buttons (Can't attend, Report issue, Pay rates) | tinted fill with accent-strong label | stronger tint fill; label uses the Increase Contrast accent-strong |
| Status chips | dot and text | keep dot and text; text uses the stronger variants |

## 2. Reduce Transparency

Every translucent or blurred surface becomes opaque. Use tokens, never a new colour.

| Element | Default | Reduce Transparency fallback |
|---|---|---|
| Tab bar | Liquid Glass over content | `surface-raised` (opaque) + 1 pt `separator` border |
| Round More button | glass | Light: `surface-raised` + 1 pt `separator`; Dark: `background-tertiary` |
| Action Menu | glass panel | `surface-raised` + soft shadow + 1 pt `separator` |
| Collapsed toolbar and pinned segmented bar | 88% fill + blur | `background-secondary`, no blur |
| Upload progress pill | glass | `surface-raised` + 1 pt `separator` |
| Alerts, action sheets, system sheets | system material | system handles it; keep our custom row content opaque |
| Scroll edge effect | fade mask | system handles it |

Check after the fallback: text on the opaque surface still meets 4.5:1 (all VIP surface tokens do).

## 3. Differentiate Without Color

State is never carried by colour alone.

| State | Colour cue | Second cue |
|---|---|---|
| Selected segment | outline | semibold label |
| Selected tab | green pill | bold label, filled icon |
| Toggle on/off | green / gray | I and O marks inside the track, knob position |
| Assignment status | chip colour | status word in the chip, dot shape |
| Errors | red | message text and an icon |

## 4. Measurements behind this spec (Figma Light and Dark, December 13, 2026)

| Element | Result | Needs | Status |
|---|---|---|---|
| Toggle ON track vs card | Light 2.2:1 with system green; accent #278462 gives 4.6:1 | 3:1 | Fixed: ON uses accent |
| Toggle OFF track vs card | Light 2.1:1 (tertiary label at 40%); Dark 3.3:1 | 3:1 | Fixed: OFF uses #8E8E93 (3.3:1 Light, about 5:1 Dark) |
| Toggle knob vs track | Light 2.2:1, Dark 2.0:1 (white on bright green) | 3:1 | White on accent is 4.6:1; OFF knob 3.3:1 |
| Action Menu label vs glass | Light 18.9:1; Dark 13.6:1 | 4.5:1 | Passes (labels set to Normal blend in Dark) |
| More button glyph | Light 12.6:1; Dark 3.5:1 | 3:1 | Passes, Dark is close; rises with Increase Contrast |
| Tab bar unselected label | Light 16.6:1; Dark 14.4:1 | 4.5:1 | Passes |
| Tab bar selected label, Dark | 2.5:1 as rendered (blend mode lightened the pill) | 4.5:1 | Fixed in the library (Normal blend, 4.6:1) |
| Upload progress pill text | Light 13.3:1 | 4.5:1 | Passes |

Caveat: glass is translucent, so real contrast depends on what scrolls behind it. These numbers come from the Figma render over the screen content shown; the opaque fallbacks above are the guarantee.

## 5. Developer checklist

1. Run the app with Increase Contrast on, in Light and Dark. Every text and icon meets the Increase Contrast column above.
2. Run with Reduce Transparency on. No blur or see-through surface remains on any VIP screen.
3. Run with Differentiate Without Color on. Every state in section 3 is still distinguishable in greyscale.
4. Run with Bold Text on and the largest Dynamic Type sizes. Nothing clips.

## Increase Contrast: low-contrast text roles (added Dec 2026)

The Figma `Colors` collection now lifts the alpha and vibrant label tokens in the HC modes (they were identical to standard before):

| Token | Light HC | Dark HC | Contrast |
|---|---|---|---|
| Labels/Tertiary and Placeholder Text | #5D616A | #A3A7B0 | 5.6 to 6.2:1 (Light), 6.1 to 7.3:1 (Dark) |
| Labels/Quaternary (disabled, decorative) | #7F848F | #6B7080 | about 3.4:1 (Light), 3.6:1 (Dark) |
| Labels - Vibrant Secondary / Controls Secondary | #595959 | #B0B0B0 | text-grade |
| Labels - Vibrant Tertiary / Controls Tertiary | #707070 | #A0A0A0 | at least 4.5:1 on opaque fallback |
| Labels - Vibrant Quaternary | #8C8C8C | #707070 | 3:1 (decorative) |

Toggles in HC: knob gets a 1 pt Labels/Primary ring, the OFF track uses Labels/Secondary, and in Dark HC the knob is dark (Backgrounds/Primary) so it separates from the mint ON track. These are library variables (`Miscellaneous/Toggle Knob`, `Toggle Knob Ring`, `Toggle Off Track`).

In code, map the same roles to the Increase Contrast variants of the colour assets; the opaque vibrant values apply when Reduce Transparency is on.
