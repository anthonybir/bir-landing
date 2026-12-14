# Anthony Bir — Design System

The personal identity system for **Anthony Bir**, *Director · Builder*. It exists so that anything made in his name — a site, a deck, a one-pager, a form — reads as the same person: quiet, deliberate, typographic, and ink on paper.

## Source material

One source was supplied:

- `uploads/ChatGPT Image Sep 8, 2026, 04_13_10 PM.png` — a single-page identity sheet, preserved at `assets/identity-sheet.png`. It contains the AB monogram, the stacked primary lockup, a mark-only version, a circular signet, four labelled lockup uses (MARK / PRIMARY LOCKUP / SIGNET / MESSAGE VARIATION), and the messaging lines below.

No codebase, Figma file, deck, or font files were provided. Everything here is derived from that one sheet, plus explicit, flagged substitutions (fonts, icons) noted below. There is no existing product to recreate, so the single UI kit is the personal site the identity implies.

### Verbatim copy from the sheet

- `ANTHONY BIR` — wordmark
- `DIRECTOR · BUILDER` — role line
- `PEOPLE  IDEAS  SYSTEMS` / `A BRIGHTER TOMORROW` — primary message
- `STRATEGY / PEOPLE / PRODUCTS / GREATER POSSIBILITIES` — message variation
- `BUILDER OF PEOPLE, IDEAS AND A BRIGHTER TOMORROW` — footer line

Treat these five as fixed. They are the brand's only guaranteed-correct copy.

## Products & surfaces

| Surface | Status | Where |
| --- | --- | --- |
| Personal site (home, work, notes, contact) | Built | `ui_kits/personal-site/` |
| Decks | Not built — no template was supplied | — |
| Print (letterhead, cards) | Not built — ask if needed | — |

---

## Content fundamentals

**Voice.** A director who has done the work and does not need to perform it. Plain, declarative, unhurried. The reader is a peer, not an audience.

**Person.** First person singular for anything Anthony says (`I reply within a week`, `I write when something is worth writing`). Second person only when addressing the reader directly and briefly (`Tell me what you are building`). Never the corporate "we" — this is one person.

**Casing.** Three registers, and no others:
1. **Uppercase, wide-tracked** for labels, nav, buttons, eyebrows, metadata: `SELECTED WORK`, `DIRECTOR · BUILDER`, `GET IN TOUCH`.
2. **Sentence case** for headlines and body: `Builder of people, ideas and a brighter tomorrow`, `Systems outlive enthusiasm.`
3. **Mono** for years, counts and tokens: `2026`, `4 min`, `--surface-ink`.

Never Title Case A Headline. Never ALL CAPS a sentence.

**Sentence shape.** Short declaratives that land. Facts before conclusions. One idea per sentence; two sentences per paragraph is often enough. Examples in the brand voice:

- Yes: "A standard that only lives in your head is a preference, not a bar."
- Yes: "Nothing moves before the plan is agreed."
- No: "Unlock transformational growth with a people-first operating framework."

**Buttons and labels.** Two or three words, verb first: `Get in touch`, `See the work`, `Read the note`, `Send`. No "Learn more", no "Submit".

**Numbers.** Written as numerals, unpadded, in mono. Superlatives are earned or omitted.

**Punctuation.** The middot `·` separates paired words in tracked caps (`DIRECTOR · BUILDER`). Em dashes are used sparingly — one per page at most. No exclamation marks.

**Emoji.** Never. Not in UI, not in copy, not in a subject line.

**Vibe.** An architect's notebook: measured, spacious, confident without volume. The design should feel like it was set, not styled.

---

## Visual foundations

**Palette.** One hue. Ink (`#1E2B39`, sampled directly from the mark) on paper (`#F7F7F5`), with a nine-step ink ramp for text and rules and a five-step paper ramp for grounds. There is no brand accent colour on the sheet and none has been invented. The four semantic hues — moss, brass, clay, slate — are deliberate additions for status only; they are desaturated so they read as ink first.

