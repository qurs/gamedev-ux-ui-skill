# Engine Adapter: Godot (Control Nodes, Theme, StyleBox, UI Shaders)

## 1. Idiomatic Scene & Container Architecture
- **Anchor + Container First**: Never position responsive HUD/menu nodes with hardcoded pixel coordinates. Use `MarginContainer` (safe margins), `VBoxContainer`/`HBoxContainer`, `GridContainer` (inventories), and `PanelContainer` with proper `size_flags_horizontal` / `size_flags_vertical`.
- **Single Source of Truth `Theme` Resource**: Define colors, fonts (`FontVariation` with spacing/kerning), `StyleBox` states (`normal`, `hover`, `pressed`, `focus`, `disabled`), and icon overrides inside a dedicated `.tres` `Theme` resource rather than scattering per-node theme overrides.
- **Zero-Blur Material Craft**:
  - For pixel-art or textured handcrafted frames: use `StyleBoxTexture` with explicit 9-patch `texture_margin_*` and `axis_stretch_horizontal/vertical = TILE` or `STRETCH`, setting texture filter to `CanvasItem.TEXTURE_FILTER_NEAREST` for crisp pixel art.
  - For sharp/editorial frames: use `StyleBoxFlat` with deliberate `border_width_*`, crisp `corner_radius_*` (0–2px sharp or intentional subtle corner), subtle `shadow_size` grounding, and zero blurry `BackBufferCopy` glassmorphism shaders.

## 2. Game Feel & Motion in Godot
- Drive `80–115ms` mechanical transitions via `create_tween().set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)` (always kill/replace previous tween on rapid hover/focus changes so fast input never queues sluggishly).
- Animate `position`/`scale` (setting `pivot_offset = size * 0.5`) or `modulate`/`self_modulate`, avoiding container layout reflows (`custom_minimum_size` tweens cause jitter).
- Use `CanvasItem` shaders sparingly for intentional world-native craft (subtle ink grain, metallic sheen sweep on focus, damage flash, quantized radial cooldown mask) — never rainbow neon bloom.

## 3. Input & Focus Graph Parity
- Wire explicit `focus_neighbor_top/bottom/left/right` across grids and side panels (`focus_mode = Control.FOCUS_ALL`), and call `grab_focus()` on the default action (`Resume`, `Continue`, Slot 0) whenever a screen opens.
- Sync mouse hover to focus (`mouse_entered -> grab_focus()`) so switching between KBM and controller never leaves dual highlights.
- Set `mouse_filter = Control.MOUSE_FILTER_IGNORE` on passive HUD containers/labels so clicks pass cleanly to gameplay.
- Configure `Project Settings -> Display -> Window -> Stretch` (`canvas_items` for crisp vector/HD UI, or `viewport` / integer `scale_mode = integer` for pixel-perfect voxel UI).
