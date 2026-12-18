# UX System: HUD Hierarchy, Menu IA & FTUE

## 1. HUD Information Urgency Tiers
Assign every HUD element to a strict urgency tier before placing a single pixel:
- **Tier 1 — Survival (Always Glanceable, <150ms read time)**: Health/vitality, active ammo/energy, directional damage/threat indicator.
- **Tier 2 — Tactical (Contextually Visible / Adaptive)**: Ability cooldowns, objective waypoint, minimap/compass, squad vitals. Hide or recede during calm exploration; surface smoothly on combat or state change.
- **Tier 3 — Strategic (On-Demand Overlay Only)**: Full inventory, crafting, quest log, skill tree, world map. **Never leak Tier 3 panels into persistent HUD space.**

## 2. Dynamic Backdrop Readability
- Always validate HUD readability against BOTH bright daylight/explosion frames and dark cave frames.
- Protect critical HUD numerals and icons with whatever authored contrast mechanism fits THIS game's visual language (directional scrims, solid plates, diegetic housings, optical frames, or crisp outlines) so legibility never collapses when scene luminance spikes.
- Keep an intentional, unified typographic and visual system across all corners of the HUD.

## 3. Menu Information Architecture
- **Shallow Depth**: Maximum 3 levels deep (`Root -> Category -> Setting/Action`).
- **Fastest Common Action First**: Main menu defaults to `Continue` (if save exists) or `Play`; Pause menu defaults to `Resume`.
- **No Orphan Controls**: Never place random settings sliders on a root Pause menu when a `Settings` tab/screen exists. Group settings strictly under `Video`, `Audio`, `Controls`, `Accessibility`.
- **Compact World-Preserving Pause**: Keep the pause menu compact enough that players retain spatial grounding in the paused scene, with clear paused state (audio dampened, gameplay frozen, crisp visual separation).
- **Zero Redundant Chrome**: Omit permanent `[ESC] Back` or `[W/S] Move` footer banners when layout affordances are obvious, or integrate input prompts contextually onto the focused item only.

## 4. Onboarding / FTUE Without Text Walls
- Teach mechanics via **live interactive context** (diegetic highlight, single short verb + real bound key glyph, immediate reward on execution) — never multi-paragraph tutorial popups that freeze gameplay.
- Keep any necessary inline hint to **<= 6 words** and dismiss it automatically the instant the player performs the action.
