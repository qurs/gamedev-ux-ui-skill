# Gamedev UX & UI Anti-Slop Skill

A portable, empirically calibrated Agent Skill (`SKILL.md` standard) for building **anti-slop Game UX & UI** across any engine as well as gamedev websites, launchers, and item codices.

## Repository Structure

```text
gamedev-ux-ui-skill/
├── skill/gamedev-ui-ux/           # Ready-to-install cross-agent skill (v5.0)
│   ├── SKILL.md                   # Core anti-slop laws, 2-zone clutter budget, routing & stop-gate
│   ├── references/
│   │   ├── taste-profile.md       # Empirically calibrated defaults from Stage 1 + Stage 2
│   │   ├── archetypes/            # tactical-scifi, voxel-sandbox, fantasy-rpg, stylized-indie, gamedev-web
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
