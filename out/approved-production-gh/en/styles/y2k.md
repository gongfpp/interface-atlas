# Y2K Aesthetic / Y2K 千禧美学

> Styles · `id: y2k`

A visual language reviving turn-of-the-millennium digital optimism: liquid chrome, iMac translucent candy plastics, bubble type, sparkle stars, and pink-purple-blue gradients on silver highlights. It mixes naive futurism with clumsy low-poly 3D — sweet, shiny, gloriously unrestrained.

**Aliases:** 千禧风 · Y2K风格 · 千禧年美学 · 镀铬金属质感 · iMac糖果色那种 · 闪亮科技感 · 千禧辣妹风 · Cyber Y2K

**Category:** Style / Visual Language

## When to use

- Music, streetwear and fashion brands chasing Y2K nostalgia
- Party, social and entertainment products that want sugary energy
- Retro-themed campaigns and limited packaging

## When not to use

- Fintech, healthcare and productivity — trust demands restraint
- Long reading sessions — saturation and sparkles fatigue the eye
- Accessibility-critical contexts — silver-on-pastel often fails contrast

## Variants

- **Candy Plastic** (糖果塑料) — iMac G3 translucent shells in blue, green, orange and pink
- **Liquid Chrome** (镀铬金属) — Liquid-metal type and mirror gradients — the Cyber Y2K branch
- **Iridescent** (珠光幻彩) — Pearlescent sheen and CD-rainbow gradients

## Design spec

- **typography:** Rounded type with chrome gradient titles
- **color:** Silver-lilac gradients with electric violet #7B61FF
- **border:** 1px lavender outlines, large radius
- **shadow:** Soft violet glow shadows
- **spacing:** Bubble 20px radii, relaxed spacing
- **motion:** 150–250ms transitions with a slight bounce and glow shifts; honour prefers-reduced-motion
- **states:** Hover strengthens the chrome gradient and glow; focus shows a visible violet ring; active scales down and darkens; disabled loses opacity and glow; error uses a red-pink gradient

## Implementation

**CSS:** `background: linear-gradient(#e0e0e0, #8f9096, #f5f5f5)` `background-clip: text` `text-shadow` `border-radius: 999px` `box-shadow: inset`

Chrome is a narrow multi-stop greyscale gradient — #f8f8f8 → #9a9ba2 → #ffffff → #7c7d84 — with a 1px white inset highlight and a dark shadow; chrome text is the same gradient through background-clip: text. Candy plastic is a saturated fill with a white inner glow across the top 40% to fake translucency. Spend sparkles and bubble type on two or three accents. Dark mode goes purple-black so silver pops.

## Agent task prompt

```text
Build the full /en/styles/y2k/ page. Display direction: YOUR FUTURE IS LOADING; Digital dreams from the millennium.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "notes art" "variants art" "controls prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Candy Plastic, Liquid Chrome, Iridescent. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Y2K aesthetic: liquid chrome, iMac candy plastics, pink-purple-blue gradients and sparkle stars — sweet, shiny millennium texture."

**Design:** "Y2K spec: pink-purple gradient ground (#FFC8F0 → #C8B8FF → #A8D8FF) or silver; pill buttons with a four-stop chrome gradient and white inset highlight; cards as translucent candy rounded blocks with a top inner glow; bubble-bold or chrome headings (background-clip: text); four-point sparkle accents. Dark mode on purple-black with silver chrome highlights."

**Implementation:** Build the full /en/styles/y2k/ page. Display direction: YOUR FUTURE IS LOADING; Digital dreams from the millennium.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title" "notes art" "variants art" "controls prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Candy Plastic, Liquid Chrome, Iridescent. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [cyberpunk](/interface-atlas-web/en/styles/cyberpunk) — Similar
- [aurora](/interface-atlas-web/en/styles/aurora) — Similar
- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [retro-futurism](/interface-atlas-web/en/styles/retro-futurism) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Wikipedia — Y2K aesthetic](https://en.wikipedia.org/wiki/Y2K_aesthetic)
- [MDN — linear-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient)

---

JSON: `/interface-atlas-web/api/concept/styles/y2k.json` · Site: /interface-atlas-web/en/styles/y2k
