# Liquid Glass / 液态玻璃

> Styles · `id: liquid-glass`

Thick refractive glass layers, specular highlights and liquid morphing as a functional overlay look. The glass is a thick lens — it bends content beneath and reflects the room, with edge lensing distortion. Volume and fluidity of the material are the point.

**Aliases:** 液态玻璃 · 苹果新玻璃 · 厚玻璃折射 · 玻璃透镜效果 · Liquid Glass · refractive glass UI

**Category:** Style / Visual Language

## When to use

- Navigation, toolbars and overlays that must share the system material language
- Over colorful photos or rich content worth refracting
- When you want the volume of a thick glass slab, not a thin veil

## When not to use

- Long-form reading where refraction and highlights keep interrupting
- Performance-sensitive or older devices — live refraction is expensive
- Light frosted layering only — glassmorphism is cheaper and clearer

## Variants

- **Sheet lens** (片状透镜) — Large thick slabs with obvious edge lensing
- **Button capsule** (胶囊按钮) — Small capsule controls with concentrated speculars
- **Full panel** (全幅面板) — Sidebar- or toolbar-scale glass that absorbs ambient color

## Design spec

- **typography:** System sans, slightly lighter weight on glass
- **color:** Hue inherited from the content beneath, speculars near-white
- **border:** 1px translucent white rims suggesting refraction edges
- **shadow:** Top inset specular plus a wide soft outer shadow
- **spacing:** 20px+ radii or pills, controls on a separate floating layer
- **motion:** 250–400ms ease-out refraction shifts and specular slide; honour prefers-reduced-motion
- **states:** Hover slides the specular along the rim and scales slightly; focus shows a visible white ring; active lowers refraction; disabled loses opacity and speculars; error tints refraction red, fading colour only

## Implementation

**CSS:** `backdrop-filter: blur() saturate()` `box-shadow: inset 高光 + 外投影` `border: 1px solid rgba(255,255,255,0.5)` `background: rgba(255,255,255,0.12)` `border-radius: 999px`

Thickness comes from three layers: low-opacity fill + backdrop-filter blur(20px) saturate(180%) + an inset top specular and a darker inset bottom edge. Edge lensing is approximated with a thicker translucent white rim plus a faint tint of the magnified backdrop. True refraction needs SVG filters or canvas; on the web, speculars and saturation sell it. Glass must float over colorful content. Dark mode darkens the fill and keeps the speculars.

## Agent task prompt

```text
Build the full /en/styles/liquid-glass/ page. Display direction: LIGHT / REFRACTED; Let light flow through the interface.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "art art controls" "art art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Sheet lens, Button capsule, Full panel. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Liquid Glass style: thick refractive glass overlays with specular highlights and edge lensing, floating above colorful content.

**Design:** "Liquid Glass spec: colorful photo or gradient beneath; glass filled rgba(255,255,255,0.12) or rgba(20,20,30,0.35) in dark; backdrop-filter blur(20px) saturate(180%); inset 0 1px 0 rgba(255,255,255,0.7) top specular and inset 0 -1px 0 rgba(0,0,0,0.15) bottom edge; 1px translucent white rim; radii 20px or 999px pills; controls float on their own functional layer while content stays clear."

**Implementation:** Build the full /en/styles/liquid-glass/ page. Display direction: LIGHT / REFRACTED; Let light flow through the interface.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title variants" "art art controls" "art art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Sheet lens, Button capsule, Full panel. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [skeuomorphism](/interface-atlas-web/en/styles/skeuomorphism) — Similar
- [aurora](/interface-atlas-web/en/styles/aurora) — Used with
- [navbar](/interface-atlas-web/en/components/navbar) — Affects
- [modal](/interface-atlas-web/en/components/modal) — Affects
- [button](/interface-atlas-web/en/components/button) — Affects

## Confusable

- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Glassmorphism is thin frosted blur (a veil of blur); liquid-glass is a thick refractive lens with edge distortion and speculars.

## Sources

- [Apple — Liquid Glass technology overview](https://developer.apple.com/documentation/technologyoverviews/liquid-glass)
- [WWDC25 — Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219)

---

JSON: `/interface-atlas-web/api/concept/styles/liquid-glass.json` · Site: /interface-atlas-web/en/styles/liquid-glass
