---
name: gamedev-ui-ux
description: >-
  Anti-slop Game UX & UI design and implementation skill for any game engine
  (Web/Canvas/WebGL/React, Godot, Custom Rust/C++/ImGui/Bevy, Horizon Minecraft-on-Rust)
  and gamedev websites (game/studio landing pages, launchers, server hubs, devlogs, wikis/codices).
  Trigger whenever designing, coding, styling, reviewing, or refactoring HUDs, menus,
  inventories, tooltips, crafting/forging screens, dialogue/shops, pause/settings flows,
  server browsers, mod/pack managers, game launchers, or game/studio sites.
---

# Gamedev UX & UI Craft (Anti-Slop Core v5.1)

Build interfaces that feel **unmistakably handcrafted for THIS specific game** — bold, tactile, breathable, and alive — NEVER a SaaS web app and NEVER one of the 4 repetitive AI visual monocultures.

## 1. Step 0 — First-Principles Art Direction (Zero Presets, Zero AI Monocultures)

Never pick a style from a canned preset list and never recycle a house CSS template across different games. Before writing a single line of style or layout code, think like a human game art director and **invent a fresh visual identity directly from THIS game's world, era, lighting, and physical artifacts**:

1. **Physical World Anchor (Diegetic Craft Over Flat CSS Boxes)**: What tangible material or physical structure belongs to this world (machined hull steel & porthole bezels, painted timber, glazed celadon stoneware, etched glass optics, silk/vellum, stamped aerospace aluminum, carved bone, etc.)? Let that determine how surfaces, edges, and depth are physically built — **never falling back to plain `rgba()` rectangular badges or white rounded web-app cards**.
2. **Deliberate Polarity & Original Palette**: Choose light, dark, or richly atmospheric polarity strictly for this game's mood and biome. Build a cohesive palette (ground, surface, ink, muted, and 1–2 earned accents) from scratch — **never reusing canned swatches**.
3. **Unified Typographic Voice**: Select a typographic voice whose era, proportions, and stroke character genuinely fit the world, and keep **strict typographic DNA unity** across Main Menu, Settings, Controls, Tooltips, Modals, and numeric counters (max 2 closely related faces — never dropping into an unrelated office sans in Settings or Tooltips).
4. **Focal Art Dominance**: Dedicate **45–55% of the viewport** to bespoke world artwork, character/object silhouette, or living environment that reacts naturally to player focus and action.

### Explicitly Reject All 5 Repetitive LLM Visual Monocultures
Never let your design drift into ANY of these default AI clichés:
1. **Cyber-Neon Glass Slop**: Dark navy + purple/cyan gradients + `backdrop-filter: blur` + `Inter`/`Roboto`/`Poppins` + `999px` pills.
2. **Tactical Dark-Box Mono Slop**: Flat dark charcoal boxes + `1px` gray border + colored side-stripe + `//` / `·` metadata + fake `BUILD 0.9` / `SECTOR 04` / `ONLINE` eyebrows.
3. **Muddy Coffee-Shop Slop**: Dark espresso brown + dull amber-gold + `Fraunces`/`Crimson Pro`.
4. **Beige-Terracotta Neobrutalist Slop**: Warm cream/beige paper + terracotta orange-red + marigold yellow + thick `3px` black borders + `4px 4px 0` comic boxes stamped onto every panel and button.
5. **Light-Mode SaaS / Wellness-App Slop**: Pure white `#ffffff` rounded cards (`border-radius: 6–12px`) + soft pastel backgrounds + thin `1px` muted borders + gentle CSS drop shadows (`0 4–14px rgba(...)`) + tiny rounded filter chips that look like Notion, a skincare store, or a meditation app instead of a video game.

## 2. Non-Negotiable Anti-Slop Laws

Breaking any rule below is an immediate failure:
1. **No SaaS, E-Commerce, or Cyber-Neon Defaults**: No `Inter`/`Roboto`/`Poppins`, no `999px` pill buttons, no Shopify promo chips (`20% OFF`, `SALE`, `HOT` — show shop discounts via struck-through base price -> reduced price), no raw emojis (`🔥`, `⚔️`), **strictly `0px` `backdrop-filter: blur`**, no neon glow halos, no mushy oversized web drop shadows (`0 24px 50px rgba(...)`).
2. **No Decorative AI Punctuation**: NEVER concatenate metadata with middle dots (`·`) or decorative double slashes (`//`) in headings, HUD labels, cards, or footers.
3. **No Static Accent Stripes & No Rubber-Stamp Badges**: Ban flat boxes with `border-left`/`border-top` colored stripes on panels, tooltips, or idle rows; ban tilted/boxed sticker stamps (`CLAIMED`, `RECIPE`, `ARMED`, `EQUIPPED`) and cheesy stamp-slam animations; express states organically through surface illumination, iconography, and quiet dimming of unselected items.
4. **No Fake Chrome or Harsh Synth Beeps**: Ban unsolicited corner status pills (`ONLINE`, `BUILD 0.x`), redundant bottom keybind strips, walls of text, unwired hotkey hints, and raw `createOscillator()` buzzing browser beeps.
5. **Strict Anti-Clutter & Anti-Widget-Hoarding Budget (`<= 2` Focal Zones, Cut 30% Before Shipping)**:
   - Never crowd 3 heavy columns or pack Overview + Devlog + Press Kit into one cluttered viewport.
   - **Never hoard unsolicited sub-chrome inside a sidebar or panel** (do NOT stack unrequested filter pill bars + scrolling 15-tile mini-grids + detail footers + nested double-bordered plaques + lore paragraphs into one narrow column!).
   - Give the living focal artwork / world stage **45–55% breathing room**. Cap list rows to `<= 3` scannable data points.
