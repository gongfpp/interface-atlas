# Memphis Design / 孟菲斯风格

> Styles · `id: memphis`

The postmodern anti-functionalist language: squiggles, dots, zigzags and confetti spots in saturated clashing colors with bold black outlines, deliberately breaking grids and order. It embraces the cheap and the festive — happily ugly against modernist good taste.

**Aliases:** 孟菲斯风格 · 孟菲斯设计 · 八十年代波普风 · 波点波浪线装饰风 · 彩色几何涂鸦风 · 水磨石撞色风 · Memphis Milano · Postmodern Pop

**Category:** Style / Visual Language

## When to use

- Streetwear, toys, parties and festivals that need joyful energy
- Children and creative education products — festive, non-threatening
- Short campaigns that must be unforgettable at a glance

## When not to use

- Tools and reading products used for long focused sessions
- Premium, restrained brands or serious decision-makers
- Dense interfaces where decoration drowns function

## Variants

- **Classic Memphis** (经典孟菲斯) — Ettore Sottsass — black-and-white ground, big blobs, squiggles
- **Terrazzo** (水磨石) — Confetti fragments across the surface — density as texture
- **Neo-Memphis** (新孟菲斯) — Web-adapted — more whitespace, thinner outlines

## Design spec

- **typography:** Bold sans with playful type
- **color:** Cream base; pink #FF5C8A, yellow #FFD23F, teal #3EC6A8
- **border:** 2px black outlines
- **shadow:** 4px 4px 0 offset hard shadows
- **spacing:** Deliberately tilted, misaligned
- **motion:** 150ms light bouncy offsets with a short ease-out; honour prefers-reduced-motion
- **states:** Hover offsets and deepens the hard shadow; focus shows a visible 2px black frame; active shifts flush to the shadow; disabled desaturates without shifting; error uses a pink accent

## Implementation

**CSS:** `background-image: radial-gradient` `border: 3px solid #000` `box-shadow: 5px 5px 0` `border-radius: 50%` `clip-path`

The classic recipe: a black-and-white geometric ground (dots via tiled radial-gradient, stripes via repeating-linear-gradient); elements in saturated clashes (lemon, coral, lake blue, violet) with 2–3px black outlines and offset solid shadows; squiggles and zigzags as SVG or clip-path, capped at three to five. Dark mode swaps black for ink blue and keeps the saturation.

## Agent task prompt

```text
Build the full /en/styles/memphis/ page. Display direction: BREAK THE GRID.; Colour, geometry and a little disorder.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "notes art controls" "notes prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic Memphis, Terrazzo, Neo-Memphis. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Memphis Design style: squiggles, dots and zigzags in saturated clashing colors with bold black outlines and offset shadows — festive, anti-order, postmodern."

**Design:** "Memphis spec: a black-and-white dot or stripe geometric ground; blocks in lemon #FFD53D, coral #FF6B6B, lake blue #4D96FF, violet #B388FF with 3px black borders and 5px offset solid shadows; three to five squiggles, zigzags and confetti shapes; chunky sans type, slightly tilted OK. Dark mode on ink blue #14143C with saturation kept."

**Implementation:** Build the full /en/styles/memphis/ page. Display direction: BREAK THE GRID.; Colour, geometry and a little disorder.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "notes art controls" "notes prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic Memphis, Terrazzo, Neo-Memphis. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [bauhaus](/interface-atlas-web/en/styles/bauhaus) — Similar
- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Similar
- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Memphis Milano](https://memphis-milano.com/)
- [Wikipedia — Memphis Group](https://en.wikipedia.org/wiki/Memphis_Group)

---

JSON: `/interface-atlas-web/api/concept/styles/memphis.json` · Site: /interface-atlas-web/en/styles/memphis
