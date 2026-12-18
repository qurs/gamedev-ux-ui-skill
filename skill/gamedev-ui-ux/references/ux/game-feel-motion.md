# UX System: Game Feel, Motion & Tactility (v7.1)

## 1. Bold Game-Matched Tactility (Never Timid, Never One-Size-Fits-All)
Game controls must feel **unmistakably alive, physical, and singular**, with kinetic feedback authored natively for THIS game's UX & visual universe — never a barely-visible opacity tint, and never forcing one hardcoded timing or easing recipe onto every game:

- **Choose the Right Physical Cadence for THIS Game**:
  - **Ballistic / Razor-Cut** (`0–65ms`): Instantaneous graphic cut, harsh contrast inversion, zero softening.
  - **Mechanical Detent** (`70–115ms` crisp ease-out): Taut switch snap, optical bracket lock, directional displacement.
  - **Heavy Industrial / Monumental** (`120–180ms` weighted deceleration): Physical inertia, deep compression, authoritative settling.
  - **Playful / Arcade / Elastic** (intentional spring or squash-and-stretch overshoot): Expressive rubberhose or tactile toy bounce when earned by the game's energy — always snappy enough that rapid clicking never feels laggy or stuck.
- **Hover / Keyboard Focus**: Decisive physical or theatrical transformation native to the interface (geometric shear, aperture reveal, reticle lock, typographic scale/tracking surge, live scene lighting/pose swap, shadow compression, or optical focus shift).
- **Active / Press**: Unmistakable physical actuation confirming every click or gamepad press.
- **Major Action Confirm**: Visceral whole-stage payoff — surface flash, particle/ember burst, camera/frame recoil, or kinetic stage shift on `Deploy`, `Infuse`, `Buy`, `Launch` — **NEVER** cheesy tilted rubber-stamp badges (`CLAIMED`, `ARMED`) slamming onto cards.

## 2. Reactive Stage Choreography
The background is a **living theatrical stage**, not static wallpaper:
- **Interruptible View Transitions**: Whenever switching views (`Menu <-> Loadout`, `Talk <-> Trade`, `Contracts <-> Crew`, `Pause`), choreograph backdrop framing, lighting, camera angle, or sculptural apertures in sync — **always immediately interruptible** by rapid player input so fast navigation never queues up sluggishly.
- **Selection Echo**: Focusing a different weapon, part, rune, card, or district should immediately echo across the stage (pose/model swap, lighting shift, focal transform, or camera movement).

## 3. Hard Performance & Accessibility Rules
- Animate **GPU-composited properties** (`transform`, `opacity`, `clip-path`, or GPU shaders) — avoid animating layout-thrashing properties (`width`, `height`, `padding`, `top/left`) on routine interactive controls.
- Keep routine input response immediate — never lock the player out of clicking or navigating while a decorative animation finishes.
- Honor `prefers-reduced-motion` / in-game "Reduce UI Motion" by collapsing kinetic movement to crisp, immediate state transitions.

## 4. UI Audio Discipline
- **Strictly ban raw browser `createOscillator()` beeps** — cheap synthetic audio ruins perceived craft instantly.
- Keep UI cleanly silent by default unless genuine foley/filtered acoustic assets are explicitly engineered.
