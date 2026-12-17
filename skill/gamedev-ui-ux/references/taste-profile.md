# Calibrated Taste Profile (v6.0 — Bold Indie-Only, Zero Presets, Prototype-First)

Calibrated across 20 blind Stage 1 A/B duels + 35 live blind Stage 2 rounds across 6 packs (culminating in a **3/3 Championship Crown / 6–0 undefeated sweep** by `v5.0`), then hardened by real-world production game-UI redesigns into **v6.0**.

## Core Empirical Truths (Stages 1–6)

1. **Every Fixed Visual Recipe Becomes Slop When Repeated (All 6 Monocultures)**:
   - Packs 01–04 eliminated Cyber-Neon/SaaS (Monoculture 1), Dark-Box+Amber+`//`/`·` (Monoculture 2), and Muddy Espresso Brown+Gold (Monoculture 3).
   - Pack 05 exposed **Monoculture 4**: hardcoded beige + terracotta + universal `3px` black borders + `4px 4px 0` boxes turning unrelated games into Gumroad comic clones.
   - Pack 06 exposed **Monoculture 5**: light-mode SaaS / wellness-app pure-white `#ffffff` rounded cards + pastel borders + cluttered multi-widget sidebars.
   - Real-world production usage exposed **Monoculture 6**: defaulting to a hardcoded "Stylized Indie" recipe (skewed/diagonal-cut dark sidebars, slanted red edge stripes, chamfered notched buttons with corner triangles, white inverted active bars, giant faint background watermark numbers `01`/`04`). **NEVER treat diagonal cuts & slashes as the Indie style.**
2. **Indie Is the Only Default Stance — Zero Genre Style Buckets**:
   - Removing `tactical-scifi`, `fantasy-rpg`, `voxel-sandbox`, and `gamedev-web` archetype buckets eliminates timid, generic genre templates. Every game starts from bold, original authorial Indie craft derived directly from THIS game's mechanics and character.
3. **Never Hallucinate a Setting — Study Real Genre, Mechanics & Tone**:
   - Real-world failures showed agents latching onto a single map (e.g., a school hallway) or localization language (e.g., Russian text) and fabricating a "Soviet school nostalgia" theme for a setting-agnostic realistic multiplayer gore shooter with social deduction modes.
   - Always separate core game identity (genre, gameplay verb, realism level, emotional intensity) from incidental maps, outfits, or languages.
4. **Zero Cowardly Reskins + Mandatory Prototype-First Approval Gate**:
   - Redesign requests fail when agents keep the existing layout skeleton and repaint colors/fonts, or skip straight to rewriting the entire codebase before aligning on direction.
   - Always deliver **3–5 structurally distinct Bold Indie prototypes** first (Main Screen + 1 key functional screen) and **STOP for user approval** before full implementation.
5. **Mandatory Skill Propagation Across Subagents & Swarm Workers**:
   - Multi-agent workflows (`invoke_subagent`, `run_workflow`, `/swarm`) silently regress into generic slop or mismatched reskins unless EVERY UI/design worker explicitly loads `gamedev-ui-ux` (`SKILL.md` + `references/indie-art-direction.md`) and receives the locked Art Direction Contract.
6. **Non-Negotiable Craft & Interaction Hygiene**:
   - Bold focal scene/artwork (45–55% of frame), `<= 2` focal zones (cut 30% chrome), crisp `85–115ms` mechanical responsiveness, `:active` press detent, smooth `170–230ms` reactive stage choreography, unified typographic DNA, zero rubber-stamp stickers (`CLAIMED`, `RECIPE`), zero e-commerce pills (`20% OFF`), zero mid-click row teleportation, native Drag-and-Drop + `Shift+Click`, idempotent `Sort`, honest non-duplicate controls, full-view article readers, and coherent coupled switchers.
