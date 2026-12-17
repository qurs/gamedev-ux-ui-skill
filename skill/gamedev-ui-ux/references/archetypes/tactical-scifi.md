# Archetype: Tactical / Sci-Fi / Mecha (Original World-Derived Craft)

## Art Direction Principle (Zero Templates!)
Never default to generic dark charcoal + amber chamfered boxes, nor purple-cyan cyber-neon, nor beige-terracotta comic borders. Before writing CSS, anchor the UI in **one real physical object from this specific world**:
- *Examples of genuinely distinct human directions*: a cold naval submarine fire-control console, a stark white aerospace avionics manual, a weathered olive field-radio plate, an optical glass-etch targeting reticle, or a brutalist industrial factory display.
- **Derive palette, polarity (light or dark), and typography fresh from that physical anchor** — never reuse canned swatches across different sci-fi games.

## Game UX & Anti-Slop Rules
- **HUD Over Live Gameplay**: Keep persistent HUD uncluttered, crisp, and borderless where contrast allows — stepping up to solid high-contrast backing *only* where bright sky or explosions threaten legibility. One unified typographic family across all corners.
- **No `//` `·` Telemetry Slop**: Never concatenate labels with middle dots or double slashes (`SECTOR 04 // PRIMARY`), and never plaster static side accent stripes across every box.
- **Exact World-Space Hitboxes & Clean End-States**: Only make canvas/3D mech parts clickable when hit-testing matches exact projected part bounds with unmistakable hover outlines; otherwise let clean hardpoint controls drive focus cleanly. Craft `Deploy` / `Summary` screens with the same visual elegance and breathing room as the main garage.
- **Reactive Stage & Crisp Feel**: Selecting parts or testing systems must visually transform the centerpiece silhouette and stage lighting with snappy `85–115ms` tactile feedback.
