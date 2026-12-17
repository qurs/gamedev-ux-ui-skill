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

# Gamedev UX & UI Craft (Anti-Slop Core v4.0 — Game-Native Graphic Standard)

Build interfaces that look and feel **unmistakably like a shipped video game** (*Persona 5*, *Hades*, *Hi-Fi RUSH*, *Balatro*, *Into the Breach*, *Potion Craft*, *Darkest Dungeon*, *Minecraft*, *Playdate*) — NEVER a polite dark-mode web page, NEVER a SaaS dashboard, NEVER a muddy dark-brown + amber template, and NEVER a dark-gray monospace box with accent stripes.

## 1. The Universal Game-Native Graphic Standard (Applies to EVERY Genre & Web)

Whether building a Mecha Hangar, Cozy Tavern Shop, Dark Fantasy Altar, Voxel Forge, or Indie Studio Website, anchor the visual direction in **expressive graphic game craft** adapted to the world's setting:

1. **Bold Graphic Silhouettes Over Soft Web Boxes**:
   - Replace timid `1px solid rgba(255,255,255,0.12)` web-card borders and mushy diffuse CSS drop shadows (`0 20px 48px rgba(0,0,0,0.7)`) with **bold, intentional game-native framing**: crisp `2–3px` solid ink borders, **hard offset drop shadows** (`4px 4px 0 var(--ink)`), carved 9-slice voxel bevels, or bold cut/angled graphic planes.
   - Give every world a **signature high-contrast color block system** (grounded canvas + crisp light paper/ink contrast + 1 bold world-authentic accent — NOT uniform low-contrast gray-on-gray).
2. **Press-Into-Shadow Arcade Tactility**:
   - Primary buttons, tabs, and action cards should feel physically spring-loaded: crisp `85–115ms` directional shift on hover/focus (`translate(-2px, -2px)` or `translateX(8px)` with crisp shadow expansion), and on `:active` press **physically depress into their own hard offset shadow** (`translate(3px, 3px)` with shadow collapsing to `1px 1px 0`), plus a crisp `140ms` stage micro-impulse on major confirms (`Deploy`, `Infuse`, `Buy`, `Launch`).
3. **Reactive Stage Choreography (The Whole Screen Is Alive)**:
   - Dedicate **45–55% of the frame** to a bold cel-shaded, illustrated, pixel-art, or graphic focal centerpiece (hero character, mech, shopkeeper portrait, forge anvil, citadel) framed by bold graphic backdrop planes (angled color bands, woodcut/halftone textures, architectural silhouettes).
   - Switching views (`Talk <-> Trade`, `Menu <-> Loadout`, `Game A <-> Game B`) or selecting parts must **choreograph the backdrop planes, lighting/accent color, and centerpiece smoothly (`170–230ms`)** so the entire game breathes as one unified stage.
4. **World-Authentic Polarity & Anti-Monoculture Palette**:
   - **STOP defaulting every game to dark charcoal `#0e1014` or muddy coffee-brown `#140e0a` + `#d98c35` amber!**
   - Pick Light vs. Dark polarity and bold graphic color blocks straight from the setting:
     - *Cozy / Tavern / Storybook / Herbalist*: Sunlit warm cream/parchment paper (`#f4ebd4`), thick espresso/walnut ink (`#1c1410`), vivid botanical sage/emerald, terracotta vermilion, warm marigold — illustrated graphic storybook energy (*Potion Craft* / *Spiritfarer* / *Hades*), NEVER murky dark chocolate SaaS!
     - *Tactical / Mecha / Industrial*: High-impact graphic stencil craft — stark technical paper-white (`#eae7dc`) + matte black ink + signal vermilion/cobalt (*Lancer* / *Marathon* / *Into the Breach*), OR bold cold gunmetal + chalk white + crisp hazard acid/vermilion — NEVER boring gray chamfer boxes with amber stripes!
     - *Dark Fantasy / Roguelike*: Bold graphic tarot/woodcut silhouette craft (*Hades* / *Darkest Dungeon* / *Balatro*) — deep ink ground, crisp bone-white & crimson/gilded solid color blocking, chunky graphic borders & hard shadows instead of sterile hairline web cards!
     - *Voxel / Horizon*: Crisp integer-scaled pixel bevels & thick dark pixel outlines (0 blurry shadows, 0 thin web borders), with world-driven mineral/biome accents.
     - *Gamedev / Studio Web*: Bold graphic poster showcase (*Devolver*, *Supergiant*, *Playdate*) — asymmetric graphic splits, hard ink-bordered tactile CTAs, bold typography, and seamless world continuity into Devlog & Press views.

## 2. Non-Negotiable Anti-Slop Laws

