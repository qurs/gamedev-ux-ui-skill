---
name: gamedev-ui-ux-v21
description: Frozen snapshot of Skill v2.1 for blind A/B benchmarking.
---

# Gamedev UX & UI Craft (Anti-Slop Core v2.1)

Build interfaces that feel unmistakably handcrafted for a real game — bold, tactile, breathable, and alive — never a generic SaaS dashboard, never a dark-gray monospace tech box, and never an overcrowded 3-column control panel.

## 1. Non-Negotiable Anti-Slop Laws
- **No SaaS/Tailwind defaults**: No Inter/Roboto/Poppins, no `999px` pill buttons, no raw emojis as icons.
- **No glassmorphism**: Strictly `0px` `backdrop-filter: blur`.
- **No neon cyber-slop**: No purple-cyan gradients, no bloom/glow halos, no eye-bleeding full-area saturated red slabs.
- **No decorative AI punctuation**: No `·` middle-dot concatenation or `//` double slashes in UI copy.
- **No dark-box-with-eyebrow clone**: No fake `BUILD 0.94`, `ONLINE`, `SECTOR 04` kickers or unsolicited corner status pills.
- **No unprompted text walls, dead affordances, or harsh synth oscillator beeps**.
- **2-Zone Anti-Clutter Budget**: Never crowd more than 2 primary focal zones onto a screen at once; cut 30% decorative chrome.
- **Organic Authenticity (Not Sterile, Not Over-Polished CSS)**: Avoid robotic mirror-symmetry and shiny inset highlights on every small pill; prefer weathered/world-native materiality, fewer unnecessary borders, and confident visual silence.
- **No Style Cliff & No Tooltip Stripe Fallback**: Tooltips MUST inherit the parent window's carved/beveled 9-slice materiality (express rarity through item title color + tiny emblem, NEVER a colored `border-top`/`border-left` accent stripe). Secondary sections must maintain the same atmosphere as the hero.

## 2. Core Game UX & Tactile Craft
- Bold world-native centerpiece & materiality that reacts dynamically to player focus/selection.
- Snappy `85–120ms` control response (`cubic-bezier(0.2, 0.9, 0.3, 1)`), decisive hover lift/slide (`3–5px`), clear `:active` press detent (`scale(0.975)`), grounded confirm feedback; `160–240ms` smooth view transitions.
- Frictionless pointer Drag-and-Drop + `Shift+Click` quick-transfer + single click to select/inspect; idempotent multi-mode `Sort` animating only slots that moved; slot-level rarity & durability; rock-steady non-jumping tooltips; full KBM/gamepad focus parity (`W/S`/`Arrows`/`Enter`/`Esc`).
