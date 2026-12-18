# Engine Adapter: Web Stack (HTML / CSS / React / Canvas / WebGL / Three.js / Phaser)

## 1. Breaking Free from Web-App Defaults
Web browsers default toward SaaS document ergonomics. Actively override those defaults when building game UIs, WebGL HUD overlays, launchers, or gamedev sites:
- **Reset Document Feel**: Set `user-select: none` on HUDs and game controls (keep text selectable on wiki/press copy); disable unwanted pull-to-refresh/touch callouts on gameplay overlays (`touch-action: manipulation` / `none` on virtual controls).
- **Custom Game-Native Token Architecture**: Define intentional CSS custom properties for your authored palette, surfaces, inks, typography, and kinetic curves (`--ground`, `--surface`, `--ink`, `--accent`, `--dur-*`, `--ease-*`) instead of scattering generic unstyled web-app template classes (`Inter`/`Roboto` defaults, boilerplate SaaS cards).
- **Authored Craft in CSS, SVG & Canvas (Zero Hardcoded Style Limits)**:
  - Use custom inline SVGs (`shape-rendering="crispEdges"` for pixel/voxel art; deliberate geometry/stroke craft for vector emblems) or bespoke Canvas/WebGL visuals instead of raw emojis or generic SaaS icon packs.
  - Use any web rendering technique that serves your avant-garde vision — custom clip-paths, SVG filters, shaders, optical blur/refraction, lighting/bloom, bold typography, hard or soft cast shadows, procedural textures, or physical 9-slice frames — with zero artificial style bans.
  - Use `font-variant-numeric: tabular-nums` on every live HUD counter, timer, stat column, or ping metric.

## 2. Live Canvas / WebGL Overlay Discipline
- Keep HUD DOM layer `pointer-events: none` on the root overlay container, enabling `pointer-events: auto` only on interactive buttons/panels so gameplay mouse-look and clicks never get blocked.
- Avoid React re-render storms at 60/120fps: drive high-frequency HUD meters (HP/stamina/ammo/reticle) via CSS custom properties, refs, or direct Canvas 2D draw passes rather than re-rendering full component trees per frame.

## 3. Input, Focus & Audit
- Wire genuine `keydown` handlers for every displayed shortcut (`W/S`/`Arrows`, `Enter`, `Escape`, `Q/E/R`, `Shift+Click`) and automatically guard against typing inside `<input>`/`<textarea>`/`<select>`.
- Support `navigator.getGamepads()` polling or clean focus-index state arrays for controller-ready menus; always implement explicit `:focus-visible` and `:active` styling with unmistakable physical feedback native to the approved visual direction.
- Run `node scripts/audit-web-ui.mjs <target>` as the mandatory final style-agnostic craft gate.
