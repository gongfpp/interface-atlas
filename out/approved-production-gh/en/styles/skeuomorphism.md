# Skeuomorphism / 拟物化

> Styles · `id: skeuomorphism`

A visual language that borrows real-world materials and physical forms for digital controls: leather stitching, wood grain, brushed metal, glass gloss. Buttons look pressable, switches look like levers — highlights, shadows and bevels make "what it looks like" teach "how it works".

**Aliases:** 拟物化 · 拟物风格 · 仿真质感设计 · 苹果早期那种真皮缝线效果 · 带纹理立体感的老式UI · 皮革木纹质感界面 · Realistic UI · Skeuomorphic Design

**Category:** Style / Visual Language

## When to use

- Unfamiliar users who learn controls from real-world metaphors
- Brands seeking vintage, nostalgic or crafted-premium feel
- Playful physical interactions — flipping, pressing, turning

## When not to use

- Dense productivity tools where decoration crowds out content
- Multi-platform products — heavy textures are costly to maintain
- Minimal brand contexts where skeuomorphism reads as dated

## Variants

- **Leather** (皮革缝线) — Leather grain with stitching — early iOS Calendar and Notes
- **Brushed Metal** (拉丝金属) — Metal gradients with beveled highlights — classic iTunes
- **Paper** (纸质) — Paper corners and embossed type — the iBooks shelf

## Design spec

- **typography:** System sans close to print
- **color:** Aluminium gradients with blue highlights
- **border:** Metal outlines with inner highlight lines
- **shadow:** Outer shadows plus inset highlights
- **spacing:** Padding mimics physical proportions
- **motion:** 150–200ms pressed-feel transitions mimicking a physical rebound
- **states:** Hover deepens the highlight; focus shows a visible blue glow outline; active presses via inset shadow; disabled lowers contrast; error uses a red highlight

## Implementation

**CSS:** `background-image: url(texture)` `box-shadow: inset 0 1px 0` `linear-gradient` `border-radius` `text-shadow`

Three depth layers: a material base (texture image or a fine gradient), a 1px inset top highlight for the lit upper edge, and an outer bottom shadow for thickness. On press, flip the inset shadow to feel pushed in. Keep gradient bands narrow (3–8% luminance) or it reads as cheap plastic. Emboss text with a 1px dark shadow plus a 1px same-hue highlight. Dark mode darkens the material but keeps the highlight structure.

## Agent task prompt

```text
Build the full /en/styles/skeuomorphism/ page. Display direction: THE MATERIAL ARCHIVE; A tangible feeling for digital actions.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title controls" "art art controls" "notes prompt variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Leather, Brushed Metal, Paper. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Skeuomorphism style: controls rendered in real materials — leather, metal, wood — with pressable dimensional buttons and switch-like toggles."

**Design:** "Skeuomorphism design spec: leather-grain or wood texture backgrounds; buttons with a narrow linear gradient (under 8% luminance swing), 1px inset top highlight and a bottom drop shadow; 6–10px radii; embossed type (1px dark shadow + 1px highlight); dashed borders for stitching; pressed state flips the inset shadow and shifts down 1px. Dark mode drops material luminance ~20% and keeps highlights."

**Implementation:** Build the full /en/styles/skeuomorphism/ page. Display direction: THE MATERIAL ARCHIVE; A tangible feeling for digital actions.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title controls" "art art controls" "notes prompt variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Leather, Brushed Metal, Paper. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 220ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [flat-design](/interface-atlas-web/en/styles/flat-design) — Similar
- [retro-futurism](/interface-atlas-web/en/styles/retro-futurism) — Similar
- [button](/interface-atlas-web/en/components/button) — Affects
- [switch](/interface-atlas-web/en/components/switch) — Affects

## Sources

- [Nielsen Norman Group — Flat Design and Skeuomorphism](https://www.nngroup.com/articles/death-of-flat-design/)
- [Apple HIG — Materials](https://developer.apple.com/design/human-interface-guidelines/materials)

---

JSON: `/interface-atlas-web/api/concept/styles/skeuomorphism.json` · Site: /interface-atlas-web/en/styles/skeuomorphism
