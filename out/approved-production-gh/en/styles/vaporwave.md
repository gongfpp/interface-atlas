# Vaporwave / 蒸汽波

> Styles · `id: vaporwave`

Neon pink-cyan-purple, a perspective grid horizon, retro 3D chrome type and palm silhouettes as consumer-nostalgia look. It collages 80s-90s mall culture, early CGI and signal glitch — sweet, hazy, hollowly optimistic.

**Aliases:** 蒸汽波 · 蒸汽波风格 · 粉紫蓝复古未来 · 霓虹网格地平线 · 80年代商场美学 · vaporwave · synthwave UI · retro mall aesthetic

**Category:** Style / Visual Language

## When to use

- Music, club, streetwear and retro events where style is the mood
- Campaign pages that must signal subculture and haze
- Players, tickets and virtual goods in entertainment contexts

## When not to use

- Finance, healthcare and civic UIs that must stay calm and trustworthy
- Long reading and form entry — neon and flicker drain attention
- Accessibility-critical contexts — pink-purple contrast and flicker are risky

## Variants

- **Mall soft** (商场软调) — Pastel marble, Greek columns and Win95 chrome — sweet and hollow
- **Neon glitch** (霓虹故障) — Pink-cyan neon with RGB offset and scanlines, signal unstable
- **Holographic chrome** (全息镀铬) — Liquid-metal 3D type with CD-rainbow sheen

## Design spec

- **typography:** Chrome-gradient display type plus wide-tracked sans
- **color:** Pink #FF71CE, cyan #01CDFE, violet #B967FF
- **border:** 1px neon rims, pills and hard corners mixed
- **shadow:** Multi-layer same-hue neon glows
- **spacing:** Centered symmetric horizon, elements floating over the grid
- **motion:** 300–400ms neon warm-up and horizon glide; honour prefers-reduced-motion
- **states:** Hover strengthens the layered neon glow; focus shows a visible cyan ring; active lowers saturation; disabled loses glow and opacity; error uses pink neon

## Implementation

**CSS:** `linear-gradient 粉紫青` `perspective + rotateX 网格地平线` `background-clip: text 镀铬字` `text-shadow 多层霓虹` `repeating-linear-gradient 扫描线`

The grid horizon is the signature: a perspective container holding a rotateX(70deg) repeating-linear-gradient plane, faded at the bottom. Chrome type is a multi-stop grey or pink-cyan gradient via background-clip: text with a dark outline. Neon is multi-layer same-hue text-shadow; lock the hue set to pink #FF71CE, cyan #01CDFE, violet #B967FF. Palm and column silhouettes as one or two stickers. Glitch stays brief and rare, respecting prefers-reduced-motion.

## Agent task prompt

```text
Build the full /en/styles/vaporwave/ page. Display direction: THE MALL OF MEMORY; The mall of memory never closes.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "notes title title" "notes art art" "prompt art art" "prompt controls variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Mall soft, Neon glitch, Holographic chrome. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 320ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** Design an interface in Vaporwave style: neon pink-cyan-purple, a perspective grid horizon, retro 3D chrome type, palm silhouettes and light glitch.

**Design:** "Vaporwave spec: deep purple-pink gradient ground (#2B0F54 → #FF71CE at the edges); cyan #01CDFE grid horizon; chrome headings (multi-stop silver or pink-cyan via background-clip: text); pill buttons with pink-cyan strokes and neon glow; one or two palm/column silhouettes; scanline overlay at opacity ≤ 0.06; dark is the native mode — a light ground only appears in the mall-soft variant."

**Implementation:** Build the full /en/styles/vaporwave/ page. Display direction: THE MALL OF MEMORY; The mall of memory never closes.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "notes title title" "notes art art" "prompt art art" "prompt controls variants". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Mall soft, Neon glitch, Holographic chrome. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 320ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [y2k](/interface-atlas-web/en/styles/y2k) — Similar
- [cyberpunk](/interface-atlas-web/en/styles/cyberpunk) — Similar
- [retro-futurism](/interface-atlas-web/en/styles/retro-futurism) — Similar
- [memphis](/interface-atlas-web/en/styles/memphis) — Similar
- [card](/interface-atlas-web/en/components/card) — Affects
- [button](/interface-atlas-web/en/components/button) — Affects

## Sources

- [Wikipedia — Vaporwave](https://en.wikipedia.org/wiki/Vaporwave)
- [Wikipedia — Synthwave](https://en.wikipedia.org/wiki/Synthwave)

---

JSON: `/interface-atlas-web/api/concept/styles/vaporwave.json` · Site: /interface-atlas-web/en/styles/vaporwave
