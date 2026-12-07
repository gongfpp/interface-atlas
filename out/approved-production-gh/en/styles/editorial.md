# Editorial / 杂志编辑风

> Styles · `id: editorial`

A visual language that lays out the page like a magazine spread: serif display headings, drop caps, hairline column rules, issue numbering and generous margins, with imagery woven into a page-turning rhythm. Black, white and grey grounds, serif-and-sans pairing — the layout tells the story, not ornament.

**Aliases:** 杂志编辑风 · 杂志风 · 编辑排版风 · 报刊风格 · 首字下沉那种排版 · 衬线大标题风 · Magazine Layout · Editorial Design

**Category:** Style / Visual Language

## When to use

- Content products — long-form, digital magazines, portfolios, brand journals
- Brands that want cultural gravitas and respect for the written word
- Narrative pages with a clear image-text hierarchy

## When not to use

- Task-oriented tools where efficiency beats reading experience
- Dashboards and lists meant for rapid scanning
- Teams without typographic skill — bad serif work exposes itself

## Variants

- **Broadsheet** (大报风) — Newspaper columns, dense setting, B&W photography, hairline rules
- **Glossy Magazine** (光面杂志) — Big imagery, display type, generous whitespace — fashion monthly
- **Digital Editorial** (数字编辑风) — Web-adapted — serif display with modern body typography

## Design spec

- **typography:** Italic serif headlines with serif body
- **color:** Warm paper #FBF9F4, ink text, brown accents
- **border:** Hairline rules instead of card boxes
- **shadow:** Soft shadow on photo cards only
- **spacing:** Multi-column layout, airy leading
- **motion:** 150–200ms fades and underline transitions, restrained, no bounce
- **states:** Hover reveals an underline and turns brown; focus shows a visible ink dotted frame; active sinks one pixel; disabled fades to light grey; error uses a brown accent with an italic note

## Implementation

**CSS:** `font-family: Georgia` `font-variant-numeric: oldstyle-nums` `column-count` `border-top: 1px solid` `text-indent`

Type carries it: high-contrast serif display (Playfair/Georgia), serif or humanist sans body at 60–75 characters per line; drop caps float over 3–4 lines; separate with 1px hairlines and whitespace plus small-caps eyebrows at 0.15em tracking; oldstyle numerals for numbering. Prefer black-and-white or duotone imagery; dark mode uses warm black to keep the paper feel.

## Agent task prompt

```text
Build the full /en/styles/editorial/ page. Display direction: THE INTERFACE REVIEW; Interfaces can be a kind of literature.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "controls prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Broadsheet, Glossy Magazine, Digital Editorial. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

Compare composition, proportions, typography, artwork and interactions before changing code. Never treat a generated image as a functional page or runtime screenshot. Verify Home visibility, dialog history, preserved edits, clipboard failure, keyboard, narrow layouts and reduced motion. Capture actual screenshots and outcomes with tests/atlas-pages.spec.mjs and report remaining gaps.
```

### Other prompt layers

**Basic:** "Design an interface in Editorial style: serif display headings, drop caps, hairline rules and issue numbering — lay out content like a magazine spread."

**Design:** "Editorial spec: paper white #FAF8F4 ground, near-black #1A1816 text; high-contrast serif headings 36px+, small-caps eyebrows with wide tracking; serif body 17px/1.75 at 60–75 characters; 3-line drop caps; 1px hairlines with Roman or oldstyle numerals; B&W or duotone imagery. Dark mode: warm black #17150F with cream text."

**Implementation:** Build the full /en/styles/editorial/ page. Display direction: THE INTERFACE REVIEW; Interfaces can be a kind of literature.. Follow the latest whole-page image proposal for layout, typography, artwork, materials and components. Desktop grid areas: "title title title" "notes art variants" "controls prompt prompt". Do not just recolour a template.

Keep an icon plus Home link fixed at the top left, at least 44×44px, visible on mobile without opening a menu. Variants: Broadsheet, Glossy Magazine, Digital Editorial. Update the design and prompt without overwriting manual edits. Native dialogs support Escape, focus return and browser Back/Forward. Preserve saves, locale switching, style guide and editable prompts; select text for manual copy when clipboard access fails. Base transition: 180ms, disabled with reduced motion. Reflow at desktop, 390px and 320px.

Use AtlasPage.astro, atlas-designs.ts, atlas-runtime.ts and atlas-pages.css. Keep the legacy /style-scenes/ examples separate; do not embed them into the detail page.

## Related

- [swiss-style](/interface-atlas-web/en/styles/swiss-style) — Similar
- [minimalism](/interface-atlas-web/en/styles/minimalism) — Similar
- [documentation](/interface-atlas-web/en/pages/documentation) — Used with
- [card](/interface-atlas-web/en/components/card) — Affects
- [navbar](/interface-atlas-web/en/components/navbar) — Affects

## Sources

- [Butterick's Practical Typography](https://practicaltypography.com/)
- [Wikipedia — Editorial design](https://en.wikipedia.org/wiki/Editorial_design)

---

JSON: `/interface-atlas-web/api/concept/styles/editorial.json` · Site: /interface-atlas-web/en/styles/editorial
