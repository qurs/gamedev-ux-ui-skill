# Engine Adapter: Web Stack (HTML / CSS / React / Canvas / WebGL / Three.js / Phaser)

## 1. Breaking Free from Web-App Defaults
Web browsers default toward SaaS document ergonomics. Actively override those defaults when building game UIs, WebGL HUD overlays, launchers, or gamedev sites:
- **Reset Document Feel**: Set `user-select: none` on HUDs and game controls (keep text selectable on wiki/press copy); disable unwanted pull-to-refresh/touch callouts on gameplay overlays (`touch-action: manipulation` / `none` on virtual controls).
- **Custom Token Architecture**: Define CSS custom properties (`--ground`, `--surface`, `--surface-raised`, `--ink`, `--ink-muted`, `--accent`, `--danger`, `--dur-snap: 95ms`, `--ease-mech: cubic-bezier(0.2, 0.9, 0.3, 1)`). Never scatter raw Tailwind defaults (`bg-slate-900 rounded-xl border-white/10 backdrop-blur-md`).
- **World-Native Craft in CSS & SVG**:
  - Use custom inline SVGs (`shape-rendering="crispEdges"` for pixel/voxel art; intentional stroke weights for vector emblems) instead of generic icon packs or emojis.
  - Build subtle material depth via layered gradients, SVG noise textures (`feTurbulence` data-URI at `2–4%` opacity), crisp 9-slice `border-image` or inset bevel `box-shadow`s — **never `backdrop-filter: blur`**.
  - Use `font-variant-numeric: tabular-nums` on every live HUD counter, timer, stat column, or ping metric.

## 2. Live Canvas / WebGL Overlay Discipline
- Keep HUD DOM layer `pointer-events: none` on the root overlay container, enabling `pointer-events: auto` only on interactive buttons/panels so gameplay mouse-look and clicks never get blocked.
- Avoid React re-render storms at 60/120fps: drive high-frequency HUD meters (HP/stamina/ammo/reticle) via CSS custom properties, refs, or direct Canvas 2D draw passes rather than re-rendering full component trees per frame.

## 3. Input, Focus & Audit
- Wire genuine `keydown` handlers for every displayed shortcut (`W/S`/`Arrows`, `Enter`, `Escape`, `Q/E/R`, `Shift+Click`) and automatically guard against typing inside `<input>`/`<textarea>`/`<select>`.
- Support `navigator.getGamepads()` polling or clean focus-index state arrays for controller-ready menus; always implement explicit `:focus-visible` styling with unmistakable physical feedback native to the approved visual direction.
- Run `node scripts/audit-web-ui.mjs <target>` as the mandatory final gate.
