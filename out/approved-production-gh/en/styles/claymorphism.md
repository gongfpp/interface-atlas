# Claymorphism / 黏土风

> Styles · `id: claymorphism`

A visual language that molds controls from soft clay: generous radii on pastel grounds, with a double shadow — an inner concave plus an outer inflated drop — so elements feel like air-puffed clay: round, plump, squishable. A tactile middle ground between neumorphism and 3D cartoon.

**Aliases:** 黏土风 · 黏土拟物 · 软糖质感设计 · 膨胀立体卡片 · 3D黏土按钮 · 橡皮泥风格 · Clay 3D · Puffy UI

**Category:** Style / Visual Language

## When to use

- Kids, education and casual games that want approachable tactility
- Relaxed social and consumer brands signaling cuteness and ease
- Mobile touch interactions that want tactile feedback

## When not to use

- Professional, fintech and enterprise contexts — clay reads unserious
- Dense dashboards where inflated shadows eat space and focus
- Heavy dark-mode usage where pastel inflation is hard to sustain

## Variants

- **Soft Clay** (软黏土) — Classic pastel with the inflated double shadow
- **Candy Clay** (糖果黏土) — Saturated jelly tones close to game UI
- **Dark Clay** (深色黏土) — Matte clay on dark grey, inflation kept

## Design spec

- **typography:** Rounded sans
- **color:** Lavender base #EDF0FF, white cards, violet #6C7BFF
- **border:** Borderless with 22px+ radius
- **shadow:** Outer + inset shadows create the clay feel
- **spacing:** Puffy spacing, elements float apart
- **motion:** 180–240ms soft elastic press transitions; honour prefers-reduced-motion
- **states:** Hover lifts and deepens the outer shadow; focus shows a visible violet ring; active becomes an inset press; disabled flattens and desaturates; error uses a coral inset

## Implementation

**CSS:** `border-radius: 20px` `box-shadow: inset 0 -6px 12px` `box-shadow: 0 12px 24px` `pastel`

Inflation formula = big radii (20–32px) plus three shadows: a large blurred same-hue drop (e.g. 0 14px 28px at 35% of the base color), an inner bottom press (inset 0 -8px 16px), and an inner top light (inset 0 3px 6px white). Tinted shadows must stay in-family — never grey. On press, shrink the drop and deepen the inner shadow to feel squeezed. Dark clay uses deep grey with a darker same-hue drop.

## Agent task prompt

```text
Build the full /en/styles/claymorphism/ page. Display direction: SQUISH YOUR IDEAS; Give your imagination a softer shape.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art" "variants art" "controls prompt" "notes notes". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Soft Clay, Candy Clay, Dark Clay. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Claymorphism style: big-radius pastel elements with an inflated outer drop plus an inner concave shadow — controls like puffed clay."

**Design:** "Claymorphism spec: pastel grounds (#EAF0FF or soft pink/green/lilac); gentle saturated primary like #6C8CFF; cards at 24px radii with triple shadows — 0 14px 28px primary 35%, inset 0 -8px 16px primary 30%, inset 0 3px 6px white 70%; pressed buttons shrink the drop and deepen the concave; near-black text for contrast. Dark mode: deep grey #23252E with a darker same-hue drop."

**Implementation:** Build the full /en/styles/claymorphism/ page. Display direction: SQUISH YOUR IDEAS; Give your imagination a softer shape.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art" "variants art" "controls prompt" "notes notes". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Soft Clay, Candy Clay, Dark Clay. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [neobrutalism](/interface-atlas-web/en/styles/neobrutalism) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [card](/interface-atlas-web/en/components/card) — Affects
- [badge](/interface-atlas-web/en/components/badge) — Affects

## Sources

- [Hype4 Academy — Claymorphism in design](https://www.hype4.academy/articles/design/claymorphism-in-web-design)
- [MDN — box-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow)

---

JSON: `/interface-atlas-web/api/concept/styles/claymorphism.json` · Site: /interface-atlas-web/en/styles/claymorphism
