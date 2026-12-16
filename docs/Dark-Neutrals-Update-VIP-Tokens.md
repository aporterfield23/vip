# VIP Dark-Mode Neutrals Update (approved Oct 5, 2026)

Status: DONE. Approved by Alan, merged to GitHub main (commit 6ae54ae, tokens/tokens.json Brand/Dark), pulled into Tokens Studio, and applied to the Figma library variables (Colors collection, Dark mode). Library published and accepted in the screens file; dark frames now resolve Background to #11182c.

## Why
The dark screens read as black or dark grey. The old dark neutrals were about 22% saturated at hue 214°. The brand navy (light mode, #202944) is hue 225° and 36% saturated. The new values use the brand hue and more saturation.

## Dark-mode values (changed)
| Token | Old dark | New dark |
|---|---|---|
| Background | #1d242d | #11182c |
| Surface | #1d242d | #11182c |
| Surface Raised | #212934 | #17203b |
| Surface Tertiary | #26303e | #1b2749 |
| Separator | #3a4454 | #2e3b60 |
| Navy | #9298a5 | #8993ae |

Light-mode values do not change. Text Primary (#ffffff), Text Secondary (#9ea0a4), Accent (#32ab7f) and On Accent are unchanged. (Accent has since become #278462 in both modes; see `tokens/tokens.json` for current values.)

## Contrast checks (WCAG)
- Text Primary on Background: about 17.6:1. On Surface Raised: about 16:1.
- Text Secondary on Background: 6.7:1. On Surface Raised: 6.1:1.
- Accent on Background: 6.1:1. On Surface Raised: 5.5:1 (for the old #32ab7f accent).
- Navy (dark) on Background: 5.8:1.
- Separator against Background is 1.6:1 and against Surface Raised 1.5:1. Separators are decorative; do not rely on them to carry meaning.

## How it was applied
- Tokens Studio (free tier, no themes) would export Brand/Dark as its own collection rather than the Dark mode of Colors, so the 5 Figma variables were edited directly to the same hex values. GitHub tokens.json remains the source of truth for code.
- Follow-up: keep Tokens Studio and Figma in step; a future Tokens Studio export should not be run with all sets enabled.
