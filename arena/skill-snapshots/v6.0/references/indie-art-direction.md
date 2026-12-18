# Bold Indie Art Direction, Prototyping & Multi-Agent Playbook (v6.0)

## 1. Core Philosophy — "Indie" Is an Attitude, Not a Visual Template
There are **no genre-style presets** in this skill (no `tactical-scifi`, `fantasy-rpg`, `voxel-sandbox`, or `gamedev-web` buckets). Every project — whether a hardcore realistic gore shooter, social deduction sandbox, horror thriller, strategy sim, RPG, or game launcher — starts from a **bold, fearless, unmistakable authorial Indie stance**.

- **Zero Inherited Style Tropes**: "Indie" does **NOT** mean diagonal panel cuts, slanted/skewed buttons (`skewX`), red-and-black slashes, notched chamfered corners with corner triangles, stark white inverted active bars, giant faint background watermark numbers (`01`, `04`), pixel art, or comic boxes.
- **Invent From Scratch Every Time**: A truly bold Indie UI looks like it could belong to **THIS game and NO other game**. Its geometry, negative space, typography, material honesty, contrast, and motion grammar must be invented directly from the game's real genre, mechanics, and emotional register.
- **Anti-Reskin Rule**: On any redesign or overhaul request, keeping the existing layout skeleton and merely swapping colors, fonts, or borders is an immediate failure. Re-architect screen composition, hierarchy, viewport framing, navigation flow, and interaction feel from the ground up.

## 2. Step 0 — Forensic Game Discovery (Zero Hallucinated Settings)
Before sketching a single prototype or writing style code, study the actual project (codebase, game modes, combat/damage/economy/inventory systems, shaders/lighting, camera framing, existing UI, and design notes) and produce a crisp **Game DNA Brief**:

1. **Genre & Core Player Verb**: What is the player actually doing moment to moment? (e.g., realistic ballistic combat, visceral gore/trauma, social deduction & paranoia, physics sandbox experimentation, tactical resource tension, tactile crafting).
2. **Emotional & Sensory Temperature**: What psychological and physical sensation should the UI evoke immediately on launch? (e.g., cold clinical lethality, raw analog grit, oppressive dread, surgical restraint, electric kinetic energy, quiet intimacy).
3. **Visual Realism & Scene Relationship**: Is the game's actual rendering photorealistic 3D, gritty low-poly, stark monochrome, painterly 2D, or raw pixel/voxel? Decide how the UI converses with live 3D/2D footage — harmonizing with its realism or piercing through it with razor-sharp intentional contrast.
4. **Setting Reality Check (CRITICAL — Never Hallucinate Lore!)**:
   - Explicitly determine: **Does this game have a unified fictional world/era, OR is it setting-agnostic (multi-map, mode-driven, systemic, sandbox)?**
   - **Hard Rule**: NEVER turn an incidental map (e.g., one school hallway, one warehouse), a single outfit/prop, or the localization language (e.g., Russian UI text) into a fabricated theme (such as "Soviet nostalgia", "school notebooks", or "retro bureaucracy")!
   - When a game has **no fixed setting**, anchor 100% of the visual direction in its **genre, gameplay mechanics, realism/stylization level, and emotional intensity** — zero theme-park props, zero invented lore clichés.
   - If the repo leaves the game's core mood, visual ambition, or setting status ambiguous, ask the user 2–3 sharp questions *before* prototyping.

## 3. Seven Orthogonal Creative Axes (How to Invent Truly Distinct Styles)
Never produce "variants" by keeping one sidebar layout and swapping palettes. To generate genuinely distinct bold Indie directions, intentionally diverge across these **7 structural axes**:

