# Neobrutalism / 新粗野主义

> Styles · `id: neobrutalism`

A loud visual language of thick black outlines, saturated clashing colors and hard offset shadows: elements sit on the page like bold stickers, paired with chunky radii and punchy badges. It deliberately rejects polish and subtlety, trading refinement for instant recognition and a rebellious, playful voice.

**Aliases:** 新粗野主义 · 粗野风 · 大黑边风格 · 硬阴影风格 · 新残酷主义 · Neo-brutalism · Brutalist Web Design

**Category:** Style / Visual Language

## When to use

- Youth-oriented brands, campaigns and developer-tool landing pages
- Standing out with strong personality among polished sites
- Marketing pages, portfolios and creative communities

## When not to use

- Finance, healthcare or enterprise products that must feel trustworthy
- Long-session productivity tools — loud decoration fatigues
- Dense content or data UIs where borders and color eat information space

## Variants

- **Classic Hard Shadow** (经典硬阴影) — Cream background, black borders, offset solid shadows
- **Candy** (糖果色) — Saturated pink, purple and yellow blocks colliding
- **Grunge** (粗粝噪点) — Adds noise, tilted elements and doodles

## Design spec

- **typography:** Ultra-bold sans, all caps
- **color:** Cream base, pure black, orange #FF6B00
- **border:** 3px solid black borders
- **shadow:** 5px 5px 0 hard offset shadows
- **spacing:** Zero radius, tight stacking
- **motion:** Roughly 100ms hard positional press, no easing
- **states:** Hover shifts into the hard shadow; focus shows a visible 3px black frame; active presses down and removes the shadow; disabled greys out without shifting; error uses a harsh orange-red border

## Implementation

**CSS:** `border: 2-4px solid #000` `box-shadow: 4px 4px 0 #000` `border-radius: 8-16px` `background: saturate()` `transition`

The style hinges on three traits: thick black borders (2–4px), hard offset shadows (e.g. 4px 4px 0 #000 — never blurred) and cheerful radii. Use saturated candy colors and clash them boldly. Interactions shine: shift the element on hover, then zero the shadow on active as if pressed into paper. Add noise with SVG feTurbulence or repeating gradients.

## Agent task prompt

```text
Build the full /en/styles/neobrutalism/ page. Display direction: MAKE SOMETHING LOUD.; Put your ideas out loud.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art variants" "prompt art controls" "notes notes controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic Hard Shadow, Candy, Grunge. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 140ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Neobrutalism style: thick black borders, saturated clashing colors and hard offset shadows — elements punchy as stickers."

**Design:** "Neobrutalism design spec: cream background (#FDF2D8); every element gets a 2–3px pure black border; shadows are solid offsets only (4px 4px 0 #000), never blurred; ~10px radii; saturated primary colors (#FF5D5D / #FFC900 / #4D9FFF) that clash boldly; heavy uppercase headings; buttons swallow their shadow when pressed. Dark mode keeps a near-black base with the bright colors intact."

**Implementation:** Build the full /en/styles/neobrutalism/ page. Display direction: MAKE SOMETHING LOUD.; Put your ideas out loud.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art variants" "prompt art controls" "notes notes controls". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Classic Hard Shadow, Candy, Grunge. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 140ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [bauhaus](/interface-atlas-web/en/styles/bauhaus) — Similar
- [memphis](/interface-atlas-web/en/styles/memphis) — Similar
- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Gumroad — Neobrutalism 代表案例](https://gumroad.com/)
- [Wikipedia — Brutalist Architecture（风格词源）](https://en.wikipedia.org/wiki/Brutalist_architecture)

---

JSON: `/interface-atlas-web/api/concept/styles/neobrutalism.json` · Site: /interface-atlas-web/en/styles/neobrutalism
