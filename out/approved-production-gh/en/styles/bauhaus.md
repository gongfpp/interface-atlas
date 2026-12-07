# Bauhaus / 包豪斯

> Styles · `id: bauhaus`

A visual language of playing composition with geometry: circle, triangle and square in primary red, yellow and blue plus black, asymmetric yet balanced. Decoration obeys function — every plane and line carries structure, and a poster reads as a study in geometric relations.

**Aliases:** 包豪斯 · 包豪斯风格 · 几何构成主义 · 红黄蓝几何风 · 原色几何设计 · 圆三角方构成 · Bauhaus Design · Geometric Abstraction

**Category:** Style / Visual Language

## When to use

- Brands, posters and campaign pages that want bold graphic identity
- Education and creative tools — composing and making
- Hero visuals with few elements and high impact needs

## When not to use

- Data-dense UIs where geometric play hurts readability
- Long reading sessions — the visual noise accumulates
- Locked brand palettes that cannot yield to primaries

## Variants

- **Weimar** (魏玛时期) — Expressionist warmth under Itten's color theory
- **Dessau** (德绍时期) — The classic phase — rational geometry and primaries
- **Contemporary Bauhaus** (当代包豪斯) — Web-era constructivism with bolder whitespace and motion

## Design spec

- **typography:** Bauhaus geometric sans, uppercase
- **color:** Cream base; red #E23B2E, blue #21409A, yellow #F2B705
- **border:** Zero radius with thin black rules
- **shadow:** No shadows
- **spacing:** Compositional whitespace around geometry
- **motion:** Primary-colour swaps within 100ms, no eased movement
- **states:** Hover swaps to another primary; focus shows a visible 2px black frame; active inverts the block; disabled drops to greyscale; error uses red #E23B2E

## Implementation

**CSS:** `background: #D93025` `clip-path` `border-radius: 50%` `grid` `mix-blend-mode`

Give the primaries fixed roles: red as the hero plane, yellow the warm accent, blue the cool one, black for type and structural lines. Balance asymmetrically — one large form plus one or two structural lines and a small solid; shapes should touch or overlap, never float. Use border-radius: 50% and clip-path triangles instead of image assets. Whitespace is a compositional material too.

## Agent task prompt

```text
Build the full /en/styles/bauhaus/ page. Display direction: BAU / HAUS; Geometry builds clarity.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title variants variants notes" "title art art controls" "title prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Weimar, Dessau, Contemporary Bauhaus. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 80ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Bauhaus style: compositions of circle, triangle and square in primary red, yellow and blue with black, asymmetrically balanced, form follows function."

**Design:** "Bauhaus spec: cream #F4EFE6 or black ground; hero geometry (at least two of red circle, yellow triangle, blue square) interlocking with type; black geometric sans, uppercase or heavy; no gradients, shadows or textures; asymmetric yet balanced. Dark mode on near-black with primaries lifted one step."

**Implementation:** Build the full /en/styles/bauhaus/ page. Display direction: BAU / HAUS; Geometry builds clarity.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title variants variants notes" "title art art controls" "title prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Weimar, Dessau, Contemporary Bauhaus. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 80ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [swiss-style](/interface-atlas-web/en/styles/swiss-style) — Similar
- [memphis](/interface-atlas-web/en/styles/memphis) — Similar
- [flat-design](/interface-atlas-web/en/styles/flat-design) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Bauhaus Dessau Foundation](https://www.bauhaus-dessau.de/en/)
- [Wikipedia — Bauhaus](https://en.wikipedia.org/wiki/Bauhaus)

---

JSON: `/interface-atlas-web/api/concept/styles/bauhaus.json` · Site: /interface-atlas-web/en/styles/bauhaus
