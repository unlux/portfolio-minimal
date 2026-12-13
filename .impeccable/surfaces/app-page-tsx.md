---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["docs/mockups/a-proof-column.html"]
---

# Homepage

Scope: the homepage (`app/page.tsx`), mocked first as `docs/mockups/a-proof-column.html`. Static only; motion comes later.

Mode: Persuade. The visitor decides whether Lakshay is worth contacting. Primary action: email `contact@unlux.dev`. Secondary: the CV PDF.

Audience and scene: a recruiter at a desk in daylight, comparing a dozen candidate tabs in under a minute; an agent parsing the same page. Light theme by default, dark theme supported through the system setting.

Job: within the first viewport, the visitor knows who this is, what they build, the single strongest proof, and how to reach them.

Proof: Reconexa figures (A$1.29M processed at one clinic, 98.3% matched with no correction), research pipeline (3,200+ firms), RFP system (114 reviewed, 7 sent), retro-fast (used every sprint), GitHub (9,482 contributions in 12 months, 93% private). All approved for publication.

Constraints: see PRODUCT.md brand commitments. No availability signal. Websites never headline.

## Direction contract

THESIS: The homepage is a reconciled statement of work: every line item carries the figure that proves it, read down a right-hand column, closed by a double-ruled total. It refuses the category default of a big-name hero over a grid of project cards.

OWN-WORLD: Cool paper ground (#f4f6f8), graphite and ink text, ballpoint blue reserved for things you can act on. One grotesque (BDO Grotesk) in three weights (400, 500, 600), tabular figures in the figure column. Hairline rules between line items, a 2px ink rule that only the ledger opens with, 1px ink rules for every other section, a double rule above the total as the ledger's last line. Right-aligned figures. Three colours only: no status dots, no cards, no shadows, no radius.

STORY: The visitor reads the name and the one-line thesis, sees the lead line item and its figure, finds the email beside the thesis, then scans down the figure column to confirm the pattern holds, and leaves with the email or the CV.

FIRST VIEWPORT: At 1280x800: a small handle and three nav links on one line; the name as the h1 at the left; a two-sentence thesis below it; the email (primary, ballpoint, underlined) and the CV link on one line; then the ledger's column heads and the full Reconexa line item with A$1.29M as the largest figure on the page. At 390 wide the name, thesis, email and the start of the Reconexa entry fit above the fold.

FORM: seed: none (pinned), "i like A better" (Lakshay choosing mockup A, the proof column, over mockup B, 2026-12-12).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

- Whether the contribution strip in the total line earns its place at phone width.
- Dark theme palette is derived, not yet reviewed by Lakshay.
