# Pixel Art UI / 像素风

> Styles · `id: pixel-art`

Hard pixel edges, a limited palette and bitmap faces as a console-nostalgia interface look. Aliasing is correct, scaling must be integer, dithering does the gradients. Deliberately against anti-aliasing.

**Aliases:** 像素风 · 像素游戏界面 · 8位机风格 · 马赛克复古风 · 点阵字界面 · pixel art UI · 8-bit UI · pixel retro

**Category:** Style / Visual Language

## When to use

- Games, indie releases and retro-themed products where style is worldbuilding
- Nostalgic warmth via bitmap and limited color, or gamified progress
- Badges, achievements and status dots that must read at small size

## When not to use

- Long reading and dense tables — bitmap type degrades when scaled
- Continuous gradients, photo galleries and smooth motion
- Formal enterprise and finance UIs where pixels undercut trust

## Variants

- **8-bit retro** (8位复古) — NES-style hard edges, 3–6 color palette, black-outlined blocks
- **Modern pixel** (现代像素) — Finer pixel grid, wider palette, radii as stepped corners
- **Isometric pixel** (等距像素) — 2:1 isometric vignettes like a SimCity minimap

## Design spec

- **typography:** Bitmap or monospace face at integer sizes
- **color:** A palette of six colors or fewer, hard high-contrast cuts
- **border:** 2px solid pixel outlines, radius 0
- **shadow:** Hard offset pixel-block shadows, no blur
- **spacing:** 8px grid alignment, elements snapped to the pixel lattice
- **motion:** No tweening, stepped and instant
- **states:** Hover switches to a highlight pixel colour; focus shows a visible 2px pixel outline; active shifts by one pixel block; disabled drops to two greys; error uses a red pixel block

## Implementation

**CSS:** `image-rendering: pixelated` `border-radius: 0` `font-family: monospace` `box-shadow: 多层硬阶梯模拟圆角` `background: repeating-conic-gradient() 抖动网点`

Pixel feel hinges on integer scaling: design assets at 1x and present via transform: scale(integer) or image-rendering: pixelated. Approximate radii with multi-layer hard box-shadow steps — or stay square. Fake gradients with dithering: repeating-conic-gradient alternating two colors. Type is a bitmap face (e.g. Press Start 2P) or monospace with letter-spacing. Dark mode swaps the palette but keeps the same grid.

## Agent task prompt

```text
Build the full /en/styles/pixel-art/ page. Display direction: INTERFACE QUEST; Build your interface, pixel by pixel.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "controls art variants" "controls art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: 8-bit retro, Modern pixel, Isometric pixel. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 120ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Pixel Art UI style: hard pixel edges, limited palette, bitmap type and dithered transitions — console nostalgia.

**Design:** "Pixel Art spec: palette locked to 6 colors (e.g. #1A1C2C #5D275D #B13E53 #EF7D57 #FFCD75 #A7F070); zero radii; 2px pure-black pixel outlines; buttons with 2px hard edges that swallow their outline on press via a 2px shift; bitmap headings at integer 16px multiples; all gradients dithered; dark mode uses the dark tier of the same palette."

**Implementation:** Build the full /en/styles/pixel-art/ page. Display direction: INTERFACE QUEST; Build your interface, pixel by pixel.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "controls art variants" "controls art notes" "prompt prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: 8-bit retro, Modern pixel, Isometric pixel. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 120ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [retro-futurism](/interface-atlas-web/en/styles/retro-futurism) — Similar
- [cyberpunk](/interface-atlas-web/en/styles/cyberpunk) — Used with
- [button](/interface-atlas-web/en/components/button) — Affects
- [badge](/interface-atlas-web/en/components/badge) — Affects
- [progress-bar](/interface-atlas-web/en/components/progress-bar) — Affects

## Sources

- [Wikipedia — Pixel art](https://en.wikipedia.org/wiki/Pixel_art)
- [MDN — image-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/image-rendering)

---

JSON: `/interface-atlas-web/api/concept/styles/pixel-art.json` · Site: /interface-atlas-web/en/styles/pixel-art