Breaking any rule below is an immediate failure:
1. **No SaaS, E-Commerce, or Cyber-Neon Slop**: No `Inter`/`Roboto`/`Poppins` defaults, no `999px` pill buttons, no Shopify promo chips (`20% OFF`, `SALE`, `HOT` — express shop discounts strictly via struck-through base price -> reduced price), no raw emojis (`🔥`, `⚔️`), **strictly `0px` `backdrop-filter: blur`**, no purple-cyan neon gradients or glowing bloom halos.
2. **No Decorative AI Punctuation**: NEVER concatenate metadata with middle dots (`·`) or decorative double slashes (`//`) in headings, labels, or footers.
3. **No Static Accent Stripes & No Rubber-Stamp Badges**: Ban flat dark boxes with `border-left`/`border-top` colored stripes (on panels, tooltips, or idle rows), ban fake `BUILD 0.94`/`ONLINE`/`SECTOR 04` eyebrows, and ban tilted/boxed sticker stamps (`CLAIMED`, `RECIPE`, `ARMED`) with cheesy slam animations.
4. **No Mushy Diffuse Web Shadows**: Avoid huge blurry CSS modal shadows (`0 24px 50px rgba(0,0,0,0.75)`) on game panels/buttons — use crisp hard offset shadows, pixel bevels, or clean graphic framing.
5. **No Raw Synth Oscillator Beeps**: Never wire harsh `createOscillator()` browser beeps; keep interaction cleanly silent unless refined foley audio is explicitly requested.
6. **Typographic Family Unity Across EVERY Screen**: Main menu, settings, controls, modals, tooltips, and craft numbers MUST share one coherent typographic DNA (max 2 closely related faces sharing era & stroke character — never jump from bold display game type to an unrelated office sans in Settings or Tooltips).
7. **Strict Anti-Clutter Budget (`<= 2` Focal Zones)**: Cut 30% decorative chrome before shipping. Never crowd 3 heavy columns or pack Overview + Devlog + Press Kit into one cramped pile. Cap list rows to `<= 3` scannable data points.
8. **Clean View Architecture & Coupled State Integrity**:
   - Articles, Devlogs, and Deploy summaries MUST open in a **dedicated clean full-view page/reader overlay** with obvious `← Back` navigation (never squeezed inline inside a card grid).
   - Switching a global context (e.g. Game A <-> Game B on a studio site) MUST update ALL coupled sections (Hero, Devlog entries/filter, Press Kit facts & swatches).

## 3. Core Game UX Laws

1. **Affordance Honesty, Exact Hitboxes & Zero Duplicate Controls**: Never style a static logo/brand like a clickable tab; never ship duplicate controls (`Rotate` + `SE/SW View`); only wire canvas/model clicks with exact projected hit bounds + clear hover outline highlight.
2. **Zero Mid-Interaction Row Teleportation**: Never re-sort/teleport a row out from under the cursor on Favorite/Pin/Toggle — update state **in place**; re-order only on explicit Sort, filter switch, or tab re-entry.
3. **Direct Manipulation & Idempotent Utility Controls**: Inventories, forges, and pack lists MUST use native pointer **Drag-and-Drop** + **`Shift+Click`** quick-transfer (single click strictly selects/inspects). Utility actions (`Sort`) cycle modes idempotently and NEVER re-flash unchanged slots. Show rarity, durability, and equipped/enchanted state directly on slots/cards; anchor carved/graphic tooltips without layout jump.
4. **Full Input & Focus Parity**: Seamless mouse + keyboard (`W/S`/`Arrows`/`Enter`/`Esc`/`Tab`) + controller support with hover-to-focus sync, unmistakable graphic focus highlight + contextual action glyph, and complete cohesive sub-flows (`Settings`, `Controls`, `Title`).

## 4. Workflow & Progressive Disclosure Routing

1. **Identify**: (a) Genre Archetype & **Light/Dark Polarity**, (b) Core UX Task, (c) Target Engine.
2. **Load ONLY Relevant Reference Modules** from `references/`:
   - **Calibrated Taste Profile**: [references/taste-profile.md](references/taste-profile.md)
   - **Archetypes**: [tactical-scifi.md](references/archetypes/tactical-scifi.md), [voxel-sandbox.md](references/archetypes/voxel-sandbox.md), [fantasy-rpg.md](references/archetypes/fantasy-rpg.md), [stylized-indie.md](references/archetypes/stylized-indie.md), [gamedev-web.md](references/archetypes/gamedev-web.md)
   - **UX Systems**: [hud-ia.md](references/ux/hud-ia.md), [game-feel-motion.md](references/ux/game-feel-motion.md), [input-focus.md](references/ux/input-focus.md), [responsive-screens.md](references/ux/responsive-screens.md), [readability-l10n.md](references/ux/readability-l10n.md)
   - **Engine Adapters**: [web.md](references/engines/web.md), [godot.md](references/engines/godot.md), [custom-lowlevel.md](references/engines/custom-lowlevel.md), [horizon-rust.md](references/engines/horizon-rust.md)
3. **Design Graphic Identity First**: Lock world polarity, bold color blocks, thick ink / hard-shadow or carved-voxel framing, reactive backdrop geometry, and unified typography BEFORE writing code.
4. **Implement & Run Mandatory Stop-Gate**:
   - Check all Gate A rules honestly (zero slop markers, bold game-native graphic craft, `<= 2` focal zones, full view separation, coupled state, zero row teleportation, press-into-shadow tactility).
   - For web targets, run and resolve ALL `ERROR` and `WARN` findings:
     ```bash
     node scripts/audit-web-ui.mjs <path-to-file-or-dir>
     ```
