# Brutalism / 粗野主义

> Styles · `id: brutalism`

Raw structure, oversized type and blunt contrast as an anti-polish web look. Monochrome cuts, visible grids and hard square edges keep the honesty of default HTML. Information hits the reader straight on; radii, gradients and decorative refinement are refused.

**Aliases:** 粗野主义 · 野兽派网页 · 那种很糙的黑白网页 · 超大字不修边幅 · 原始网页风 · brutalism · web brutalism · brutalist web design

**Category:** Style / Visual Language

## When to use

- Designer portfolios, indie publishing and art institutions where attitude is the content
- Standing out among polished sites through deliberate unpolish
- Low-density manifesto or campaign pages where type is the poster

## When not to use

- Finance, healthcare and civic tools that must feel trustworthy
- Long forms and dense data backends — blunt contrast fatigues reading
- Brands that must feel refined, premium or caring

## Variants

- **Classic brutalism** (经典粗野) — Monochrome cuts with one harsh accent, default-browser honesty kept
- **Soft brutalism** (软粗野) — Raw contrast and oversized type kept, radii and whitespace loosened
- **Typographic brutalism** (排印粗野) — Size, weight and leading carry everything — almost no graphics

## Design spec

- **typography:** Ultra-bold sans or mono with cliff-edge size contrast
- **color:** Paper white, pure black and one harsh orange-red #FF3B00
- **border:** 2px solid square edges, radius always 0
- **shadow:** No shadows; inverted blocks or thick strokes instead
- **spacing:** Hard cuts on the grid, whitespace in big blunt blocks
- **motion:** Near-instant, no transition
- **states:** Hover inverts immediately; focus shows a 2px solid black frame; active switches to harsh orange-red #FF3B00; disabled drops to 50% grey; error uses a solid #FF3B00 block

## Implementation

**CSS:** `font-size: clamp(2.5rem, 8vw, 6rem)` `border-radius: 0` `border: 2px solid currentColor` `background-image: repeating-linear-gradient()` `font-family: system-ui, monospace`

The point is unpolish: radii stay 0, shadows are replaced by hard borders, type is system or monospace. A repeating-linear-gradient fakes the visible grid — no need for real CSS Grid. Keep exactly one harsh accent (classically #FF3B00); everything else is black and white. Dark mode inverts the value relationship but keeps the same blunt cuts. Never lower text contrast or scramble reading order just to look brutalist.

## Agent task prompt

```text
Build the full /en/styles/brutalism/ page. Display direction: THIS IS THE INTERFACE.; Raw structure. Direct expression.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "notes variants" "art controls" "prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic brutalism, Soft brutalism, Typographic brutalism. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 0ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Brutalism style: monochrome cuts, oversized type, visible grid, hard square edges and one harsh accent — deliberately anti-polish.

**Design:** "Brutalism spec: paper white #F5F5F0 or near-black ground; pure black #0A0A0A body; exactly one harsh accent #FF3B00; zero radii everywhere; headings at clamp(2.5rem, 8vw, 6rem) in ultra-bold sans or mono; 1px visible grid rules; buttons as 2px outline or solid inverted blocks, hover just inverts colors; dark mode flips to near-black with paper-white type, accent unchanged."

**Implementation:** Build the full /en/styles/brutalism/ page. Display direction: THIS IS THE INTERFACE.; Raw structure. Direct expression.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "notes variants" "art controls" "prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic brutalism, Soft brutalism, Typographic brutalism. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 0ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Similar
- [minimalism](/interface-atlas-web/en/styles/minimalism) — Alternative
- [swiss-style](/interface-atlas-web/en/styles/swiss-style) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects
- [navbar](/interface-atlas-web/en/components/navbar) — Affects

## Confusable

- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Brutalism is raw, unstyled web in monochrome; neobrutalism is candy stickers with thick borders and hard shadows.

## Sources

- [Wikipedia — Brutalist architecture](https://en.wikipedia.org/wiki/Brutalist_architecture)
- [NN/g — Brutalism and Antidesign](https://www.nngroup.com/articles/brutalism-antidesign)

---

JSON: `/interface-atlas-web/api/concept/styles/brutalism.json` · Site: /interface-atlas-web/en/styles/brutalism
