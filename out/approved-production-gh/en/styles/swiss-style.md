# Swiss Style / 瑞士风格

> Styles · `id: swiss-style`

A visual language of objective grids and typography: strict mathematical grids, sans-serif faces, flush-left setting, black and white plus one accent (classically red). Order comes from whitespace and type scale. Decoration is noise; the goal is information read along the shortest path.

**Aliases:** 瑞士风格 · 瑞士平面设计 · 国际主义排版风格 · 网格排版风格 · 黑白红海报风 · Helvetica风格 · International Typographic Style · Swiss Design

**Category:** Style / Visual Language

## When to use

- Design systems, museums and institutions that need objective rigor
- Data, documentation and catalog content that is inherently structured
- Posters and covers that thrive on typographic tension

## When not to use

- Brands needing warmth, approachability or playfulness
- Unstructured content — a strict grid only amplifies the mess
- Reading contexts dominated by CJK and serif mixes — the idiom misfits

## Variants

- **Zurich School** (苏黎世学派) — Josef Müller-Brockmann's strict modular grid
- **Basel School** (巴塞尔学派) — Emil Ruder and Armin Hofmann — typographic rhythm first
- **New Swiss** (新瑞士) — Contemporary web-flavored Swiss with mono type and hairlines

## Design spec

- **typography:** Helvetica-style sans; bold uppercase headlines
- **color:** Paper grey, pure black, signal red #E63312
- **border:** 1px solid black column rules
- **shadow:** Zero shadows — strictly flat
- **spacing:** Strict modular grid, consistent gutters
- **motion:** Near-instant colour swaps within 100ms, no eased movement
- **states:** Hover switches to signal red or knock-out white; focus shows a visible 2px black solid frame; active inverts the block; disabled drops to grey; error uses signal red at a heavier weight

## Implementation

**CSS:** `grid` `font-family: Helvetica` `text-align: left` `letter-spacing` `border-top: 2px solid`

Grid first: a 12-column or simple 3×3 grid that every element snaps to — no arbitrary spacing. One sans family (Helvetica/Inter/Neue Haas); hierarchy from size jumps (e.g. 12/48px), not weight ramps; flush-left text, centered setting banned. Black, white, grey plus a single red that only marks indices and key rules. Separate with two rule weights (2px/1px).

## Agent task prompt

```text
Build the full /en/styles/swiss-style/ page. Display direction: ORDNUNG / 02; Order is a visual language.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "art notes controls" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Zurich School, Basel School, New Swiss. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 80ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Swiss Style: strict grid typography, sans-serif, flush-left, black-and-white with a single red accent, hierarchy from scale contrast and whitespace."

**Design:** "Swiss style spec: white ground, black Helvetica (or Inter); a 12-column grid everything aligns to; headings at 4x+ body size; one red #E30613 for indices and heavy rules only; generous modular whitespace (multiples of 8); no shadows, gradients or big radii. Dark mode: near-black ground, inverted text, red retained."

**Implementation:** Build the full /en/styles/swiss-style/ page. Display direction: ORDNUNG / 02; Order is a visual language.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "art notes controls" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Zurich School, Basel School, New Swiss. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 80ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [minimalism](/interface-atlas-web/en/styles/minimalism) — Similar
- [editorial](/interface-atlas-web/en/styles/editorial) — Similar
- [bauhaus](/interface-atlas-web/en/styles/bauhaus) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects
- [table](/interface-atlas-web/en/components/table) — Affects

## Sources

- [Wikipedia — International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style)
- [Design reviewed — Swiss Style Principles](https://www.designreviewed.com/swiss-style/)

---

JSON: `/interface-atlas-web/api/concept/styles/swiss-style.json` · Site: /interface-atlas-web/en/styles/swiss-style
