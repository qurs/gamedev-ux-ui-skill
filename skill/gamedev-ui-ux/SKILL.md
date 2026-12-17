---
name: gamedev-ui-ux
description: >-
  Bold Indie-first, anti-slop Game UX & UI design and implementation skill for any game engine
  (Web/Canvas/WebGL/React, Godot, Unity, Unreal, Custom Rust/C++/ImGui/Bevy, Horizon)
  and gamedev websites (game/studio sites, launchers, server hubs, devlogs, codices).
  Enforces deep game/genre analysis (zero hallucinated settings), original non-templated
  visual authorship (no reskins, no preset style buckets, no diagonal-slash clichés),
  prototype-first user approval before full builds, and mandatory skill propagation to all
  design/UI subagents and swarm workers. Trigger whenever designing, redesigning, prototyping,
  coding, styling, reviewing, or refactoring HUDs, menus, lobbies, character creators,
  inventories, tooltips, crafting/forging screens, dialogue/shops, pause/settings flows,
  server browsers, mod/pack managers, game launchers, or game/studio sites.
---

# Gamedev UX & UI Craft — Bold Indie Core (v6.0)

Build interfaces with **fearless, unmistakable Indie authorship** invented from scratch for **THIS specific game** — NEVER a cosmetic reskin of an old layout, NEVER a safe corporate/AAA template, NEVER a preset genre bucket, and NEVER any AI visual monoculture.

## 1. Mandatory Pre-Flight Protocol (Obey Before Writing Production Code)

1. **Step 0 — Study the Actual Game (Genre & Character First, ZERO Hallucinated Settings)**:
   - Before conceiving visuals, inspect the project's real codebase, gameplay modes, mechanics, rendering/lighting style, and tone.
   - Derive visual identity directly from the game's **real genre, core gameplay loop, emotional/visceral register, and player fantasy**.
   - **Setting Reality Check (CRITICAL)**: Distinguish core game identity from incidental content! One demo map (e.g., a school corridor), one outfit, or the UI's localization language (e.g., Russian text) is **NOT** the game's setting. **NEVER invent or hyper-fixate on fabricated lore/themes (e.g., "Soviet nostalgia" or "school theme") when a game has no fixed setting** (such as multi-map shooters, social deduction games, or sandboxes). For setting-agnostic games, anchor 100% of the visual direction in **genre, mechanics, realism/stylization level, and emotional intensity**. If core tone or setting status is unclear, ask the user 2–3 sharp questions first.
2. **Anti-Reskin Mandate (Full Redesign = Structural Reinvention)**:
   - On any redesign/overhaul request, keeping the inherited layout skeleton and merely swapping colors, fonts, or borders is an **immediate failure**.
   - Re-architect screen composition, spatial hierarchy, viewport framing over the live scene, navigation flow, and interaction ergonomics from first principles (unless the user explicitly requested a tiny cosmetic tweak only).
3. **Mandatory Prototype-First Approval Gate (STOP Before Full Implementation)**:
   - Unless the user explicitly asks to skip prototyping or asks for an isolated bugfix, **NEVER jump straight into rewriting the entire UI**.
   - First deliver **3–5 radically distinct Bold Indie visual prototypes** (or the exact count requested) grounded in the game's actual genre and character.
   - Each prototype MUST differ **structurally** (different layout composition, scene framing, surface philosophy, typographic voice, color tension, and hover/press feel — ZERO palette-swapped clones of one layout and ZERO generic diagonal-slash defaults).
   - Prototype at least **2 representative views per direction** (Primary Entry Screen + 1 key functional screen such as Lobby, Loadout/Customizer, Inventory, or HUD) as inspectable previews with a concise 2-line art-direction rationale per option.
   - **STOP and wait for user approval, selection, or steering** before building out the full game UI. If the user asks to keep earlier prototypes and add more, preserve the saved ones and explore completely fresh orthogonal directions.
4. **Mandatory Skill & Spec Propagation to Subagents & Swarm Workers**:
   - Fresh subagents (`invoke_subagent`), workflow agents (`run_workflow`), and `/swarm` workers (`swarm add`) do **NOT** automatically inherit this skill.
   - Whenever delegating ANY UI/UX prototyping, art direction, layout, styling, HUD/menu coding, motion polish, or UI review to subagents or swarm workers, **EVERY UI worker's prompt/brief MUST include**:
     1. **Explicit Skill Directive**: Command the worker to read `gamedev-ui-ux`'s `SKILL.md` (include its exact absolute file path) + `references/indie-art-direction.md` (and relevant `ux/`/`engines/` modules) BEFORE designing or writing code.
     2. **Creative Partition or Locked Visual Contract**: During prototyping, assign each worker a strictly distinct visual axis (banning reskins, diagonal slashes, and hallucinated settings). During implementation, pass the **user-approved prototype + locked design tokens/rules** verbatim to every worker so parallel screens stay 100% unified.
     3. **Stop-Gate Enforcement**: Require every worker to pass all Anti-Slop Laws, Anti-Reskin checks, and (for web targets) `scripts/audit-web-ui.mjs` before reporting done.

