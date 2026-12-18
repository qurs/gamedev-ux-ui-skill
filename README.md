# Gamedev UX & UI Anti-Slop Skill

A portable, empirically calibrated Agent Skill (`SKILL.md` standard) for building **avant-garde, maximally bold Indie Game UX & UI** across any engine as well as gamedev websites, launchers, and item codices.

## Core Principles (v7.1)

- **Fearless Avant-Garde Indie Character (By Default)**: Instills an unapologetically bold, singular, unlike-anything-else auteur stance in **BOTH UX and UI** from Token 1 — even on dry/short prompts, forcing first-cliché rejection (including default 50/50 + 2×4 inventory card grids) without waiting for the user to push.
- **Genre-True Authorship — Zero Hardcoded or Banned Visual Styles**: Hardcodes NO aesthetic recipes, NO geometry/motion locks, and NO visual style bans anywhere in the skill or web auditor — while breaking the LLM reflex to paste one generic chalk/orange neo-brutalist poster skin onto dark, occult, organic, or atmospheric games. Uninteresting directions are filtered empirically via **Blind A/B testing** instead of style blacklists.
- **Clean Tactile Controls & Rich Centerpieces**: Enforces commanding playable button scale without gratuitous filler micro-subtitles on every control, and solid shaded/crafted focal scenes instead of hollow wireframe-primitive placeholders.
- **Zero Hallucinated Settings**: Anchors UX & art direction in the actual game's genre, mechanics, rendering character, and emotional voltage — never fabricating lore from an incidental map, prop, or UI language.
- **Anti-Reskin + Prototype-First Approval Gate (Zero Safe Filler)**: Never repaints an inherited layout skeleton; delivers 3–5 radically orthogonal avant-garde prototypes (diverging in both UX paradigm and visual universe) for user approval / blind A/B filtering before full implementation.
- **Mandatory Subagent & Swarm Propagation**: Explicitly passes `SKILL.md`, `references/indie-art-direction.md`, the avant-garde UX/UI character directive, and the user-approved visual contract to EVERY UI/design subagent or `/swarm` worker.

## Repository Structure

```text
gamedev-ux-ui-skill/
├── skill/gamedev-ui-ux/           # Ready-to-install cross-agent skill (v7.1)
│   ├── SKILL.md                   # Avant-garde character, zero-hardcoded-styles, pre-flight gates & anti-slop laws
│   ├── references/
│   │   ├── indie-art-direction.md # Avant-garde UX invention, rupture ritual, divergence matrix & swarm contract
│   │   ├── taste-profile.md       # Empirically calibrated defaults from Stages 1–8 (Packs 01–07)
│   │   ├── ux/                    # hud-ia, game-feel-motion, input-focus, responsive-screens, readability-l10n
│   │   └── engines/               # web, godot, custom-lowlevel, horizon-rust
│   └── scripts/
│       └── audit-web-ui.mjs       # Zero-dependency style-agnostic anti-slop web auditor
│
└── arena/                         # Reusable local Blind A/B Testing Lab (zero npm deps)
    ├── server.mjs                 # Local Node HTTP server + atomic JSON vote persistence
    ├── duels/                     # Stage 1: 20 live interactive axis-calibration duels
    ├── battles/                   # Stage 2: blind head-to-head agent generation packs
    └── data/                      # Saved calibration, battle results, and taste-profile.json
```

## Installing the Skill

Copy or symlink `skill/gamedev-ui-ux/` into your agent's skill directory:

- **Antigravity (Global)**: `~/.gemini/config/skills/gamedev-ui-ux/`
- **Project-local (Antigravity / Cross-agent)**: `.agents/skills/gamedev-ui-ux/`
- **Claude Code / Cursor / Codex**: place `skill/gamedev-ui-ux/` in the respective skills root.

## Running the Automated Web Anti-Slop Auditor

```bash
node skill/gamedev-ui-ux/scripts/audit-web-ui.mjs <path-to-file-or-dir>
```

## Re-running the Local Blind A/B Arena

```bash
node arena/server.mjs
# Open http://127.0.0.1:4173
```
