# Corporate Memphis / 企业孟菲斯

> Styles · `id: corporate-memphis`

Flat abstract human figures and a limited solid palette as the friendly big-tech illustration look: small heads, exaggerated limbs, no facial detail, purple-yellow-peach blocks in rounded compositions. Cheap to mass-produce — and therefore highly homogenous.

**Aliases:** 企业孟菲斯 · 大厂插画风 · 蓝色小人插画 · 长手长脚扁平小人 · 科技公司插画风 · Alegria · Big Tech illustration · flat blob people

**Category:** Style / Visual Language

## When to use

- SaaS empty states, onboarding and marketing spots that need non-threatening friendliness
- Illustration systems produced by many hands that must stay consistent
- Abstract values of inclusion, collaboration and access

## When not to use

- Brands that need distinction — this look drowns you in big-tech sameness
- Premium, craft or serious subjects that flat figures cannot carry
- Explaining concrete product mechanics — abstract figures cannot

## Variants

- **Memphis people** (经典人形) — Small-headed long-limbed figures in exaggerated poses
- **Abstract shapes** (抽象色块) — No figures — rounded rectangles, dots and arcs only
- **Gradient flat** (渐变扁平) — Flat shapes washed with two-stop gradients

## Design spec

- **typography:** Geometric sans at medium weight, airy leading
- **color:** Purple #7B61FF, yellow #FAD141, peach #F48196, non-realistic skin
- **border:** No outlines — fills meet directly
- **shadow:** No shadows, flat fills only
- **spacing:** Airy padding, illustration and copy in split columns
- **motion:** 150–200ms flat fill colour swaps, no movement
- **states:** Hover switches to an adjacent fill; focus shows a visible 2px violet frame; active uses a darker flat fill; disabled reduces opacity; error uses a peach fill

## Implementation

**CSS:** `border-radius: 999px` `background: #7B61FF` `clip-path: ellipse()` `fill (SVG)` `no box-shadow`

Build illustrations from SVG or solid blocks: circle heads, rounded-rectangle torsos, limbs as thick round-cap strokes. Lock the palette to 3–5 colors; skin is blue, purple or green for abstract inclusivity. No outlines, gradients or shadows — flat fills only. UI follows the same source: pill buttons, borderless cards, airy padding. Dark mode swaps the ground but keeps the same saturated set.

## Agent task prompt

```text
Build the full /en/styles/corporate-memphis/ page. Display direction: BUILD IT TOGETHER; Good interfaces are built together.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art prompt" "notes controls prompt" "notes variants variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Memphis people, Abstract shapes, Gradient flat. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Corporate Memphis style: flat abstract figures with exaggerated limbs, a limited purple-yellow-peach palette and rounded solid shapes.

**Design:** "Corporate Memphis spec: primary purple #7B61FF, yellow #FAD141, peach #F48196, teal accent #14C88C, non-realistic skin like #86CCCA; illustrations strictly flat with no strokes or shadows; geometric sans (Poppins/Nunito family) at medium weight; full-pill buttons and borderless cards separated by fill; airy whitespace with illustration taking 40–60% of the hero; dark mode on deep purple-black with saturation kept."

**Implementation:** Build the full /en/styles/corporate-memphis/ page. Display direction: BUILD IT TOGETHER; Good interfaces are built together.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art prompt" "notes controls prompt" "notes variants variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Memphis people, Abstract shapes, Gradient flat. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [flat-design](/interface-atlas-web/en/styles/flat-design) — Similar
- [memphis](/interface-atlas-web/en/styles/memphis) — Alternative
- [organic](/interface-atlas-web/en/styles/organic) — Alternative
- [empty-state](/interface-atlas-web/en/patterns/empty-state) — Used with
- [onboarding-tour](/interface-atlas-web/en/patterns/onboarding-tour) — Used with
- [card](/interface-atlas-web/en/components/card) — Affects

## Confusable

- [memphis](/interface-atlas-web/en/styles/memphis) — Corporate Memphis is post-2017 flat figure illustration; Memphis is the 1980s Milano dots-and-squiggles movement.

## Sources

- [Wikipedia — Corporate Memphis](https://en.wikipedia.org/wiki/Corporate_Memphis)
- [Wikipedia — Flat design](https://en.wikipedia.org/wiki/Flat_design)

---

JSON: `/interface-atlas-web/api/concept/styles/corporate-memphis.json` · Site: /interface-atlas-web/en/styles/corporate-memphis
