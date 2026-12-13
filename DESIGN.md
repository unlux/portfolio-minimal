---
name: unlux.dev
description: Lakshay Choudhary's site, set as a reconciled statement of work.
colors:
  paper: "#f4f6f8"
  ink: "#15171a"
  graphite: "#5b6168"
  rule: "#d6dad7"
  ballpoint: "#2448b8"
  ballpoint-wash: "#2448b81f"
  paper-dark: "#16181b"
  ink-dark: "#eceeec"
  graphite-dark: "#a0a6ad"
  rule-dark: "#30343a"
  ballpoint-dark: "#a3b5ff"
  ballpoint-wash-dark: "#a3b5ff2e"
typography:
  display:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 6.4vw, 54px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  figure-lead:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "clamp(34px, 5vw, 44px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  figure-lead-phone:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  mail-close:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "clamp(26px, 4.4vw, 34px)"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "-0.02em"
  thesis:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "clamp(20px, 2.6vw, 23px)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  title-lead:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  mail:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.55
  lede:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  title-total:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.55
  heading-section:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.55
  nav:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  figure-note:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.35
  page-title:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "clamp(32px, 5vw, 42px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  page-lede:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  doc-body:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  doc-heading:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  doc-subheading:
    fontFamily: "BDO Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.35
spacing:
  s1: "4px"
  s2: "8px"
  s3: "12px"
  s4: "16px"
  s5: "24px"
  s6: "32px"
  s7: "48px"
  s8: "64px"
  s9: "96px"
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    width: "760px"
    padding: "24px 16px 96px"
  link-action:
    textColor: "{colors.ballpoint}"
  link-quiet:
    textColor: "{colors.ink}"
  link-quiet-hover:
    textColor: "{colors.ballpoint}"
  nav-link:
    textColor: "{colors.graphite}"
    typography: "{typography.nav}"
  nav-link-hover:
    textColor: "{colors.ballpoint}"
  mail-primary:
    textColor: "{colors.ballpoint}"
    typography: "{typography.mail}"
  mail-close:
    textColor: "{colors.ballpoint}"
    typography: "{typography.mail-close}"
  ledger-heads:
    textColor: "{colors.graphite}"
    typography: "{typography.small}"
    padding: "0 0 8px"
  line-item:
    padding: "24px 0"
  line-item-lead:
    padding: "32px 0 48px"
  figure:
    textColor: "{colors.ink}"
    typography: "{typography.figure}"
  figure-lead:
    textColor: "{colors.ink}"
    typography: "{typography.figure-lead}"
  ledger-total:
    padding: "16px 0 0"
  contribution-strip:
    textColor: "{colors.graphite}"
    width: "369px"
    height: "47px"
  list-row:
    padding: "12px 0"
---

# Design System: unlux.dev

## Overview

**Creative North Star: "The Reconciled Statement"**

The site reads like a statement of work that has been checked against the books. Each line item names a piece of work, says what it does in a sentence or two, and carries the figure that proves it in a right-hand column. The reader scans down that column to see whether the pattern holds. A double rule closes the ledger with a total, the GitHub record, the way an accountant closes a statement. The world refuses the category default for a developer portfolio, a big name over a grid of project cards.

Everything is set on cool paper in one grotesque. Hierarchy comes from size, weight and the weight of the rules, never from boxes, shadows or colour. Ballpoint blue appears only where a reader can act, so the email and the links are the only coloured ink on the page. The page is light by default because the main reader is a recruiter at a desk in daylight; a dark palette follows the system setting.

Motion is small and earned. The page works as a static document first; motion only acknowledges an action or bridges a change, and one moment, the theme switch, is authored. See Motion.

**Key Characteristics:**
- One column, 760px wide, read top to bottom like a document.
- Figures right-aligned in their own column, one loud figure per page.
- Rules do the structural work: hairlines between items, ink rules under section heads, a double rule above the total.
- Three colours: paper, an ink family, and ballpoint blue for actions.
- No cards, no shadows, no rounded corners, no status colours.

