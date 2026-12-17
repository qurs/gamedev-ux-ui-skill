# UX System: Game Feel, Motion & Tactility (v4.0)

## 1. Press-Into-Shadow Arcade Tactility
Game buttons and interactive cards must feel **physically spring-loaded**, never like soft flat web links:
- **Resting**: Crisp `2–3px` solid ink border + hard offset shadow (`4px 4px 0 var(--ink)`) or carved 9-slice depth.
- **Hover / Keyboard Focus (`85–110ms`, `cubic-bezier(0.2, 0.9, 0.3, 1)`)**: Bold physical pull (`translate(-2px, -2px)` with shadow expanding to `6px 6px 0`, OR crisp directional menu kick `translateX(8–10px)` + bold high-contrast fill/accent swap).
- **Active / Press (`55–65ms`, `ease-out`)**: Slam physically down into the shadow (`translate(3px, 3px)` with shadow collapsing to `1px 1px 0`) — unmistakable mechanical actuation.
- **Major Action Confirm (`130–170ms`)**: Crisp whole-stage micro-impulse (`2–3px` directional kick or brief bright graphic flash / particle burst on `Deploy`, `Infuse`, `Buy`, `Launch`) — **NEVER** cheesy tilted rubber-stamp badges (`CLAIMED`, `ARMED`) slamming onto cards!

## 2. Reactive Stage Choreography
The background is a **living theatrical stage**, not static wallpaper:
- **View Transitions (`170–230ms`, `cubic-bezier(0.18, 0.92, 0.28, 1)`)**: When moving between views (`Main Menu <-> Loadout`, `Talk <-> Trade`, `Games <-> Devlog`, `Pause`), smoothly shift the bold graphic backdrop bands, lighting angle, and centerpiece scale/position in sync with the UI panel — always interruptible by rapid input.
- **Selection Feedback**: Focusing a different weapon, mech part, rune, or game should immediately echo across the stage (accent plane recolor, hero pose/weapon swap, reactive light shift).

## 3. Hard Performance & Motion Rules
- Animate **only GPU-composited properties** (`transform`, `opacity`, `clip-path`). Never animate `width`, `height`, or `padding` on interactive controls.
- Avoid slow rubbery spring overshoot (`>1.35` bezier bounce) on routine controls.
- Honor `prefers-reduced-motion` / in-game "Reduce UI Motion" by collapsing stage motion to clean `60ms` opacity shifts.

## 4. UI Audio Discipline
- **Strictly ban raw browser `createOscillator()` beeps** — cheap synthetic audio ruins perceived craft instantly.
- Keep UI cleanly silent by default unless real foley/filtered acoustic assets are explicitly engineered.
