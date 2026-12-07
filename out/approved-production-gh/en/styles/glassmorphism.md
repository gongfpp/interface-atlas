# Glassmorphism / 玻璃拟态

> Styles · `id: glassmorphism`

A visual language that expresses floating layers as frosted glass: a blurred backdrop (backdrop-filter), a low-opacity fill and a thin white rim of light. Panels literally reveal the vivid background beneath them, so the style is about depth — it only works over rich, colorful content worth revealing.

**Aliases:** 毛玻璃 · 苹果那种透明玻璃效果 · 玻璃拟态 · 磨砂玻璃 · 玻璃效果 · 半透明模糊背景 · Frosted Glass · Glassmorphism UI

**Category:** Style / Visual Language

## When to use

- Over gradients, photos or colorful backdrops worth revealing
- Overlays, players and floating system panels that should feel light
- Evoking the familiar macOS/iOS material language

## When not to use

- Plain backgrounds — frosted glass over nothing is just grey fog
- Long-form reading areas where blur keeps eroding text contrast
- Performance-sensitive or older devices — backdrop-filter is costly

## Variants

- **Frost** (磨砂) — High blur, low opacity — the classic milky glass
- **Clear Glass** (透明玻璃) — Light blur, high transparency, leans on the light rim
- **Tinted Glass** (有色玻璃) — Color-tinted glass, the iOS vibrancy tradition

## Design spec

- **typography:** Sans-serif with white display type
- **color:** Blue-purple-pink gradient with white glass rgba(255,255,255,.45)
- **border:** 1px translucent white borders
- **shadow:** Large soft coloured shadows
- **spacing:** 16px+ radii with roomy card padding
- **motion:** 200–300ms ease-out transitions for movement and blur; honour prefers-reduced-motion
- **states:** Hover raises opacity and blur and lifts slightly; focus shows a visible white ring; active lowers the glow; disabled loses opacity and blur; error tints the glass red, fading colour only

## Implementation

**CSS:** `backdrop-filter: blur()` `background: rgba(255,255,255,0.1~0.4)` `border: 1px solid rgba(255,255,255,0.4)` `box-shadow: inset 0 1px 0 rgba(255,255,255,0.5)` `@supports`

Three ingredients: a translucent fill (white at 10–40% opacity), backdrop-filter blur(8–24px), and a 1px translucent white top rim that sells the glass thickness. It shines on dark backgrounds — add an inner top glow. Always gate with @supports and fall back to a more opaque fill where backdrop-filter is unsupported. Verify text contrast against the blurred result, not the raw backdrop.

## Agent task prompt

```text
Build the full /en/styles/glassmorphism/ page. Display direction: A WINDOW INTO LIGHT; Find depth between clarity and diffusion.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art controls" "variants art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Frost, Clear Glass, Tinted Glass. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 240ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Glassmorphism style: translucent frosted-glass panels that blur and reveal a gradient or photo beneath, edged with a thin white highlight."

**Design:** "Glassmorphism design spec: a vivid gradient or photo background (dark works best); panels filled with rgba(255,255,255,0.15) and backdrop-filter blur(16px); 1px rgba(255,255,255,0.35) rims with an optional inner top glow; radii 16px+; text on glass must keep 4.5:1 contrast. Dark mode deepens the backdrop and slightly raises transparency."

**Implementation:** Build the full /en/styles/glassmorphism/ page. Display direction: A WINDOW INTO LIGHT; Find depth between clarity and diffusion.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title art controls" "variants art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Frost, Clear Glass, Tinted Glass. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 240ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [skeuomorphism](/interface-atlas-web/en/styles/skeuomorphism) — Similar
- [aurora](/interface-atlas-web/en/styles/aurora) — Similar
- [minimalism](/interface-atlas-web/en/styles/minimalism) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects
- [modal](/interface-atlas-web/en/components/modal) — Affects

## Sources

- [Apple HIG — Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [MDN — backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)

---

JSON: `/interface-atlas-web/api/concept/styles/glassmorphism.json` · Site: /interface-atlas-web/en/styles/glassmorphism
