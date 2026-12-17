# Gamedev UX & UI Anti-Slop Skill

A portable, empirically calibrated Agent Skill (`SKILL.md` standard) for building **Bold Indie-first, anti-slop Game UX & UI** across any engine as well as gamedev websites, launchers, and item codices.

## Core Principles (v6.0)

- **Bold Indie-Only Stance**: Zero preset genre-style buckets — every game starts from fearless, bespoke visual authorship invented directly from its real genre, mechanics, and emotional register.
- **No "Skill Style" Cloning**: Explicitly bans defaulting to generic diagonal-slash/skewed "Indie" tropes alongside all other AI visual monocultures.
- **Zero Hallucinated Settings**: Anchors art direction in the actual game's gameplay loop and tone — never fabricating lore from an incidental map, prop, or UI language.
- **Anti-Reskin + Prototype-First Approval Gate**: Never cosmetically repaints an old layout skeleton; always delivers 3–5 structurally distinct Bold Indie prototypes for user approval before full implementation.
- **Mandatory Subagent & Swarm Propagation**: Explicitly passes `SKILL.md`, `references/indie-art-direction.md`, and the user-approved visual contract to EVERY UI/design subagent or `/swarm` worker.

## Repository Structure

```text
gamedev-ux-ui-skill/
├── skill/gamedev-ui-ux/           # Ready-to-install cross-agent skill (v6.0)
│   ├── SKILL.md                   # Core pre-flight gates, Bold Indie craft, anti-slop laws & routing
│   ├── references/
│   │   ├── indie-art-direction.md # Bold Indie art direction, Step 0 discovery, prototyping & swarm contract
│   │   ├── taste-profile.md       # Empirically calibrated defaults from Stages 1–6
│   │   ├── ux/                    # hud-ia, game-feel-motion, input-focus, responsive-screens, readability-l10n
│   │   └── engines/               # web, godot, custom-lowlevel, horizon-rust
│   └── scripts/
│       └── audit-web-ui.mjs       # Zero-dependency automated anti-slop web auditor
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