## Colors

A cool, near-neutral paper with graphite and ink text, and one blue that means "you can click this".

### Primary
- **Ballpoint** (#2448b8 light, #a3b5ff dark): every link and the email address, and nothing else. Hover thickens the underline; focus draws a 2px ballpoint outline.
- **Ballpoint wash** (#2448b81f light, #a3b5ff2e dark): text selection background only.

### Neutral
- **Paper** (#f4f6f8 light, #16181b dark): the page ground. There is no second surface colour.
- **Ink** (#15171a light, #eceeec dark): headings, body text, figures, quiet links, and the structural rules (2px ledger opener, 1px section openers, the double total rule).
- **Graphite** (#5b6168 light, #a0a6ad dark): descriptions, stacks, figure notes, column heads, dates, nav links at rest, and the contribution strip. Contrast on paper is 5.78:1 light and 7.24:1 dark.
- **Rule** (#d6dad7 light, #30343a dark): hairlines between line items and list rows, and the resting underline of quiet links. Never used for text.

### Named Rules
**The Ballpoint Rule.** Ballpoint marks everything you can act on, and nothing else. If an element is blue and clicking it does nothing, it is wrong; if it is a link and it is not blue at rest or on hover, it is wrong.

**The Three Colours Rule.** The palette is paper, the ink family (ink, graphite, rule) and ballpoint. No status dots, no success green, no warning amber, no second accent. Live state, like the Discord status, is written as graphite text.

**The Light First Rule.** The light palette is the default. The dark palette switches through `prefers-color-scheme` and is derived from the light one; it has not yet been reviewed by Lakshay.

## Typography

**Font:** BDO Grotesk by Lokal Container (OFL 1.1, licence in `docs/mockups/fonts/BDO-Grotesk-OFL.txt`), fallback `system-ui, sans-serif`, self-hosted as three static WOFF2 files at 400 (Regular), 500 (Medium) and 600 (DemiBold). One family for everything. A sharp neo-grotesque in the Swiss revival that Creative Boom's "50 fonts that will shape design in 2027" (7 December 2026) leads with, and the free face on that list closest to the Söhne and Die Grotesk moment. Its tabular figures keep punctuation at normal width, so the figure column uses them. Chosen on 2026-12-12 from eight free candidates set on the real hero and ledger (`docs/mockups/font-comparison-2026.png`); it replaced an interim pick of Libre Franklin.

### Hierarchy
- **Display** (600, clamp(38px, 6.4vw, 54px), line-height 1.02, tracking -0.035em): the name, once, as the h1.
- **Figure lead** (500, clamp(34px, 5vw, 44px), line-height 1, tracking -0.035em; 36px on phones): the first figure of the lead line item only. The largest number on the page.
- **Mail close** (500, clamp(26px, 4.4vw, 34px), tracking -0.02em): the email repeated in the footer.
- **Thesis** (400, clamp(20px, 2.6vw, 23px), line-height 1.4, tracking -0.01em, max 34ch): the one-line thesis under the name, and the footer's closing question.
- **Title lead** (600, 24px, line-height 1.25, tracking -0.015em): the lead line item's name.
- **Figure** (500, 22px, line-height 1.15, tracking -0.02em): every other figure in the right column.
- **Title** (600, 20px, line-height 1.25, tracking -0.01em): line item names.
- **Mail** (500, 19px): the primary email in the intro.
- **Lede** (400, 17px): the lead line item's description.
- **Body** (400, 16px, line-height 1.55, measure 50 to 58ch): descriptions and running text.
- **Title total** (600, 16px): the total line's label.
- **Heading section** (600, 15px): section titles inside the ledger heads.
- **Nav** (400, 15px): handle, nav links, footer links, "All projects".
- **Small** (400, 14px): column heads, stack lines, the agents note.
- **Figure note** (400, 14px, line-height 1.35, max 24ch, balanced): the caption under each figure.

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`. Figures in the figure column use tabular numerals; dates stay proportional, because BDO Grotesk's tabular set switches to a distinct zero that reads as code next to body text.

### Named Rules
**The One Loud Figure Rule.** Only the lead line item's first figure goes above 22px. Every other figure, including the total, sits at the Figure size so the lead reads as the headline proof.

**The Figure Column Rule.** Figures live in the right column, right-aligned, at weight 500 in ink, each with a graphite note beneath it. A claim without a figure does not get a line item.

## Layout

A single centred column, 760px max, with 16px side padding and 24px top padding; the page ends with 96px of bottom padding. The top line is the handle at left and three nav links at right on one baseline, 24px apart.

The intro starts 64px below the top line (48px on phones). The ledger starts 64px after the intro; every later section starts 96px after the one before. The footer starts 96px after the last section and has 32px above its content.

Line items are a two-column grid, `minmax(0, 1fr)` for the text and `minmax(9rem, auto)` for the figures, with 8px row gap and 32px column gap. Standard items have 24px vertical padding; the lead item has 32px above and 48px below. Figures stack with 16px between them. List rows (experience, writing) are a two-column grid with the date right-aligned and 12px vertical padding.

One breakpoint, at 600px. Below it, line items collapse to one column and reorder to title, figure, description, stack, so a phone reader still meets each figure right after its name. Figures go left-aligned, the lead figure drops to 36px, column-head notes hide, and list-row dates move under their label.

Spacing comes from a 4-based scale (`s1` 4px through `s9` 96px); use the scale, not one-off values.

## Elevation & Depth

Flat. No shadows anywhere, no tonal layering, no second surface. Depth and grouping come from rules alone.

### Named Rules
**The Rule Weights Rule.** Rule weight carries the structure, and each weight has one job:
- 1px rule colour: between line items and between list rows.
- 1px ink: under every section head except the ledger's, and above the footer.
- 2px ink: under the ledger's heads, and nowhere else. The ledger is the only section that opens with it.
- 4px double ink: above the total, as the ledger's last line.
The last line item before the total drops its hairline so the double rule stands alone.

## Shapes

Square everything. No border radius on any element, no cards, no boxes, no pills. The only shapes are horizontal rules and the contribution strip's 5px squares on a 7px pitch, filled with graphite at four opacities (0.16, 0.34, 0.58, 1). The focus outline carries a 1px radius, the one curve on the page, and it should stay that small.

## Components

### Links
Plain underlined text; the underline is the affordance.
- **Action link:** ballpoint text, 1px underline 3px below the baseline. Hover thickens the underline to 2px. Focus shows a 2px ballpoint outline offset 3px.
- **Quiet link:** used for line item titles, writing rows and footer links. Ink text with a rule-coloured underline at rest; hover turns text and underline ballpoint.
- **Nav link:** graphite, no underline; hover turns ballpoint.

### Email
The contact address, always a `mailto:` link in ballpoint.
- **Primary** in the intro at Mail size, on one line with the CV link (ink, rule-coloured underline). They sit 24px apart and wrap with 8px row gap.
- **Close** in the footer at Mail close size, under the Thesis-size question "Questions about any of this work, or anything else:".

### Ledger heads (signature)
The section title (Heading section, ink) at left and a graphite Small note at right ("Figures as of December 2026") on one baseline, 8px above the rule. The note is a column head beside the title, never a label above it, and it hides on phones.

### Line item (signature)
An `article` with the name as a Title-size quiet link, a graphite description (max 50ch), an optional Small stack line 12px below, and one or more figures in the right column. Variants:
- **Lead:** Title lead name, Lede description, first figure at Figure lead size. One per page.
- **Standard:** Title name, Body description, Figure-size figures.
- **Compact:** a one-line description, no stack line.

### Total line (signature)
Opens with the 4px double ink rule and 16px of padding. Left: a Title total label, a graphite sentence (max 46ch) and the contribution strip (up to 369px wide, graphite). Right: one Figure-size figure with its note.

### List rows
For experience and writing. Label in ink with a graphite qualifier, date at right in graphite with proportional numerals, 1px rule hairline below each row. Writing rows are quiet links.

### Footer
Opens with a 1px ink rule. Closing question, the large email, a row of quiet links (15px, 24px apart) with the Discord status as graphite text at the end, then a Small graphite note pointing agents to `/index.md` and `/llms.txt`.

States: links are the only interactive elements, so hover and focus-visible are the only states. There are no buttons, inputs, disabled or error states in this world yet.

## Motion

Paper and ink: things don't fly, slide or bounce. Nothing loops, nothing runs on scroll, and no animation library is installed. Figures and the GitHub strip never animate, because they are what the reader came to read.

- **Theme switch (the authored moment).** The new theme spreads out from the toggle like ink from a pen point: a View Transition clips `::view-transition-new(root)` open as a circle from the button's centre, 480ms `cubic-bezier(0.33, 1, 0.68, 1)`, with the old page held still underneath (`components/theme-toggle.tsx`, `app/global.css`).
- **Page changes.** Only the page content and footer change: the `<ViewTransition update="page">` in `app/layout.tsx` fades the old page out in 80ms, then fades the new one in over 200ms, both on the shared strong ease-out `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. The two never overlap, nothing moves sideways, and the header stays put.
- **Project names.** The project name you click (in the ledger or the project index) moves and grows into the project page's heading, and back: a shared view transition, 320ms `cubic-bezier(0.77, 0, 0.175, 1)`, aspect ratio kept, with the two text snapshots handing over in the first 90ms so letters don't ghost. Reduced motion skips the move and the heading just appears.
- **Feedback.** Hover colour and underline changes ease over 120ms `ease`, only where the device can hover. The theme icon presses to 0.92 and `.st-button` to 0.97 in 120ms ease-out.
- **Late content.** The Discord line fades in over 240ms with `@starting-style` instead of popping in.
- **Reduced motion.** The theme switch becomes a clean cut, because a crossfade between inverted palettes passes through unreadable grey. Page changes drop the old page at once and fade the new one in over 120ms. Hover and press feedback stay.
- **Durations and curves.** Feedback 120ms, routine changes up to 300ms, the authored moment under 500ms. Exits are faster than entrances. Entrances and exits use `--ease-out`, colour changes `ease`, and nothing uses `ease-in`.

## Do's and Don'ts

### Do:
- **Do** use ballpoint (#2448b8 light, #a3b5ff dark) only for things a reader can click.
- **Do** put each line item's proof in the right column as a right-aligned figure at weight 500, with a 14px graphite note under it.
- **Do** open the ledger with a 2px ink rule, close it with a 4px double ink rule, and open every other section with a 1px ink rule.
- **Do** separate line items and list rows with 1px hairlines in the rule colour (#d6dad7 light, #30343a dark).
- **Do** set everything in BDO Grotesk at 400, 500 or 600.
- **Do** set the figure column with tabular numerals, and leave dates proportional.
- **Do** keep light as the default palette and switch to dark through `prefers-color-scheme`.
- **Do** keep the email in the first viewport and again in the footer.
- **Do** build every page to work static first, and add motion only for feedback, a change of state or page, or the one authored moment (see Motion).
- **Do** keep code blocks dark in both themes, a standing project rule. This world has no code block yet, so its palette is unresolved.

### Don't:
- **Don't** add cards, shadows, border radius, badges or status dots.
- **Don't** add a fourth colour: no success green, no warning amber, no second accent.
- **Don't** make any figure other than the lead line item's first figure larger than 22px.
- **Don't** colour headings, figures or decoration ballpoint.
- **Don't** put a label above a heading. A column note sits on the heading's line, at the right.
- **Don't** open the homepage with a big name over a grid of project cards.
- **Don't** add a second typeface or weights outside 400, 500 and 600.
