# Engine Adapter: Custom / Low-Level (Rust, C++, Dear ImGui, Bevy UI, RmlUi, SDL, LÖVE2D, Coherent/Noesis)

## 1. Escaping "Default Dev-Tool Gray"
Low-level UI toolkits (especially Dear ImGui and bare Bevy/SDL rects) scream "debug tool" if left on stock styles:
- **Dear ImGui**: Replace default rounded blue-gray chrome immediately via `ImGuiStyle` (`WindowRounding`, `FrameRounding`, `WindowBorderSize`, `ItemSpacing`, `FramePadding`, custom color table) + load a real intentional TTF/OTF font via `ImFontAtlas` (never ship stock `ProggyClean` in player-facing UI). Use `ImDrawList` (`AddRectFilled`, `AddImageNinePatch` / manual 9-slice UV splits, crisp native focus indicators, custom durability bars) for slots and custom HUD elements.
- **Bevy UI / Taffy Flexbox**: Structure with semantic marker components (`UiFocusNode`, `InventorySlot`, `TooltipAnchor`), crisp `UiRect` spacing, `ImageNode` with `NodeImageMode::Sliced(TextureSlicer { ... })` for authentic 9-slice frames, and deterministic systems that trigger hover/focus visual transitions on the exact input frame matching the game's kinetic cadence.
- **RmlUi / Coherent Gameface / Noesis (HTML/CSS/XAML-in-engine)**: Apply all style-agnostic Web craft & anti-slop rules (zero `·`/`//` slop strings, zero fake telemetry, zero SaaS default fonts, cohesive token variables), plus engine performance discipline: keep DOM flat, minimize full-screen repaint layers, prefer transform/opacity GPU layers, and pre-bake sprite atlases for icons.
- **SDL / LÖVE2D / Custom Immediate or Retained Renderer**:
  - Batch 9-slice frames and icon quads from a single texture atlas to keep draw calls minimal.
  - Snap all text baselines and sprite rects to integer screen pixels (`floor(x)`) to prevent sub-pixel shimmer.
  - Maintain an explicit retained focus graph (`FocusId`, directional neighbors, stack of modal focus contexts) so gamepad and keyboard navigation behave identically to native AAA engines.

## 2. Zero-Allocation & Frame-Stable Discipline
- Pre-format tabular numeric strings or write into reusable stack buffers (`arrayvec` / `snprintf`) for per-frame HUD counters — avoid heap churn on HUD ticks.
- Lock tooltip bounding boxes to fixed max-width and stable anchor quadrants (clamped inside viewport safe rect) so moving across inventory cells never causes layout jumps.
