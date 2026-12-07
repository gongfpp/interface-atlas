# Aurora Gradient / 极光渐变

> Styles · `id: aurora`

An atmosphere built from large flowing gradient blooms: teal, violet and blue blurred blobs drift and merge across the background while the foreground stays minimal. Color is the protagonist — soft, cross-hue, aurora-like transitions that give the interface breath and warmth.

**Aliases:** 极光渐变 · 极光风格 · 渐变光斑背景 · 流动光晕设计 · 那种绿紫渐变的模糊背景 · 大面积渐变光效 · Aurora Background · Mesh Gradient

**Category:** Style / Visual Language

## When to use

- Landing pages, heroes and brand pages that need instant atmosphere
- AI and creative tools where gradients are a category signature
- Minimal foregrounds that need warmth in either mode

## When not to use

- Data-dense tools where blooms interfere with scanning
- Accessibility-critical contexts — text over blooms is hard to keep compliant
- Performance-sensitive devices when animated blobs are used

## Variants

- **Static Mesh** (静态网格渐变) — A one-shot multi-point mesh gradient, no motion
- **Flowing Blobs** (流动光斑) — Heavily blurred blobs drifting slowly — aurora in motion
- **Dark Aurora** (暗夜极光) — Denser light bands over deep space, higher contrast

## Design spec

- **typography:** Sans-serif white display
- **color:** Night base #0D0B1E with green-violet-pink glow
- **border:** 1px translucent violet borders
- **shadow:** Deep shadows with glow
- **spacing:** Floating stacked cards, roomy gaps
- **motion:** 300–500ms ease-in-out drift of the glow, with fades; honour prefers-reduced-motion
- **states:** Hover brightens the glow; focus shows a visible violet-pink ring; active dims the bloom; disabled loses opacity and glow; error tints the glow red, fading colour only

## Implementation

**CSS:** `background: radial-gradient` `filter: blur()` `@keyframes drift` `mix-blend-mode` `background-clip: text`

Three ingredients: two to four large radial-gradient blooms (40–80% of the canvas), heavy blur around 60px, and hues spanning two or three segments (teal→violet→blue) that partially overlap. Keep foreground minimal — solid text or translucent panels hold contrast. Animated blobs drift slowly (20s+) on transform only, multiply durations by var(--demo-speed, 1), and freeze under prefers-reduced-motion.

## Agent task prompt

```text
Build the full /en/styles/aurora/ page. Display direction: FOLLOW THE LIGHT; Let colour flow naturally.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title variants" "art art" "controls notes" "prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Static Mesh, Flowing Blobs, Dark Aurora. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 400ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Aurora Gradient style: teal, violet and blue blurred blooms drifting across the background, minimal restrained foreground, soft breathing atmosphere."

**Design:** "Aurora spec: light ground #F6F7FB, dark ground #0B0E1A; two to four radial-gradient blooms (#5EEAD4, #818CF8, #C084FC...) blurred ~60px overlapping by ~20%; foreground text solid (white on dark, near-black on light), buttons may carry the same gradient; blob motion is slow drift/scale over 20s+, respecting prefers-reduced-motion."

**Implementation:** Build the full /en/styles/aurora/ page. Display direction: FOLLOW THE LIGHT; Let colour flow naturally.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title variants" "art art" "controls notes" "prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Static Mesh, Flowing Blobs, Dark Aurora. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 400ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [bento-grid](/interface-atlas-web/en/styles/bento-grid) — Similar
- [minimalism](/interface-atlas-web/en/styles/minimalism) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects
- [landing-page](/interface-atlas-web/en/pages/landing-page) — Used with

## Sources

- [MDN — radial-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient)
- [Stripe — brand gradient practice](https://stripe.com/blog)

---

JSON: `/interface-atlas-web/api/concept/styles/aurora.json` · Site: /interface-atlas-web/en/styles/aurora