6. **Clean View Architecture & Coupled State Integrity**:
   - Articles, Devlogs, and Deploy summaries MUST open in a **dedicated clean full-view page/reader overlay** with clear `← Back` navigation — NEVER squeezed inline inside a card grid.
   - Switching a global context (e.g., Game/District A <-> B on a site) MUST coherently update ALL coupled sections (Hero, palette, Devlog entries/filter, Press Kit facts & swatches).

## 3. Core Game UX & Tactility Laws

1. **Snappy Arcade Tactility & Reactive Stage Choreography**:
   - Interactive controls: crisp **`85–115ms`** deceleration (`cubic-bezier(0.2, 0.9, 0.3, 1)`), decisive physical hover/focus displacement (`3–8px` shift or elevation tailored to the chosen paradigm), unmistakable `:active` press detent, and subtle `140ms` whole-stage micro-impulse on major confirms (`Deploy`, `Infuse`, `Buy`, `Launch`).
   - View transitions (`Menu <-> Loadout`, `Talk <-> Trade`, `Pause`): smooth **`170–230ms`** interruptible stage choreography where backdrop geometry, lighting, and centerpiece respond in sync.
2. **Affordance Honesty, Exact Hitboxes & Zero Duplicate Controls**: Never style a static logo/brand like a clickable tab; never ship duplicate buttons for one action (`Rotate` + `SE/SW View`); only make canvas/model parts clickable with exact projected hit bounds + clear hover outline highlight.
3. **Zero Mid-Interaction Row Teleportation**: Never immediately re-sort or teleport a row out from under the cursor when toggling Favorite, Pin, or Enable — update state **in place**; re-order only on explicit Sort, filter switch, or tab re-entry.
4. **Direct Manipulation & Idempotent Utility Controls**: Inventories, forges, and pack lists MUST use native pointer **Drag-and-Drop** + **`Shift+Click`** quick-transfer (single click strictly selects/inspects). Utility controls (`Sort`) cycle clear modes idempotently and NEVER re-flash unchanged slots. Show rarity, durability, and equipped/enchanted state directly on slots/cards; anchor non-jumping tooltips in the parent window's exact material language.
5. **Readability Over Live Gameplay & Input Parity**: Protect floating HUD numbers over daylight/bright gameplay via localized scrims or solid contrast backing; support full mouse + keyboard (`W/S`/`Arrows`/`Enter`/`Esc`/`Tab`) + controller parity with hover-to-focus sync and complete cohesive sub-flows (`Settings`, `Controls`, `Title`).

## 4. Workflow & Progressive Disclosure Routing

1. **Execute Step 0**: Derive an original world-native visual direction from first principles (physical material anchor, light/dark polarity, fresh palette, unified typographic voice — with zero preset templates and zero drift into any of the 4 AI monocultures).
2. **Load ONLY Relevant Reference Modules** from `references/`:
   - **Calibrated Taste Profile**: [references/taste-profile.md](references/taste-profile.md)
   - **Archetypes**: [tactical-scifi.md](references/archetypes/tactical-scifi.md), [voxel-sandbox.md](references/archetypes/voxel-sandbox.md), [fantasy-rpg.md](references/archetypes/fantasy-rpg.md), [stylized-indie.md](references/archetypes/stylized-indie.md), [gamedev-web.md](references/archetypes/gamedev-web.md)
   - **UX Systems**: [hud-ia.md](references/ux/hud-ia.md), [game-feel-motion.md](references/ux/game-feel-motion.md), [input-focus.md](references/ux/input-focus.md), [responsive-screens.md](references/ux/responsive-screens.md), [readability-l10n.md](references/ux/readability-l10n.md)
   - **Engine Adapters**: [web.md](references/engines/web.md), [godot.md](references/engines/godot.md), [custom-lowlevel.md](references/engines/custom-lowlevel.md), [horizon-rust.md](references/engines/horizon-rust.md)
3. **Implement With Restraint & Tactility**: Enforce `<= 2` focal zones, full view separation, coupled state, zero row teleportation, and genuine interactive physics.
4. **Run Mandatory Stop-Gate**:
   - Verify all Gate A rules honestly (no monoculture clone, clean `<= 2` focal zones, typographic unity, real tactility, zero slop markers).
   - For web targets, run and resolve ALL `ERROR` and `WARN` findings:
     ```bash
     node scripts/audit-web-ui.mjs <path-to-file-or-dir>
     ```
