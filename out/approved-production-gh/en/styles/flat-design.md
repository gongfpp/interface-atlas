# Flat Design / 扁平化设计

> Styles · `id: flat-design`

A visual language that strips out all simulation: solid color blocks, simple geometry, no gradients, shadows or textures. Hierarchy comes from color, shape and typography alone. The opposite of skeuomorphism — the interface admits it is a glowing plane and trades decoration for clarity.

**Aliases:** 扁平化 · 扁平风格 · 扁平化设计 · 没有阴影那种平面设计 · 色块图标风格 · 扁平UI · Flat UI · Flat Design

**Category:** Style / Visual Language

## When to use

- System products that need cross-platform consistency at low cost
- Icons, infographics and dashboards that must scan instantly
- Small mobile screens where decoration crowds out content

## When not to use

- Complex hierarchies where users need depth cues to see what is clickable
- Brands that need warmth, emotion or crafted refinement
- Grey on grey with hairline buttons — weak affordance triggered Flat 2.0

## Variants

- **Metro Tiles** (Metro 磁贴) — Microsoft Metro — big color tiles, rectangles all the way
- **Flat UI Colors** (Flat UI 撞色) — Saturated clash colors on pale surfaces with 1px borders
- **Flat 2.0** (扁平 2.0) — Shadows return subtly — the prelude to Material

## Design spec

- **typography:** Geometric sans at medium weights
- **color:** Flat fills: blue #1FA2FF, yellow #FFD54F
- **border:** No outlines — blocks define areas
- **shadow:** Completely shadowless
- **spacing:** Small 6px radius, even grid
- **motion:** Linear 100–150ms colour and opacity transitions, no movement
- **states:** Hover uses a brighter flat fill; focus shows a visible 2px dark solid frame; active uses a deeper fill; disabled drops to 50% opacity; error uses a red flat fill with no shadow

## Implementation

**CSS:** `solid-color` `border: 0` `box-shadow: none` `transition: background-color`

Discipline over technique: solid fills and 1px borders only, box-shadow always none, gradients and textures banned. Hierarchy lives in color area and luminance steps. Keep interactive elements on saturated accents or clear outlines; hover changes background-color only, within 150ms. Maintain separate light and dark palettes instead of inverting.

## Agent task prompt

```text
Build the full /en/styles/flat-design/ page. Display direction: CLARITY IN ACTION; Clear hierarchy. Direct action.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "notes art controls" "notes prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Metro Tiles, Flat UI Colors, Flat 2.0. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 150ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Flat Design style: solid color blocks with no gradients, shadows or textures; hierarchy from color and typography; interactive elements marked by saturated accents."

**Design:** "Flat design spec: white or light grey background with 5–6 saturated tiles (Flat UI Colors: #3498DB, #E74C3C, #2ECC71...); no borders, no shadows, 0–4px radii; inverted or near-black text with clear type scale; hover darkens the fill by 8% only; dark mode uses its own palette, not a simple inversion."

**Implementation:** Build the full /en/styles/flat-design/ page. Display direction: CLARITY IN ACTION; Clear hierarchy. Direct action.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "notes art controls" "notes prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Metro Tiles, Flat UI Colors, Flat 2.0. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 150ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [minimalism](/interface-atlas-web/en/styles/minimalism) — Similar
- [skeuomorphism](/interface-atlas-web/en/styles/skeuomorphism) — Similar
- [swiss-style](/interface-atlas-web/en/styles/swiss-style) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Nielsen Norman Group — Flat Design](https://www.nngroup.com/articles/flat-design/)
- [Apple HIG — Visual Design](https://developer.apple.com/design/human-interface-guidelines/visual-design)

---

JSON: `/interface-atlas-web/api/concept/styles/flat-design.json` · Site: /interface-atlas-web/en/styles/flat-design
