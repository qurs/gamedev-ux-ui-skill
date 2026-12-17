# Engine Adapter: Horizon (Custom Minecraft Interfaces in Rust)

Specialized guidelines for custom voxel/Minecraft interfaces built in Rust (Horizon ecosystem and custom Rust-driven voxel UI clients/servers).

## 1. Authentic Voxel Craft Without Dated Clutter or Dark-Box Slop
- **Tactile Beveled 9-Slice Architecture**: Render windows, panels, hotbars, and inventory cells with crisp pixel-aligned 9-slice textures (or procedural pixel bevels: recessed dark top/left inner edge, subtle light bottom/right lip inside slots; raised directional rim on window frames). Never flatten voxel inventories into sterile web-admin 1px gray tables.
- **Integer Pixel Scaling**: Derive UI scale strictly as integer multiples (`1x`, `2x`, `3x`, `4x` based on viewport height and user GUI scale setting). Snap every slot coordinate, icon quad, and 9-slice border to whole physical pixels with nearest-neighbor sampling (`FilterMode::Nearest`) so sprites and borders stay razor-sharp.
- **No Slop Telemetry Chrome**: Never decorate chunk/server overlays or chest headers with `HORIZON // CHUNK 48,-12` or `BIOME: BASALT · 20.0 TPS · 18MS` dot/slash chains. Group clean coordinates, TPS/ping badges, or container titles spatially with crisp icons and short labels.

## 2. Inventory, Slot & Tooltip Ergonomics
- **Slot-Level Visual Signifiers (Never Hidden Behind Hover)**:
  - Render item **rarity** directly on the slot (subtle colored corner pip, tinted inner bezel, or refined background sheen behind the sprite).
  - Render **stack counts** bottom-right in crisp pixel/mono numerals with a 1px dark drop shadow (`tabular-nums`).
  - Render **durability** as a clean 2px inset bottom micro-bar only when damaged (`durability < max`).
  - Render **cooldowns / disabled states** with crisp semi-opaque vertical sweep overlays directly over the slot icon.
- **1-Click Inline Quick-Craft & 2-Zone Budget**: Never crush Backpack + Permanent Wide Inspector + Multi-Tab Craft into 3 crowded columns. Keep a clean **2-Zone layout**: generous Backpack + Hotbar on one side, lean 1-click Quick-Craft strip on the other, and a compact rock-steady anchored tooltip on hover/focus.
- **Frictionless Direct Manipulation**: Always support native **Drag-and-Drop** (grab item -> clear drop-target highlight -> release to move/swap) alongside **`Shift+Click`** instant backpack ↔ hotbar transfer — never force clunky click-to-stick-on-cursor-only movement.
- **Rock-Steady Non-Jumping Tooltips**:
  - Anchor tooltips cleanly next to the hovered slot (auto-flipping left/right strictly at viewport edge, never overlapping the hovered slot itself).
  - Keep consistent horizontal padding, fixed max-width, and clean vertical cadence: `[Item Name + Rarity]` -> `[Concise Stat Lines / Equipped Delta]` -> `[Optional 1-line Note]`. Never jump height erratically or stuff long lore walls into common materials.

## 3. Rust Architecture & State Sync Hygiene
- **Immediate Visual Feedback + Server Reconciliation**: Play crisp `80–100ms` slot select/pickup response locally on click, reconciling authoritative Rust server inventory diffs smoothly without snapping or flickering the hovered tooltip.
- **Zero-Alloc Hot Path**: Keep per-frame HUD and slot rendering allocation-free (pre-built icon atlas UV handles, cached glyph layouts for item counts, fixed-capacity slot state slices).
- **Real Input Wiring**: Wire full keyboard + mouse ergonomics (`1–9` hotbar jump, `Shift+Click` quick transfer, `Right-Click` split stack, `Q` drop, `Esc`/`E` close, arrow/gamepad grid navigation) and never render a keybind prompt that isn't hooked into the input dispatcher.
