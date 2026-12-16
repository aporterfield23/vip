# Library change requests (iOS 27 Builder / VIP tokens)

Changes the design file cannot make itself, because the variables and components live in a library. Each has a workaround in the file that should be removed once the library is fixed.

**Status note (December 16, 2026):** written November 6. Since then `Color.Brand.accentStrong` exists in the tokens (Light #006642, Dark #80ccb1) and the Figma screens use it for accent text and glyphs (requests 3 and 5 are partly met; confirm in the library). The library has still not been published with the December changes (Sheet Panel, Labelled Text Area, Text Area Compact, Type and Status None, Show Message, Assignment Header third action, glass-free Sheet Header Back).

## 1. Brand/On Accent should be white in Dark (opened November 6, 2026)

**Request:** In the Colors collection, set Brand/On Accent to #FFFFFF in the Dark mode (it is #000000 now).

**Why:**
- The primary button fill (Brand/Accent, #278462) is the same in Light and Dark. White text on it measures 4.60:1, which passes WCAG AA (4.5:1) for 17 pt text. Black on it measures about 4.5:1, a narrow pass.
- The demo already uses white in Dark. Light mode Figma uses white. Dark Figma was the odd one out.
- Alan prefers the white label.

**Check before changing:** Brand/On Accent is also used on some fills other than Brand/Accent. In Dark, about 60 labels on the Accents/Blue fill (the selected tab and its pill) use it too. White on that lighter green has not been measured and may fall below 4.5:1. If it does, either give those labels their own token or keep them black.

**Workaround now in the file:** 42 labels on the Prototype – Dark page, 16 on the Assignment Details page and 10 on the Proposal – Assignment header page have an explicit Light variable mode set on the label, so Brand/On Accent resolves to white. The token binding is kept. When the library is fixed, clear the override on those labels (set the label's variable mode back to Auto) so the file follows the token again.

**Related (found December 2026, `ios/IMPLEMENTATION-NOTES.md` decision 8):** in Dark with Increase Contrast, Accent becomes #6EC6A0 and OnAccent stays white (2.05:1, fails). OnAccent needs a dark value for that appearance.

## 2. Bordered button fill is too tinted for the accent text (opened November 6, 2026)

**Request:** The Button component (Style = Bordered) uses Fills/Tertiary at 12% in Light and 24% in Dark. Lower the Dark value to about 16% and the Light value to about 8%.

**Why:** Green label text on the tinted fill falls short of 4.5:1: about 4.2:1 on a card in Dark, and about 4.4:1 in Light. At 16% (Dark) the label measures 5.1:1 on the header and about 4.7:1 on a card. At 8% (Light) it measures 4.65:1. These are findings 6 and 20 in the heuristic evaluation.

**Workaround now in the file:** The two buttons on the Proposal page – future assignment frames have their fill opacity overridden (16% Dark, 8% Light). No other screens are changed.

## 3. Dark accent text on plain rows and icons (finding 20, open)

"Take photo" and "Choose from library" use #278462 text on the #17203B surface (3.49:1). No fill change fixes this. A lighter accent-text token for Dark, checked at 4.5:1 on every surface it sits on, is needed. The demo uses #80CCB1 in Dark (9.4:1 on the page) and #007E52 in Light (5.11:1 on white); the token set now carries this as `accentStrong` (Light #006642, Dark #80ccb1).

The same token is needed for icon glyphs (see request 5). The map and phone icons on the Assignment Details rows still use Brand/Accent (#278462, 3.83:1 on the Dark page), which passes the 3:1 minimum for icons but is dimmer than the demo.

No workaround in the file for the text rows yet.

## 4. Glass circle buttons have no solid or plain option (opened November 6, 2026)

**Request:** The round icon button (used for back, previous, next and More actions) always draws a translucent glass fill. Add a plain variant (glyph only, no fill) and a solid variant with a Dark fill that keeps a white glyph at 4.5:1 or better.

**Why:** In Dark the glass fill gave the More glyph only 3.57:1 (white on about #858792), and the fill was only 3.2–3.5:1 against the page on the other three. The design now uses plain glyphs for back, previous and next, and a solid #656875 circle for More (white glyph 5.97:1). See Design Decisions, change 9.

**Workaround now in the file:** On the 10 Proposal – Assignment header frames, the Fill + Shadow and Glass Effect layers inside the back, previous and next instances are hidden. On the 5 Dark frames, the More button's Fill + Shadow layer is overridden with a solid #656875. When the library has the variants, swap the instances and remove the overrides.

## 5. Accent colour on the back, previous and next glyphs is set by hand (opened November 6, 2026)

**Request:** Provide a Brand/Accent text/icon token (or Accent Strong) with a Light value of #007E52 and a Dark value of #80CCB1, as the demo uses, and bind the plain nav buttons to it.

**Why:** The file has no local color variable for it, and the library Brand/Accent is #278462 in both modes. The back, previous and next glyphs are the same colour as the demo, but by a raw fill, not a token.

**Workaround now in the file:** The glyph fills on back, previous and next in the 10 proposal frames are raw #007E52 (Light) and #80CCB1 (Dark), with no variable binding. Replace them with the token when it exists.
