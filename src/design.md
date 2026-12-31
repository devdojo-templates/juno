# Juno — design system

## Atmosphere

A quiet personal site for one person who writes. Warm paper, an oversized
serif voice, and hairline rules doing the work that cards and boxes usually
do. It should feel like a well-set page rather than a product landing page:
generous air, very little chrome, nothing that competes with the writing.

The whole personality lives in one interaction — *the row* — and in the amount
of space around everything else.

## Colors

Warm off-white paper, warm near-black ink, and a single amber accent. There is
no second accent and no gradient anywhere.

| Role | Token | Value | Used for |
|---|---|---|---|
| Canvas | `--color-canvas` | `#FBFAF8` | every page background |
| Surface | `--color-surface` | `#FFFFFF` | the one raised element (the Now band) |
| Ink | `--color-ink` | `#191817` | headings, row titles, emphasis — 17.0:1 |
| Muted | `--color-muted` | `#57534D` | body copy and descriptions — 7.3:1 |
| Faint | `--color-faint` | `#767069` | dates, years, meta — 4.7:1 |
| Line | `--color-line` | 12% ink | every hairline rule |
| Accent | `--color-accent` | `#B87D12` | the bright amber. never text |
| Accent deep | `--color-accent-deep` | `#8F5F0C` | the only amber allowed on a word — 5.3:1 |
| Accent ink | `--color-accent-ink` | the ink | text sitting on an amber fill — 5.1:1 |

**Two ambers, on purpose.** One amber cannot both glow as a 1px rule and be
read as a word. `accent` is the bright one and is never applied to text;
`accent-deep` is the same hue taken dark enough to clear AA. Reaching for
`text-accent` instead of `text-accent-deep` is the mistake this pair exists to
prevent. The faint tier is 4.5:1 on the canvas but 4.48:1 on the Now band's
wash, so the wash uses `text-muted` for its meta line, never `text-faint`.

**The accent budget.** Amber is only ever allowed to be one of three things:

1. **A hairline, a mark, or a dot** — the row mark, the active-nav dot, the availability
   dot, an Active project's dot, the Now band's dot, the nav avatar's ring on
   hover, the prose blockquote's rule, the focus ring.
2. **A link's underline or its small label** — `decoration-accent` on hover,
   and `text-accent-deep` on "Read", "Visit", and the inline contact links.
3. **The Now band's 7% wash**, which is the largest amber area on the site and
   should stay that way.

Never on a heading, never as a fill bigger than that wash, and never a second
hue alongside it. There is no solid amber button anywhere — a personal site
asks, it does not convert, so the calls to action are links.

## Typography

Two families. **Newsreader** carries voice — the hero, section labels, post
titles, prose subheadings, pull quotes. **Inter** carries information — nav,
row titles, body copy, dates, buttons. They are never mixed inside one line.

| Role | Size | Notes |
|---|---|---|
| Hero | `clamp(2.75rem, 7vw, 4.5rem)` | Newsreader 400, leading 1.06, tracking -0.02em |
| Page title | `clamp(2.25rem, 5vw, 3rem)` | Newsreader 400 |
| Section label | `text-3xl` | Newsreader 400, sits in the left rail |
| Row title | `text-base sm:text-[1.0625rem]` | Inter 500, ink |
| Body | `text-base/7` | Inter 400, muted, measure 65–72ch |
| Meta | `text-base sm:text-sm` | Inter 400, faint, `tabular-nums` on dates |

Headings take a period, consistently — "Writing." not "Writing". It is the
reference's voice and it holds the whole site together.

## Spacing & radius

One 4-based scale. Sections run `py-16` on mobile and `py-28` from `sm:` up;
the hero opens at `pt-24` / `sm:pt-36`. Always more space above a heading than
below it. The page container is `max-w-3xl` — this is one person's site, not a
product page — and only the Now band breaks wider, to `max-w-5xl`.

Radius is nearly absent by design: `rounded-2xl` on the Now band, `rounded-lg`
on prose images and code blocks, `rounded-full` on the avatar. Rows, rules, and
sections have no radius at all.

## Components

- **The row** — the signature. A full-width link with a bottom hairline. On
  hover *or* `focus-visible`, a 2px amber mark arrives in the margin, the row
  steps 10px aside to make room for it, and the trailing date crossfades into
  "Read". The row travels as one object; that is the whole idea. An earlier
  version crept a rule along the baseline instead and read as unfinished — a
  partial line looks like something interrupted, a whole row stepping aside
  looks like an answer. Built as `@utility row-link` / `row-mark` / `row-body`
  / `row-meta` so every list inherits it. Nothing lifts, scales, or shadows.
- **The editorial two-column** — `md:grid-cols-[7rem_1fr]` with a serif label
  in the left rail and hairline rows on the right. Used for writing, projects,
  and the archive so the site has one list grammar, not three.
- **The Now band** — the page's only surface: a 7% amber wash, `rounded-2xl`,
  breaking wider than the content around it. It is the composition break that
  keeps the home page from being one even column.
- **Links, not buttons** — Juno ships no filled button. The closing call to
  action is an oversized serif mailto whose underline turns amber on hover,
  and the "all writing" / "all projects" links carry a 2px arrow nudge.
  `--color-accent-ink` exists for the day a site owner adds a filled button;
  it is the ink, not white, because white on this amber is only 2.9:1.

## Voice

First person, specific, unhurried. Short declarative sentences. Name real
tools, real numbers, real dates: "I spent three weeks getting one animation
right," never "passionate about crafting delightful experiences." Descriptions
are one line and end in a period. No exclamation marks after the greeting, no
marketing verbs, no emoji anywhere.

## Anti-patterns

- An eyebrow or kicker above a heading. The heading carries itself.
- A card grid. Juno separates with hairlines and whitespace; if something
  needs a box, it probably needs less content instead.
- Centered sections. Everything is left-aligned to the container edge.
- Gradient text, glass, glow, or a shadow used as decoration.
- Emoji standing in for an icon. Icons are drawn SVG at a consistent weight.
- A second accent color, or amber used outside the six-place budget.
- Applying the reveal animation to every section — the page gets one entrance.

## Tokens

```css
@theme {
    --font-display: 'Newsreader', ui-serif, Georgia, 'Times New Roman', serif;
    --font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;

    --color-canvas: #fbfaf8;
    --color-surface: #ffffff;

    --color-ink: #191817;
    --color-muted: #57534d;
    --color-faint: #767069;

    --color-line: color-mix(in oklab, var(--color-ink) 12%, transparent);
    --color-line-strong: color-mix(in oklab, var(--color-ink) 22%, transparent);

    --color-accent: #b87d12;
    --color-accent-deep: #8f5f0c;
    --color-accent-ink: var(--color-ink);
    --color-accent-wash: color-mix(in oklab, var(--color-accent) 7%, var(--color-canvas));

    --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
}
```
