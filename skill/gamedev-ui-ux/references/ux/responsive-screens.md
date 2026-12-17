# UX System: Multi-Screen Scaling, Aspect Ratios & Safe Areas

## 1. Resolution & Aspect Ratio Resilience
Design layouts using anchor constraints and proportional scaling — never hardcoded `1920x1080` pixel offsets:
- **16:9 Standard Desktop / Console**: Baseline reference layout (`1920x1080` / `2560x1440`), maintaining readable UI scale at 10-foot TV distance (`>= 18–22px` effective body floor on console/Deck).
- **21:9 & 32:9 Ultrawide**: Clamp core HUD margins to an inner **16:9 safe gameplay zone** (configurable HUD margin slider) so health and ammo never vanish into peripheral vision 1000px off-center. Full-bleed backdrops/scrims extend edge-to-edge.
- **Steam Deck / Handheld (`1280x800`, 7" display)**: Enforce crisp high-contrast numeric sizes (`>= 14px` body, `>= 22px` survival values) and generous slot legibility; eliminate microscopic `9px` decorative sub-labels.
- **Voxel / Pixel-Art Integer Scaling**: Snap UI containers, borders, and 9-slice sprites to exact integer scale factors (`1x`, `2x`, `3x`, `4x`) so 1px pixel bevels never shimmer or produce uneven sub-pixel lines.

## 2. Mobile & Touch Ergonomics
When targeting mobile/touchscreen platforms:
- **Safe Areas**: Respect hardware notches, rounded screen corners, and OS gesture home indicators (`env(safe-area-inset-*)` on web, native safe-area rect on Godot/mobile).
- **Thumb-Zone Anchoring**: Place high-frequency gameplay controls and primary confirm/cancel buttons in the lower-left and lower-right thumb arcs; place passive status/telemetry along the upper safe zone.
- **Touch Target Minimums**: Interactive controls >= `44x44` logical px (`48x48` recommended for combat actions) with >= `8px` separation between adjacent destructive/confirm actions.
- **No Hover-Only Information**: Never lock item stats or tooltips behind hover on touch devices — use tap-to-inspect with a rock-steady docked inspector panel.

## 3. Zero Layout Shift (CLS = 0)
- Reserve fixed slot dimensions, fixed tooltip/inspector anchor bounds, and `font-variant-numeric: tabular-nums` on every live counter (HP, ammo, timers, ping, coordinates) so rapidly changing digits never jitter horizontally.
