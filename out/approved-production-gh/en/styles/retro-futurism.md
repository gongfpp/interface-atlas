# Retro-Futurism / 复古未来主义

> Styles · `id: retro-futurism`

The future as imagined by the past: cream-orange-brown warm palettes, chunky rounded casings, orbit lines and planet decals, pixel screens and CRT phosphor — optimistic tech that has aged. Space-age dashboards, vintage appliances and space-race posters fold into one warm nostalgic future.

**Aliases:** 复古未来主义 · 复古未来风 · 太空时代风 · 原子时代设计 · 七八十年代科幻风 · 落日灰壳那种怀旧科技 · Atompunk · Raygun Gothic

**Category:** Style / Visual Language

## When to use

- Games, music and nostalgia-tech brand storytelling
- Futures that feel warm and optimistic instead of cold-cyber
- Concept pages where "yesterday's tomorrow" is the story

## When not to use

- Modern productivity tools — vintage casing metaphors hurt perceived efficiency
- Minimal premium brands where retro garnish dilutes the signal
- Accessibility-critical contexts — warm palettes often run low contrast

## Variants

- **Atompunk** (原子时代) — 50s–60s space race — orbit lines and rockets
- **Cassette Futurism** (卡带未来) — 70s–80s CRTs on beige dashboard casings
- **Synth Sunset** (合成器落日) — Sunset stripes over grid horizons — adjacent to Y2K

## Design spec

- **typography:** Mono chrome caps display
- **color:** Deep purple gradient to #7A1F63 with pink #FF71CE
- **border:** 1px neon pink outlines
- **shadow:** Neon glow
- **spacing:** Horizon-grid composition
- **motion:** 200–300ms neon warm-up and scanline drift; honour prefers-reduced-motion
- **states:** Hover brightens the chrome and pink glow; focus shows a visible pink ring; active lowers brightness; disabled loses glow and saturation; error uses magenta neon

## Implementation

**CSS:** `background: linear-gradient(#F5E6C8, #E8B87A)` `border-radius: 24px` `box-shadow: inset` `repeating-linear-gradient` `font-family: monospace`

Lock the palette to warm tones: cream #F2E4C2, apricot #E8965A, terracotta #8A4B2E with a dash of lake blue #3D7A99. Casing comes from big radii (20px+) plus a double inset shadow (lit top, dark bottom) faking plastic thickness; orbit lines are thin ellipse borders; grid horizons use repeating-linear-gradient. Mix wide geometric sans with mono screen type. Dark mode goes CRT — warm black with phosphor amber or cyan type.

## Agent task prompt

```text
Build the full /en/styles/retro-futurism/ page. Display direction: TOMORROW / 1984; Yesterday imagined tomorrow.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "art art art" "prompt variants controls" "notes notes notes". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Atompunk, Cassette Futurism, Synth Sunset. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 240ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Retro-Futurism style: cream-orange-brown warm ground, chunky rounded casing cards, orbit lines and pixel-screen accents — the future as imagined by the past."

**Design:** "Retro-futurism spec: cream #F2E4C2 to apricot #E8965A gradient ground; cards at 24px radii with a double inset shadow (lit top edge, dark bottom) for plastic casing; pill or chunky square buttons with lake blue #3D7A99 accents; 1px ellipse orbit lines and a repeating-linear-gradient grid horizon; wide geometric sans headings, mono screen numerals. Dark mode: CRT warm black with phosphor amber."

**Implementation:** Build the full /en/styles/retro-futurism/ page. Display direction: TOMORROW / 1984; Yesterday imagined tomorrow.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "art art art" "prompt variants controls" "notes notes notes". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Atompunk, Cassette Futurism, Synth Sunset. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 240ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [cyberpunk](/interface-atlas-web/en/styles/cyberpunk) — Similar
- [aurora](/interface-atlas-web/en/styles/aurora) — Similar
- [glassmorphism](/interface-atlas-web/en/styles/glassmorphism) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects

## Sources

- [Wikipedia — Retrofuturism](https://en.wikipedia.org/wiki/Retrofuturism)
- [Wikipedia — Cassette futurism](https://en.wikipedia.org/wiki/Cassette_futurism)

---

JSON: `/interface-atlas-web/api/concept/styles/retro-futurism.json` · Site: /interface-atlas-web/en/styles/retro-futurism
