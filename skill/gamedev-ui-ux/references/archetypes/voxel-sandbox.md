# Archetype: Voxel / Sandbox / Crafting (Minecraft, Horizon, Factorio, Terraria)

Reference craft: *Minecraft (classic tactile craft & modern clean resource packs)*, *Factorio*, *Terraria*, *Core Keeper*, *Starbound*.

## Anti-Slop Traps Specific to Voxel / Sandbox UI
- **TRAP 1 — 3-Column Inventory Crowding**: Never crush Backpack + Permanent Wide Inspector Column + Multi-Tab Craft Sidebar into one tight box! Respect the **2-Zone Budget**: generous Inventory + Hotbar on the left, compact 1-click Quick-Craft strip on the right, and a crisp non-jumping **anchored floating tooltip** on hover/focus (not a bloated 3rd permanent column).
- **TRAP 2 — Clunky Item Movement**: Never rely solely on awkward click-to-lift floating cursor tracking. Players expect effortless **direct Drag-and-Drop** (grab item -> clear drop-target highlight -> release to move/swap) PLUS instant **`Shift+Click`** quick-transfer between backpack and hotbar.
- **TRAP 3 — Flat Admin Grids & Hidden Rarity**: Never replace tactile inset slots with sterile 1px web cells, and never hide rarity exclusively inside hover tooltips.
- **TRAP 4 — Unwired Hint Footers**: Never print `[SHIFT+CLICK] MOVE` unless Shift+Click works, and keep bottom chrome ultra-clean (no noisy multi-key footer ribbons).

## Authentic Visual Language
- **Tactile Beveled 9-Slice Depth**: Construct inventory containers and generous (`56–64px`) slots with crisp directional bevels (recessed inner shadow top/left, light catch bottom/right; raised forged outer bezel) at clean pixel-aligned proportions.
- **Slot-Level Rarity & State Signifiers**: Every populated slot communicates at a glance:
  - Subtle rarity frame tint + small corner gem/pip (Common neutral, Uncommon sage, Rare cobalt, Epic amethyst, Legendary ember).
  - Crisp bottom durability micro-bar only when damaged (`< 100%`), bottom-right tabular stack counter with dark 1px outline.
  - Tactile hover brightness lift + crisp `:active` press detent + obvious drag-over target highlight.
- **Compact 1-Click Quick-Craft**: Keep quick-craft lean (4–5 key recipes, icon + short name + single-line ingredient availability chips + instant 1-click craft — zero cluttered sub-toolbars).
- **Compact Non-Jumping Tooltip (Same Material Language — ZERO Accent Stripes!)**: Fixed width, anchored cleanly beside the hovered slot (never overlapping it and never shifting layout). **CRITICAL**: Build the tooltip with the SAME carved 9-slice bevel/double-outline voxel frame as the parent window (like classic Minecraft's deep obsidian inner-beveled frame or carved stone trim). **NEVER** use a flat dark rectangle with a colored `border-top` or `border-left` rarity stripe — express rarity through the item's title color and subtle inline gem icon instead. Show concise numeric stats & equipped `+`/`-` delta; omit forced lore walls.
- **Smart Idempotent Utility Controls**: Actions like `Sort` should cycle clear modes (`Rarity` -> `Type` -> `Name`, showing the active mode cleanly) and animate ONLY slots that actually changed position (never re-flash unchanged slots on repeated clicks). Keep single click for inspect/select, and native pointer Drag-and-Drop + `Shift+Click` for frictionless item movement.
- **Cohesive Voxel Typography (Zero Alien Sans Jumps)**: Keep ONE unified typographic voice across window headers, slot counts, crafting numbers, tooltips, and settings (crisp pixel/geometric unity — never mix blocky pixel titles with mismatched smooth office sans inside tooltips or recipe counts). Never slap boxed `"RECIPE"` stamp badges onto craft tooltips. No `//` slashes or `·` dot chains.
