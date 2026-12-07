# Cyberpunk / 赛博朋克

> Styles · `id: cyberpunk`

"High tech, low life" as a visual language: neon cyan and magenta edges cut through a near-black ground, monospace type and terminal glyphs run throughout, and scanlines plus glitch offsets suggest overloaded systems. Light is sliced out of darkness — the screen feels hijacked.

**Aliases:** 赛博朋克 · 赛博风格 · 霓虹故障风 · 黑底荧光紫青 · 数字废土风 · 黑客终端风 · Cyberpunk UI · Neon Glitch

**Category:** Style / Visual Language

## When to use

- Games, sci-fi projects and hacker communities where style is worldbuilding
- Music, club and esports brands signaling subculture
- Already-dark products that can layer neon accents cheaply

## When not to use

- Accessibility-critical reading — neon flicker and contrast hurt
- Enterprise contexts where subculture erodes trust
- Existing light-theme systems — a hard pivot is costly

## Variants

- **Neon City** (霓虹都市) — Cyan-magenta duo like a Ghost in the Shell nightscape
- **Terminal Hacker** (终端黑客) — Monochrome phosphor green or amber on CRT
- **Glitch Art** (故障艺术) — RGB channel offsets and datamosh strips take over

## Design spec

- **typography:** Monospace type with neon glow titles
- **color:** Night navy #0B0F1A with cyan #00E5FF
- **border:** 1px neon cyan borders, tiny radius
- **shadow:** Cyan neon glow shadows
- **spacing:** Terminal-dense layout
- **motion:** 120ms neon ignition transitions; honour prefers-reduced-motion
- **states:** Hover brightens the cyan neon; focus shows a visible 2px cyan outline; active flickers inverted once; disabled fades to dim grey without glow; error uses magenta neon

## Implementation

**CSS:** `box-shadow: 0 0 8px #0ff` `text-shadow` `clip-path` `@keyframes signal-connect` `repeating-linear-gradient`

NEON://CITY uses midnight blue-black, solid cyan rules and high-contrast monospace type. An original three-district signal map replaces the chart; the decorative map is not an interactive control. Reduce ambient glow and card fills. The terminal exposes real connection text, gear checkboxes and a single stepped signal animation, without perpetual flashing.

## Agent task prompt

```text
Build the full /en/styles/cyberpunk/ page. Display direction: SIGNAL / ACCESS; Beneath the neon, the interface is a city.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "notes art controls" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Neon City, Terminal Hacker, Glitch Art. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 120ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Cyberpunk style: near-black ground, glowing neon cyan and magenta edges, corner-cut panels, monospace terminal type, scanlines and glitch accents."

**Design:** "Cyberpunk spec: ground #0d0b14; neon cyan #00E5FF primary, magenta #FF2E88 secondary, glow radius under 8px; corner-cut panels via clip-path with 1px neon borders and faint glow; monospace type (JetBrains Mono/system mono); headings with two-layer RGB offset; scanline overlay at 0.05 opacity; hover brightens borders. Dark only — a light ground contradicts the style."

**Implementation:** Build the full /en/styles/cyberpunk/ page. Display direction: SIGNAL / ACCESS; Beneath the neon, the interface is a city.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "notes art controls" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Neon City, Terminal Hacker, Glitch Art. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 120ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [retro-futurism](/interface-atlas-web/en/styles/retro-futurism) — Similar
- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Similar
- [input](/interface-atlas-web/en/components/input) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Wikipedia — Cyberpunk derivatives](https://en.wikipedia.org/wiki/Cyberpunk_derivatives)
- [MDN — CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)

---

JSON: `/interface-atlas-web/api/concept/styles/cyberpunk.json` · Site: /interface-atlas-web/en/styles/cyberpunk
