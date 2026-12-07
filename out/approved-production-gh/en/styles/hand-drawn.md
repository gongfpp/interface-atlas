# Hand-drawn UI / 手绘涂鸦

> Styles · `id: hand-drawn`

Wobbly strokes, skewed borders, paper texture and marker highlights as a human-made interface look. Circles stay imperfect, outlines tremble, icons read as quick sketches. Human warmth against machine-perfect UI.

**Aliases:** 手绘风 · 涂鸦风格 · 手绘描边 · 歪歪扭扭的线 · 纸感手写界面 · hand-drawn UI · doodle UI · sketchy UI

**Category:** Style / Visual Language

## When to use

- Independent creators, craft brands and education products needing warmth
- Empty states, coach marks and easter eggs where doodles season the dish
- Breaking the over-smooth sameness of AI-generated UI

## When not to use

- Finance, legal and medical UIs that must read precise and authoritative
- Dense tables and dashboards — wobbly lines wreck numeric alignment
- Long reading areas where texture and highlights pile up and hurt

## Variants

- **Marker sketch** (马克笔草图) — Thick marker strokes with highlighter swipes under the type
- **Notebook doodle** (笔记本涂鸦) — Ruled paper, ballpoint thin lines, corner doodles
- **Sticker chaos** (贴纸乱贴) — Tilted doodle stickers stacked like a binder cover

## Design spec

- **typography:** Hand-feel sans or rounded face, headings slightly tilted
- **color:** Paper #FAF6EE, ink #2B2B2B, highlight yellow #FFE566
- **border:** 2px wobbly strokes with asymmetric radii
- **shadow:** Barely-there paper shadows, hugging the surface
- **spacing:** Casual misalignment and slight tilts
- **motion:** 150–250ms slight wobbly offsets with a hint of bounce; honour prefers-reduced-motion
- **states:** Hover tilts and deepens the wobbly stroke; focus shows a visible 2px hand-drawn frame; active flattens the wobble; disabled desaturates but keeps the stroke; error looks like a red pen correction

## Implementation

**CSS:** `border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px` `border: 2px solid #2B2B2B` `background: linear-gradient() #FFE566 高亮` `transform: rotate(-1deg)` `box-shadow: 2px 2px 0 rgba(0,0,0,0.08)`

Fake wobbly borders with asymmetric border-radius values — no SVG filter required. For more tremor use SVG feTurbulence displacement, but keep it static under prefers-reduced-motion. Marker highlight is a translucent yellow linear-gradient band behind the lower 60% of the text. Paper texture is low-opacity noise or repeating horizontal rules under 0.12 opacity. Tilt two to four elements per page; more reads unfinished.

## Agent task prompt

```text
Build the full /en/styles/hand-drawn/ page. Display direction: PUT IT ON PAPER; Collect ideas. Put them on paper.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title prompt" "art prompt" "notes variants" "notes controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Marker sketch, Notebook doodle, Sticker chaos. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Hand-drawn UI style: wobbly outlines, skewed radii, paper texture and marker highlights, with icons that read as quick sketches.

**Design:** "Hand-drawn spec: paper #FAF6EE, ink #2B2B2B, highlight yellow #FFE566, coral accent #FF8A65; every container gets asymmetric radii (four different corner values); buttons with 2px wobbly strokes and a slight rotate(-1deg); highlighter bars under key words; icons as sketchy paths or thick simple strokes; dark mode on deep kraft brown with cream ink, highlight kept."

**Implementation:** Build the full /en/styles/hand-drawn/ page. Display direction: PUT IT ON PAPER; Collect ideas. Put them on paper.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title prompt" "art prompt" "notes variants" "notes controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Marker sketch, Notebook doodle, Sticker chaos. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [organic](/interface-atlas-web/en/styles/organic) — Similar
- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Similar
- [minimalism](/interface-atlas-web/en/styles/minimalism) — Alternative
- [empty-state](/interface-atlas-web/en/patterns/empty-state) — Used with
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Wikipedia — Doodle](https://en.wikipedia.org/wiki/Doodle)
- [Wikipedia — Sketch (drawing)](https://en.wikipedia.org/wiki/Sketch_(drawing))

---

JSON: `/interface-atlas-web/api/concept/styles/hand-drawn.json` · Site: /interface-atlas-web/en/styles/hand-drawn