**Type.** Two families, three roles. A high-contrast classical serif at Light for all display and headings; a geometric sans at Light for all UI, body and labels; a mono for data and tokens. Display sizes are large and set tight (76/56/42px at 1.06–1.14 line height). Body is 16px at 1.62 with a 66-character measure. The system's signature is **letterspacing**: 0.34em on identity lines, 0.22em on eyebrows, 0.14em on small caps labels.

**Spacing & layout.** A 4px-based scale (4 → 128). Sections breathe at 96–128px; elements inside a block sit at 16–24px. Content is capped at 1180px with a fluid `clamp(24px, 6vw, 96px)` gutter. Layout is a plain column grid — asymmetric two-column splits (1.25fr / 0.75fr) are the house move. The header is the only fixed element (sticky, translucent, blurred); nothing else pins.

**Backgrounds.** Flat paper, always. Full-bleed **ink bands** break up long pages and are the only inverse treatment. No gradients, no repeating patterns, no textures, no noise, no photography in the system itself. If photography is added later it should be cool-toned, high-key, and never sit under text without a solid panel.

**Borders & edges.** A 1px hairline is the default edge (`--ink-100`) and stays on soft surfaces, under the extrusion. Rules are the brand's punctuation: a 72px centred hairline appears under every lockup and every section title. Corners are near-square — 2px on controls, 3px on cards, 6px maximum. The only pill in the system is the switch track.

**Elevation.** Two systems. *Soft surfaces* (whisper neumorphism) for cards and buttons: a hairline plus a faint dual extrusion — light from the top-left, cool ink from the bottom-right (`--shadow-soft`), deepening on hover (`--shadow-soft-hover`) and inverting to a deboss when pressed or sunken (`--shadow-soft-inset`). A matching `-ink` set exists for surfaces on ink bands. The extrusion is a whisper: 6–8px blur at 8–11% ink. *Lifted steps* (`sm`/`md`/`lg`) remain for the header and dialog (the dialog stacks `lg` under its extrusion). Inputs, textareas, selects, checkboxes and the switch track are debossed at rest and rise flat on focus; the switch thumb and the active tab are extruded (tabs sit in a debossed segmented track); tags and icon buttons follow Button.

**Cards.** Paper-050 ground, 1px hairline, 3px radius, 32px padding, soft extrusion. On hover: border darkens to `--ink-200`, extrusion deepens, and the card rises 1px. Ink-toned cards carry the same extrusion with an `--ink-700` edge. `tone="sunken"` is debossed. Never a coloured left border.

**Interaction states.** Hover deepens ink rather than lightening it (`--ink-800` → `--ink-900`) and deepens the extrusion. Press inverts the extrusion to a deboss; flat (ghost) controls nudge down 1px instead. No scaling. Focus is a full-ink border, plus a 3px translucent ink ring on keyboard focus. Disabled is 40% opacity — never grey text on grey fill.

**Motion.** 140ms for UI feedback, 220ms for state, 700ms for page reveals, all on one curve: `cubic-bezier(.2,.6,.2,1)`. Reveals are a 10px rise with a fade. No bounce, no spring, no parallax, no scroll-jacking, no looping animation.

**Transparency & blur.** Two uses only: the sticky header (88% paper + 10px blur) and the dialog scrim (42% ink + 10px blur). Nothing else is translucent.

**Protection.** Text never sits on imagery without a solid panel behind it. Ink bands, not gradient scrims.

---

## Iconography