## 2. Bold Indie Art Direction (Zero Presets, Zero "Skill Style" Cloning)

**Indie is the ONLY design stance here** — there are no genre-style buckets to hide behind. Indie is NOT a visual recipe (not diagonal cuts, not Persona-5 slashes, not pixel art, not comic boxes): it is **uncompromising original authorship** born from THIS game's mechanics and character.

1. **Genre & Sensory Tactile Anchor**: Derive surfaces, framing, edges, and depth natively from the game's real sensory world or mechanical reality (frameless high-contrast typography over live footage, clinical/forensic instrumentation, raw analog print/optics, tactile physical surfaces, stark graphic silhouettes, etc. — never plain `rgba()` boxes or recycled CSS templates).
2. **Deliberate Polarity & Original Palette**: Choose dark, light, or atmospheric polarity strictly for this game's mood and scene lighting; build a cohesive palette (ground, surface, ink, muted, and 1–2 earned accents) from scratch.
3. **Unified Typographic Attitude**: Choose a typographic voice whose proportions and character fit the game's tone, and enforce **strict typographic DNA unity** across Main Menu, Lobby, Customizer/Loadout, HUD, Settings, Controls, Tooltips, and counters (max 2 closely related faces — never dropping into generic office sans in sub-screens).
4. **Focal Art / Scene Dominance**: Dedicate **45–55% of the viewport** to live world footage, character/model silhouette, or bespoke focal art that responds naturally to player focus and state shifts.

### Explicitly Reject All 6 Repetitive AI Visual Monocultures
Never let your design drift into ANY of these default AI clichés:
1. **Cyber-Neon Glass Slop**: Dark navy + purple/cyan gradients + `backdrop-filter: blur` + `Inter`/`Roboto`/`Poppins` + `999px` pills.
2. **Tactical Dark-Box Mono Slop**: Flat dark charcoal boxes + `1px` gray border + colored side-stripe + `//` / `·` metadata + fake `BUILD 0.9` / `SECTOR 04` / `ONLINE` eyebrows.
3. **Muddy Coffee-Shop Slop**: Dark espresso brown + dull amber-gold + `Fraunces`/`Crimson Pro`.
4. **Beige-Terracotta Neobrutalist Slop**: Warm cream/beige paper + terracotta orange-red + marigold yellow + thick `3px` black borders + `4px 4px 0` comic boxes stamped onto every panel and button.
5. **Light-Mode SaaS / Wellness-App Slop**: Pure white `#ffffff` rounded cards (`border-radius: 6–12px`) + soft pastel backgrounds + thin `1px` muted borders + gentle CSS drop shadows + Notion-style filter chips.
6. **Generic "Stylized Indie" Diagonal-Slash Slop**: Reflexively defaulting to skewed/diagonal-cut dark sidebars (`skewX` / angled `clip-path`), red diagonal border edges, notched/chamfered buttons with tiny corner triangles, stark white inverted active-row bars, and giant faint background watermark numbers (`01`, `04`) as a canned "Indie" look. Never use diagonal cuts/slashes as your default Indie grammar — invent an original visual language directly from THIS game!

## 3. Non-Negotiable Anti-Slop Laws

Breaking any rule below is an immediate failure:
1. **No SaaS, E-Commerce, or Cyber-Neon Defaults**: No `Inter`/`Roboto`/`Poppins`, no `999px` pill buttons, no Shopify promo chips (`20% OFF`, `SALE`, `HOT` — show discounts via struck-through base price -> reduced price), no raw emojis (`🔥`, `⚔️`), **strictly `0px` `backdrop-filter: blur`**, no neon glow halos, no mushy oversized web drop shadows (`0 24px 50px rgba(...)`).
2. **No Decorative AI Punctuation**: NEVER concatenate metadata with middle dots (`·`) or decorative double slashes (`//`) in headings, HUD labels, cards, or footers.
3. **No Static Accent Stripes & No Rubber-Stamp Badges**: Ban flat boxes with `border-left`/`border-top` colored stripes on panels, tooltips, or idle rows; ban tilted/boxed sticker stamps (`CLAIMED`, `RECIPE`, `ARMED`, `EQUIPPED`) and cheesy stamp-slam animations; express states organically through surface illumination, iconography, and quiet dimming of unselected items.
4. **No Fake Chrome or Harsh Synth Beeps**: Ban unsolicited corner status pills (`ONLINE`, `BUILD 0.x`), redundant bottom keybind strips, walls of text, unwired hotkey hints, and raw `createOscillator()` buzzing browser beeps.
5. **Strict Anti-Clutter & Anti-Widget-Hoarding Budget (`<= 2` Focal Zones, Cut 30% Before Shipping)**:
   - Never crowd 3 heavy columns or pack Overview + Devlog + Press Kit into one cluttered viewport.
   - Never hoard unsolicited sub-chrome inside a sidebar or panel (do NOT stack unrequested filter pill bars + scrolling mini-grids + detail footers + nested double-bordered plaques + lore paragraphs into one narrow column).
   - Give the living focal scene/artwork **45–55% breathing room**. Cap list rows to `<= 3` scannable data points.
