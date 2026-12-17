# UX System: Game Feel, Motion & Tactility (v6.0)

## 1. World-Matched Arcade Tactility (Never Flat, Never One-Size-Fits-All)
Game controls must feel **physically responsive and immediate**, with visual feedback crafted natively to the game's own material and aesthetic (never forcing one universal thick-bordered box animation onto every genre):

- **Hover / Keyboard Focus (`85–110ms`, `cubic-bezier(0.2, 0.9, 0.3, 1)`)**: Decisive, unmistakably physical feedback matching the world (directional slide, elevation lift, luminance/edge catch, bevel brighten, or contrast inversion — never a timid barely-visible opacity shift).
- **Active / Press (`55–65ms`, `ease-out`)**: Unmistakable physical depression (`translateY(1.5px) scale(0.975)` or crisp bevel/shadow compression) confirming mechanical actuation.
- **Major Action Confirm (`130–170ms`)**: Grounded visual payoff — brief surface flash, particle/ember burst, or subtle `2–3px` whole-stage micro-impulse on `Deploy`, `Infuse`, `Buy`, `Launch` — **NEVER** cheesy tilted rubber-stamp badges (`CLAIMED`, `ARMED`) slamming onto cards!

## 2. Reactive Stage Choreography
The background is a **living theatrical stage**, not static wallpaper:
- **View Transitions (`170–230ms`, `cubic-bezier(0.18, 0.92, 0.28, 1)`)**: Smoothly shift world lighting, backdrop graphic planes, and centerpiece framing whenever switching views (`Menu <-> Loadout`, `Talk <-> Trade`, `Contracts <-> Crew`, `Pause`) — always interruptible by rapid input.
- **Selection Echo**: Focusing a different weapon, part, rune, card, or district should immediately echo across the stage (pose/weapon swap, lighting shift, subtle camera parallax).

## 3. Hard Performance & Motion Rules
- Animate **only GPU-composited properties** (`transform`, `opacity`, `clip-path`). Never animate `width`, `height`, or `padding` on interactive controls.
- Avoid sluggish rubbery spring overshoot (`>1.35` bezier bounce) on routine controls.
- Honor `prefers-reduced-motion` / in-game "Reduce UI Motion" by collapsing motion to clean `60ms` opacity shifts.

## 4. UI Audio Discipline
- **Strictly ban raw browser `createOscillator()` beeps** — cheap synthetic audio ruins perceived craft instantly.
- Keep UI cleanly silent by default unless real foley/filtered acoustic assets are explicitly engineered.