- **Set:** [Phosphor Icons](https://phosphoricons.com), **Light** weight, loaded from CDN: `https://unpkg.com/@phosphor-icons/web@2.1.1/src/light/style.css`. Use via the `Icon` component (`<Icon name="arrow-right" />`).
- **SUBSTITUTION — please confirm.** The identity sheet contains no icons at all, so no icon system was inherited. Phosphor Light was chosen because its hairline stroke matches the sheet's 1px rules and light type. If you have a preferred set, say so and it will be swapped in one file.
- **Weight and size.** `ph-light` only, at 16–20px inline and up to 26px as a standalone pillar glyph. Never mix in `ph-bold`, `ph-fill`, or duotone.
- **Colour.** `--text-primary` or `--text-muted` on paper; `--ink-200` on ink bands. Icons are never coloured with semantic hues.
- **Glyphs in regular use.** `arrow-right`, `arrow-up-right`, `caret-down`, `x`, `check`, `envelope-simple`, `linkedin-logo`, `compass`, `users-three`, `lightbulb`, `blueprint`, `calendar-blank`.
- **No hand-drawn SVGs, no PNG icons, no emoji.** The middot `·` is the only Unicode character used decoratively.
- **Logo assets are raster.** `assets/*.png` are crops of the supplied sheet — there is no vector source. See "Caveats".

---

## Fonts — flagged substitution

No font files were supplied. Nearest Google Fonts matches are loaded in `tokens/fonts.css`:

| Role | Used here | Matching |
| --- | --- | --- |
| Display / headings | **Cormorant Garamond** 300–500 | the high-contrast classical serif of the `ANTHONY BIR` wordmark and AB monogram |
| UI / body / labels | **Jost** 200–400 | the light geometric sans of the tracked caps lines |
| Data / tokens | **JetBrains Mono** 300–400 | no counterpart on the sheet — a functional addition |

**Please send the real font files** (or name the typefaces) and they will replace these in one file.

## Intentional additions

Nothing in the source defined UI components, so a standard primitive set was authored to the brand's needs. Additions worth naming explicitly:

- `Icon` — a wrapper for the substituted Phosphor set, so the glyph source can be swapped in one place.
- `Eyebrow` and `Rule` — components for the sheet's two strongest devices (tracked caps, 72px hairline), used everywhere.
- Semantic colours (moss / brass / clay / slate) — the sheet is monochrome; status states need hues.
- Soft surfaces (whisper neumorphism) across cards, buttons, controls, tabs and dialog — requested addition; kept faint so the hairline still leads.
- Mono typeface — for years and figures.

## Caveats

- **Raster logos.** `assets/mark.png`, `lockup-horizontal.png`, `lockup-stacked.png` and `signet.png` are crops of the supplied PNG; the reverse variants were derived by keying the ink out of the same crops. They will soften above ~350px. **A vector (SVG/AI) master is the single most valuable thing you could send.**
- The wordmark was not redrawn or recreated — where a vector mark would be needed, the system falls back to type.

---

## Index

**Root**
- `styles.css` — the only file consumers link; `@import`s everything below.
- `readme.md` — this file. `SKILL.md` — Agent Skills entry point. `thumbnail.html` — homepage tile.

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `elevation.css`, `motion.css`, `base.css`

**`assets/`** — `identity-sheet.png` (source), `mark.png`, `mark-ink.png`, `mark-reverse.png`, `lockup-horizontal.png`, `lockup-horizontal-reverse.png`, `lockup-stacked.png`, `lockup-stacked-reverse.png`, `signet.png`

**`components/`** (each with `.d.ts`, `.prompt.md`, and one card per folder)
- `core/` — Button, IconButton, Icon, Badge, Tag, Rule, Eyebrow, Logo
- `forms/` — Field, Input, Textarea, Select, Checkbox, Switch
- `surfaces/` — Card, Pullquote, Dialog
- `navigation/` — Tabs, SiteHeader, SiteFooter

**`ui_kits/personal-site/`** — `index.html` (interactive), `app.screen.js`, `home.screen.js`, `work.screen.js`, `notes.screen.js`, `contact.screen.js`, `README.md`

**`guidelines/`** — 20 specimen cards: colours (ink, paper, semantic, pairings), type (display, titles, body, tracked caps, mono, pairing in use), spacing (scale, rhythm, radii, elevation, soft surfaces, motion), brand (lockups, signature lines, ink panel, iconography)
