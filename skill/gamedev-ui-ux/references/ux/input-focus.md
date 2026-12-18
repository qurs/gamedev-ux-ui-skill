# UX System: Multi-Input Parity & Focus Graphs

## 1. Input Honesty Rule
**Never display a hotkey badge (`[Q]`, `[E]`, `[SHIFT+CLICK]`, `[R]`) unless that exact key/modifier is genuinely bound and functional in the UI.** Dead keycap labels instantly expose AI-generated mockups.

## 2. Seamless KBM + Gamepad Parity
Design every menu, inventory, crafting screen, and hub for effortless operation with both Mouse+Keyboard and Controller:
- **Explicit Focus Graph**: Define logical `Up / Down / Left / Right` focus neighbors across grids, side drawers, and action bars. Wrap predictably or bridge smoothly between adjacent regions (e.g., pressing Right from the inventory grid enters the adjacent quick-craft drawer).
- **Zero Focus Traps**: Every sub-panel, dropdown, modal, and text search input must have a clear one-press exit (`Esc` / `B` / `Circle`) that restores focus to the exact parent element that opened it.
- **Dynamic Prompt Switching**: Display keyboard glyphs (`E`, `Tab`, `Esc`) when last input was KBM, and controller prompts (`A`, `RB`, `B`) when last input was gamepad — never crowd the screen with both simultaneously.
- **Hover-to-Focus Sync**: Moving the mouse over a menu row or slot should cleanly transfer logical focus to it so switching between mouse and keyboard never produces two simultaneous "selected" highlights.

## 3. Focus Affordance Craft
- Craft an **unmistakable, audacious focus signifier native to this screen's UX & visual language** (any bold physical shift, contrast inversion, kinetic cut/bar, optical bracket, typographic scale/weight lock, elevation lift, or luminance reveal + contextual action glyph — never a timid barely-visible opacity nudge, and never recycling one canned recipe blindly across unrelated games).
- On dense slot grids (inventories/hotbars), use a crisp high-contrast outer frame highlight that never clips or obscures item icons or stack counts.
- Never suppress `:focus-visible` outlines without providing a stronger custom focus treatment.

## 4. Affordance Honesty, List Stability & Fast Game Controls
- **Never Dress Static Labels Like Clickable Tabs**: Keep brand/screen titles visually distinct from navigation tabs (different container treatment, separation, never sharing identical tab boxes in the same strip).
- **Zero Duplicate Controls**: Never render two separate buttons that do the exact same thing (e.g. a `Rotate` button alongside a `SE/SW View` cycle button).
- **Zero Mid-Interaction Row Teleportation**: When toggling Favorite, Pin, or Ready on a row in a list (server browser, mod list, codex), update the row's visual state **in place** — NEVER instantly re-sort it away from under the user's cursor! Apply sorting only on explicit sort action, filter change, or screen re-entry.
- Support `Shift+Click` (quick-transfer / quick-craft max), `Right-Click` (split stack / quick-equip), `Tab` / `LB/RB` (category tabs), and immediate typing-safe shortcuts (always ignore global game hotkeys like `W/A/S/D` or `Space` whenever a search/text input has focus).