6. **Clean View Architecture & Coupled State Integrity**:
   - Articles, Devlogs, and Deploy summaries MUST open in a **dedicated clean full-view page/reader overlay** with clear `← Back` navigation — NEVER squeezed inline inside a card grid.
   - Switching a global context (e.g., Game/District A <-> B) MUST coherently update ALL coupled sections.

## 4. Core Game UX & Tactility Laws

1. **Snappy Arcade Tactility & Reactive Stage Choreography**:
   - Interactive controls: crisp **`85–115ms`** deceleration (`cubic-bezier(0.2, 0.9, 0.3, 1)`), decisive physical hover/focus feedback native to the approved style, unmistakable `:active` press detent, and subtle `140ms` whole-stage micro-impulse on major confirms (`Deploy`, `Launch`, `Start`, `Buy`).
   - View transitions (`Menu <-> Lobby <-> Customizer`, `Pause`): smooth **`170–230ms`** interruptible stage choreography where backdrop framing, lighting, and centerpiece respond in sync.
2. **Affordance Honesty, Exact Hitboxes & Zero Duplicate Controls**: Never style a static logo/brand like a clickable tab; never ship duplicate buttons for one action; only make canvas/3D model parts clickable with exact projected hit bounds + clear hover outline highlight.
3. **Zero Mid-Interaction Row Teleportation**: Never immediately re-sort or teleport a row out from under the cursor when toggling Favorite, Pin, or Enable — update state **in place**; re-order only on explicit Sort, filter switch, or tab re-entry.
4. **Direct Manipulation & Idempotent Utility Controls**: Inventories, forges, and pack lists MUST use native pointer **Drag-and-Drop** + **`Shift+Click`** quick-transfer (single click strictly selects/inspects). Utility controls (`Sort`) cycle clear modes idempotently and NEVER re-flash unchanged slots. Show rarity, durability, and equipped state directly on slots/cards; anchor non-jumping tooltips in the parent window's exact visual language.
5. **Readability Over Live Gameplay & Input Parity**: Protect floating HUD numbers over bright/dark gameplay via localized scrims or solid contrast backing; support full mouse + keyboard (`W/S`/`Arrows`/`Enter`/`Esc`/`Tab`) + controller parity with hover-to-focus sync and complete cohesive sub-flows (`Settings`, `Controls`, `Title`).

## 5. Workflow & Progressive Disclosure Routing

1. **Execute Step 0 (Game Discovery)**: Study the real game's genre, mechanics, emotional tone, and setting reality (zero hallucinated settings).
2. **Load Relevant Reference Modules** from `references/`:
   - **Bold Indie Art Direction, Prototyping & Swarm Playbook (ALWAYS LOAD)**: [references/indie-art-direction.md](references/indie-art-direction.md)
   - **Calibrated Taste Profile**: [references/taste-profile.md](references/taste-profile.md)
   - **UX Systems**: [hud-ia.md](references/ux/hud-ia.md), [game-feel-motion.md](references/ux/game-feel-motion.md), [input-focus.md](references/ux/input-focus.md), [responsive-screens.md](references/ux/responsive-screens.md), [readability-l10n.md](references/ux/readability-l10n.md)
   - **Engine Adapters**: [web.md](references/engines/web.md), [godot.md](references/engines/godot.md), [custom-lowlevel.md](references/engines/custom-lowlevel.md), [horizon-rust.md](references/engines/horizon-rust.md)
3. **Prototype & Approval Gate**: Build 3–5 radically distinct Bold Indie prototypes (propagating this skill to every subagent/swarm worker used) -> present to the user -> **STOP and wait for approval**.
4. **Implement Approved Direction**: Build across all views with structural originality (zero reskin), strict visual/typographic unity, `<= 2` focal zones, and full tactility — propagating `SKILL.md` + the locked Art Direction Contract to EVERY UI subagent/swarm worker.
5. **Run Mandatory Stop-Gate**:
   - Verify all Gate A rules honestly (zero reskin, zero hallucinated setting, zero monoculture clone incl. diagonal-slash cliché, user-approved prototype honored, clean `<= 2` focal zones, typographic unity, real tactility, zero slop markers).
   - For web targets, run and resolve ALL `ERROR` and `WARN` findings:
     ```bash
     node scripts/audit-web-ui.mjs <path-to-file-or-dir>
     ```
