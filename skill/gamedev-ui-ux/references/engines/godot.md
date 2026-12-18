# Engine Adapter: Godot (Control Nodes, Theme, StyleBox, UI Shaders)

## 1. Idiomatic Scene & Container Architecture
- **Anchor + Container First**: Never position responsive HUD/menu nodes with hardcoded pixel coordinates. Use `MarginContainer` (safe margins), `VBoxContainer`/`HBoxContainer`, `GridContainer` (inventories), and `PanelContainer` (or custom radial/spatial `Control` layouts with responsive anchors) with proper `size_flags_horizontal` / `size_flags_vertical`.
- **Single Source of Truth `Theme` Resource**: Define colors, fonts (`FontVariation` with spacing/kerning), `StyleBox` states (`normal`, `hover`, `pressed`, `focus`, `disabled`), and icon overrides inside a dedicated `.tres` `Theme` resource rather than scattering per-node theme overrides.
- **Authored Material & Shader Craft**:
  - For pixel-art or textured handcrafted frames: use `StyleBoxTexture` with explicit 9-patch `texture_margin_*` and `axis_stretch_horizontal/vertical = TILE` or `STRETCH`, setting texture filter to `CanvasItem.TEXTURE_FILTER_NEAREST` for crisp pixel art.
  - For graphic, sculptural, or custom-shader UI: use `StyleBoxFlat` (with deliberate `border_width_*`, `corner_radius_*`, `skew`, `shadow_*`) or bespoke `CanvasItem` shaders (`BackBufferCopy` optical refraction, CRT/phosphor, ink grain, aperture masks, bloom, metallic sweeps) matching THIS game's approved visual universe.

## 2. Game Feel & Motion in Godot
- Drive interruptible transitions via `create_tween()` matching THIS game's physical cadence (`Tween.TRANS_EXPO`, `TRANS_QUINT`, `TRANS_BACK`, `TRANS_SPRING`, or instantaneous cut) — always kill/replace any active tween on rapid hover/focus changes so fast input never queues sluggishly.
- Animate `position`/`scale`/`rotation` (setting `pivot_offset = size * 0.5`) or `modulate`/`self_modulate`, avoiding container layout reflows (`custom_minimum_size` tweens cause jitter).
- Keep `CanvasItem` shaders GPU-efficient and intentional so frame pacing stays locked during heavy combat.

## 3. Input & Focus Graph Parity
- Wire explicit `focus_neighbor_top/bottom/left/right` across grids, radial menus, and side panels (`focus_mode = Control.FOCUS_ALL`), and call `grab_focus()` on the default action (`Resume`, `Continue`, Slot 0) whenever a screen opens.
- Sync mouse hover to focus (`mouse_entered -> grab_focus()`) so switching between KBM and controller never leaves dual highlights.
- Set `mouse_filter = Control.MOUSE_FILTER_IGNORE` on passive HUD containers/labels so clicks pass cleanly to gameplay.
- Configure `Project Settings -> Display -> Window -> Stretch` (`canvas_items` for crisp vector/HD UI, or `viewport` / integer `scale_mode = integer` for pixel-perfect voxel UI).
