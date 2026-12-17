---
name: gamedev-ui-ux-v30
description: Frozen snapshot of Skill v3.0 for blind A/B benchmarking.
---

# Gamedev UX & UI Craft (Anti-Slop Core v3.0)

Build interfaces that feel unmistakably handcrafted for a real game — bold, tactile, breathable, and cohesive across every screen — never a SaaS dashboard, never a dark-gray monospace box with accent stripes, and never an overcrowded control panel.

## 1. Non-Negotiable Anti-Slop Laws
- **No SaaS/Tailwind defaults**: No Inter/Roboto/Poppins, no `999px` pill buttons, no raw emojis as icons.
- **No glassmorphism**: Strictly `0px` `backdrop-filter: blur`.
- **No neon cyber-slop**: No purple-cyan gradients, no bloom/glow halos, no eye-bleeding full-area saturated red slabs.
- **No decorative AI punctuation**: No `·` middle-dot concatenation or `//` double slashes in UI copy.
- **No static accent stripes & dark-box clones**: Never decorate idle panels, tooltips, server rows, or cards with flat `#111317` rectangles + colored `border-left`/`border-top` stripes + fake `BUILD 0.94`/`ONLINE`/`SECTOR 04` kickers.
- **No rubber-stamp sticker badges or cheesy slam animations**: Ban rectangular/tilted sticker stamps (`CLAIMED`, `RECIPE`, `ARMED`, `EQUIPPED`). Express state organically via surface craft, iconography, and subtle dimming.
- **No unprompted micro-copy, dead affordances, or harsh synth oscillator beeps**.
- **Strict Anti-Clutter Budget (`<= 2` Focal Zones, Cut 30% Before Shipping)**: Cap list rows to `<= 3` scannable data points, avoid redundant preview boxes.
- **Typographic Family Unity Across EVERY Screen**: Main menu, settings, controls, tooltips, and counters share one coherent typographic DNA (max 2 closely related faces).
- **Organic World Authenticity & No Style Cliff**: Avoid robotic symmetrical CSS over-polish; secondary sections and tooltips must inherit the primary frame's material craft.

## 2. Core Game UX Laws
- **Affordance Honesty & Zero Duplicate Controls**: Never style a static brand title like a clickable tab; never ship duplicate buttons for one action.
- **Zero Mid-Interaction Row Teleportation**: Never immediately re-sort a row out from under the cursor on Favorite/Pin/Toggle; update state in place.
- **Direct Manipulation & Idempotent Utility Controls**: Pointer Drag-and-Drop + `Shift+Click` quick-transfer; idempotent multi-mode `Sort` animating only moved slots; direct slot-level rarity & durability; non-jumping tooltips.
- **Physical Tactility & Snappy Timing**: `85–120ms` ease-out control response (`cubic-bezier(0.2, 0.9, 0.3, 1)`), decisive hover shift, clear `:active` press detent (`scale(0.975)`), `160–240ms` smooth view transitions. Full KBM/gamepad parity (`W/S`/`Arrows`/`Enter`/`Esc`/`Tab`).
