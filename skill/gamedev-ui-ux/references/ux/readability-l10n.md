# UX System: Readability, Accessibility & Localization

## 1. Contrast Over Live Dynamic Scenes
- Standard static contrast minimums (`>= 4.5:1` for body/labels, `>= 3:1` for large numerals and critical icons) MUST hold against **worst-case gameplay backdrops** (snow, bright sky, muzzle flash, fire VFX), not just dark mock backgrounds.
- Protect floating HUD text over shifting gameplay luminance using authored contrast backing native to the game's visual language (localized scrims, high-contrast outlines/shadows, solid plates, or diegetic frames) so numbers never wash out.
- Keep readable font sizes: avoid sub-`11px` micro-text in desktop UI and sub-`14px` text in handheld/console UI.

## 2. Colorblind-Safe Multi-Cue Signaling
Never rely on hue alone to communicate survival state, rarity, team affiliation, or craft affordability:
- **Rarity / Item Tier**: Combine rarity tint with distinct **shape/pip count/frame geometry** (e.g., 1–4 corner pips or distinct border weight + icon highlight) visible directly on the slot.
- **Danger / Low State**: Combine crimson alert shift with **pulsing border/icon cue, numeric emphasis, or segmented bar drop**.
- **Craft Affordability**: Pair dimmed/crimson shortage color with explicit `Have / Need` numeric fraction and clear checkmark/missing glyph.

## 3. Localization & Text Expansion Resilience
Games localized into Russian, German, French, or CJK break tightly hardcoded English layouts:
- **35–45% Expansion Headroom**: Buttons, tabs, card titles, and HUD labels must accommodate Russian/German strings (often 35%+ longer than English) without clipping, overlapping adjacent columns, or wrapping awkwardly onto 3 lines.
- **Flexible Containers Over Fixed Pixel Widths**: Size buttons and tabs to content with sensible min/max bounds; never rely on fixed-width ALL-CAPS strings packed edge-to-edge.
- **Font Script Coverage**: Verify chosen display and body fonts include complete Cyrillic/Latin Extended/CJK glyph sets (or define matched fallback metrics) so localized text never drops back to jarring system Arial/Times.
- **Icon-First Labeling**: Favor unmistakable icons + short nouns over multi-word sentences so translation expansion barely impacts HUD footprint.