1. **Spatial Composition & Scene Framing**: How does the UI occupy the viewport relative to the live scene/character? (e.g., frameless typography anchored in negative space; horizontal cinema-bar bands; tight marginal index rail; split architectural aperture; floating focal-anchored clusters; full-bleed stark overlay that parts on interaction — NEVER repeating "dark left sidebar + right backdrop" across variants).
2. **Surface & Material Philosophy**: Frameless high-contrast ink over live footage, stark unornamented matte planes, raw physical/clinical/analog instrumentation (optics, ballistic telemetry, photographic contact sheets, medical/forensic readouts, machined metal, raw paper/print, glass, woven fabric — *only* when earned by the game's real character), or stark graphic silhouette contrast.
3. **Typographic Voice & Scale Tension**: Condensed industrial grotesques, razor-sharp clinical tabular faces, stark editorial serifs, raw technical monospace, or heavy brutalist display — paired with deliberate scale extremes, disciplined whitespace, or tight archival density. Maintain strict typographic unity (max 2 closely related faces) across all screens.
4. **Chromatic Tension & Polarity**: Oppressive low-key darkness with surgical accent precision, stark clinical high-key light, bleached bone/ash + single visceral signal color, raw photographic/chemical tinting, or bold chromatic blocking — never reusing canned swatches across games.
5. **Grouping & Boundary Grammar**: Pure typographic alignment without boxes, razor-thin hairline dividers, solid typographic ribbons, carved physical depth, aperture masks, or stark photographic framing — never defaulting to identical bordered boxes or diagonal cuts.
6. **Focus, Hover & Actuation Signature**: How does control interaction feel physically? (e.g., stark ink inversion, optical reticle/bracket lock, hairline strike/underline snap, typographic weight or tracking surge, physical mechanical click-depress, localized luminance reveal — NEVER defaulting to a generic left red stripe).
7. **Motion & Stage Choreography**: Ballistic instant cut (`40–65ms`), crisp mechanical snap (`85–115ms`), heavy weighted recoil (`120–160ms`), eerie slow drift, or synchronized camera/lighting stage shifts (`170–230ms`).

## 4. Mandatory Prototype-First Approval Gate
Unless the user explicitly says to skip prototyping or requests an isolated minor bugfix, **ALWAYS prototype and get approval before full implementation**:

1. **Build 3–5 Radically Distinct Bold Indie Prototypes** (or the exact count requested):
   - Every prototype MUST differ **structurally** (different spatial architecture, surface language, typography, color tension, and hover/press behavior — ZERO reskins or palette swaps of one layout).
   - Every prototype MUST be grounded strictly in the verified **Game DNA Brief** (real genre, intensity, and tone — zero bland filler ideas, zero hallucinated settings, zero generic diagonal-slash defaults).
   - Prototype at least **2 representative views per direction**: the **Primary Entry Screen** (Title / Main Menu) AND **1 high-density functional screen** (e.g., Lobby / Mode Select, Character Creator / Loadout, Inventory, or In-Game HUD) so the user can judge real text density, hierarchy, readability over live game visuals, and live hover/press tactility.
   - Make prototypes immediately inspectable (e.g., standalone interactive HTML/CSS previews with a clean switcher or dedicated engine preview scenes / rendered mockups if live preview isn't available).
   - Provide a sharp 2-line pitch for each prototype: **(a) Core Visual Thesis & Genre Fit**, **(b) Layout, Typography, Palette & Feel Signature**.
2. **STOP & Wait for User Direction**:
   - Do not rewrite the full codebase until the user selects a direction, requests a hybrid ("#2's typography + #4's layout"), or steers the creative brief.
   - If the user asks to **keep existing prototypes and generate N more**, preserve the earlier prototypes intact and push into **completely orthogonal, unexplored creative axes** — never recycling rejected motifs or lingering on a theme the user dismissed.

## 5. Multi-Agent, Subagent & Swarm Orchestration Contract
Subagents (`invoke_subagent`), workflow agents (`run_workflow`), and `/swarm` workers (`swarm add`) start with empty context and **do NOT inherit `gamedev-ui-ux` automatically**.

Whenever delegating ANY design, prototyping, styling, UI implementation, or UI review work:
1. **Mandatory Skill Injection**: Explicitly instruct EVERY UI/design worker in its brief to read `SKILL.md` (provide the exact file path) and `references/indie-art-direction.md` (plus relevant `ux/` and `engines/` modules) BEFORE proposing ideas or editing code.
2. **Phase-Specific Contract**:
   - **During Prototyping**: Give every parallel worker the verified **Game DNA Brief** + a **strictly distinct, non-overlapping visual thesis/axis** and explicitly ban reskins, diagonal-slash clichés, and hallucinated settings so workers never converge on clones.
   - **During Implementation**: Once the user approves a prototype, write a concise **Approved Art Direction Contract** (path to approved prototype, layout architecture rules, exact color/typography tokens, surface & border grammar, focus/press behaviors, motion timings, and banned clichés) and paste BOTH the skill-reading directive AND the contract into **EVERY worker's brief**.
3. **Verification Gate**: Require every worker to self-audit against `SKILL.md` (and run `scripts/audit-web-ui.mjs` on web targets) before reporting completion; inspect and reject any worker output that regresses into a reskin, breaks visual unity, or violates Anti-Slop Laws.
