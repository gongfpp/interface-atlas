# Minimalism / 极简主义

> Styles · `id: minimalism`

A visual language built on "less is more": generous whitespace, a restrained monochrome palette and very few type scales let the content speak. All decoration is stripped away; hierarchy is created purely by space, weight and rhythm. Quiet, restrained, content-first.

**Aliases:** 极简风 · 简约风格 · 性冷淡风 · 大量留白那种设计 · 性冷淡设计 · Minimal · Minimalist Design · Less is more

**Category:** Style / Visual Language

## When to use

- Content-first products — reading, writing, photography, portfolios
- Conveying a professional, restrained, premium brand voice
- Pages with few elements and clear structure (hero, detail pages)

## When not to use

- Dense dashboards — excessive whitespace wastes efficiency
- Marketing or festive contexts that need energy and warmth
- Without strong typographic skill it reads as empty rather than elegant

## Variants

- **Monochrome Minimal** (黑白极简) — Pure black, white and grey — the sharpest version
- **Flat Minimal** (扁平极简) — No shadows or gradients; hierarchy via whitespace and weight
- **Warm Minimal** (暖调极简) — Cream and warm-grey tones, Japanese or Nordic feel

## Design spec

- **typography:** Serif display with grey sans body
- **color:** Off-white #FAFAF8 × near-black #161513, one accent
- **border:** Frameless; 1px #EDEDE9 hairlines at most
- **shadow:** No shadows — depth via greyscale
- **spacing:** Generous whitespace on a relaxed 8pt grid
- **motion:** Colours and opacity only, under 150ms, no movement
- **states:** Hover changes colour only; focus shows a black hairline ring; active darkens slightly; disabled drops to 40% opacity; error uses a single red

## Implementation

**CSS:** `whitespace` `font-weight` `letter-spacing` `border: 1px solid` `grid`

Typography and whitespace carry the design: at most three type sizes with restrained line-height; a palette of black, white, grey plus at most one accent; separate with 1px hairlines or pure space instead of boxes; buttons are solid black or outlined, no shadows or gradients. Remove everything first, then refine what remains.

## Agent task prompt

```text
Build the full /en/styles/minimalism/ page. Display direction: A quieter way.; Leave a little room to breathe.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "art art" "notes variants" "prompt controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Monochrome Minimal, Flat Minimal, Warm Minimal. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 200ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Minimalism style: generous whitespace, a monochrome palette, zero decoration, hierarchy built from type scale and space alone."

**Design:** Minimalism design spec: pure white surface, near-black text (#111); at most three type sizes with tight heading tracking; palette limited to black, white, grey plus one accent; separate with 1px hairlines or whitespace — no shadows, gradients or textures; buttons are solid black or 1px outlined; whitespace at least half the content height. Dark mode: near-black surface, inverted text.

**Implementation:** Build the full /en/styles/minimalism/ page. Display direction: A quieter way.; Leave a little room to breathe.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "art art" "notes variants" "prompt controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Monochrome Minimal, Flat Minimal, Warm Minimal. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 200ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [flat-design](/interface-atlas-web/en/styles/flat-design) — Similar
- [swiss-style](/interface-atlas-web/en/styles/swiss-style) — Similar
- [editorial](/interface-atlas-web/en/styles/editorial) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Apple HIG — Visual Design](https://developer.apple.com/design/human-interface-guidelines/visual-design)
- [Dieter Rams — 10 Principles of Good Design](https://www.vitsoe.com/us/about/good-design)

---

JSON: `/interface-atlas-web/api/concept/styles/minimalism.json` · Site: /interface-atlas-web/en/styles/minimalism
