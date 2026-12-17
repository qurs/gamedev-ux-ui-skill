# Archetype: Fantasy / RPG / Roguelike & Shops (Original World-Derived Craft)

## Art Direction Principle (Zero Templates!)
Fantasy UI spans wildly different human aesthetics — never stamp the same dark-brown coffee-shop box, the same beige+terracotta neobrutalist card, or the same dark slate + gold serif onto every fantasy game!
- Before coding, ask: **What physical craft exists in THIS game's world?**
  - *Dark / Gothic / Occult*: Illuminated charcoal velvet & hand-carved silver filigree, stark inked woodcut silhouettes floating frameless over candle smoke, tarnished stained-glass geometry, or weathered stone relief.
  - *Cozy / Storybook / Adventure*: Sunlit botanical watercolor & delicate hand-inked lines, woven alpine sky-canvas & painted timber signboards, crisp maritime cartography charts, or warm painted ceramic tiles — letting light, air, and real illustration lead instead of heavy black comic boxes.
- **Invent a fresh, world-native color harmony and one cohesive typographic voice** across Title, Altar/Dialogue, Shop, Pause, Settings, and Controls.

## Game UX & Anti-Slop Rules
- **Scannable Mechanics (Zero Text Walls)**: Cards, relics, and wares must be readable in < 2 seconds — bold custom artwork + short title + max 2 crisp mechanical lines.
- **No Sticker Stamps & No E-Commerce Pills**: Never slap tilted/boxed `"CLAIMED"` rubber-stamp badges onto cards, and never render Shopify `"20% OFF"` promo chips in a fantasy shop (show discounts organically through struck-through base coin price -> reduced price).
- **No White SaaS / Wellness-App Cards in Daylight Games**: Bright, botanical, or cozy games must NEVER use pure `#ffffff` rounded cards (`border-radius: 6–12px`) with thin pastel `1px` borders, soft elevation shadows, and Notion-style filter chips! Build daylight UI from tactile non-white materials (glazed stoneware, woven linen, painted timber, etched brass/glass, or frameless ink over living light) and resist cramming unsolicited filter bars + mini-grids + detail footers into one sidebar.
- **Breathable Pause, Dialogue & Shop UX**:
  - Keep `<= 2` focal zones so the character portrait, altar, or harbor scene breathes generously (45–55% of frame).
  - Compact world-preserving Pause Menu defaulting to `Resume` with complete, cleanly styled `Settings` (`Audio`, `Video`), `Controls`, and `Title` sub-views sharing the exact same typography.
  - Zero mid-click row teleportation when bookmarking/starring shop items or crew members.
