# Repository instructions

## Primary objective

This repository is a responsive Figma-to-HTML/CSS/JavaScript portfolio demo.

Preserve the current approved visual design and all existing behavior. Architecture and cleanup tasks are refactors, not redesigns.

The project must remain:

- semantic HTML5
- modular modern CSS
- vanilla JavaScript
- lightweight and framework-free
- responsive and accessible
- suitable for later CMS or template integration

Do not modify this `AGENTS.md` unless explicitly instructed.

## Visual preservation

The rendered page must remain visually equivalent at desktop, tablet, and mobile viewports.

Do not deliberately change:

- content or page structure
- images or assets
- typography appearance
- colors
- section composition
- element dimensions
- container widths or gutters
- spacing or alignment
- responsive breakpoints or behavior
- animations, transitions, interactions, or visual effects

During refactoring, preserve existing literal and computed values. Do not infer replacement design values from screenshots unless the task explicitly requests a redesign.

## Immutable global page background

The continuous diagonal background lines are implemented globally through:

- `.page-background`
- `.page-background__lines`

Unless explicitly instructed, do not:

- edit or rename these selectors
- move their HTML
- duplicate them inside sections
- create section-specific diagonal-line backgrounds
- change their dimensions, position, scale, opacity, gradient, mask, repetition, rendering, or responsive behavior
- introduce section boundaries that create visible line breaks

The uninterrupted page-level background is approved and immutable.

## Tech stack and dependencies

Use the existing stack:

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- pnpm
- Lenis
- Biome
- Stylelint
- GitHub Actions

Do not add React, Vue, Angular, Next.js, Astro, Bootstrap, Tailwind CSS, jQuery, Sass, CSS-in-JS, page builders, component frameworks, or unnecessary dependencies unless explicitly requested.

Do not rewrite the project into another framework.

## Important project files

Respect the existing structure and CSS import order unless a justified task explicitly requires a change.

- `index.html` — semantic markup, content, accessibility attributes, IDs, classes, and `data-*` hooks
- `src/styles/main.css` — CSS entry point and import order
- `src/styles/tokens.css` — tokens and semantic aliases
- `src/styles/base.css` — reset and base rules
- `src/styles/layout.css` — containers, global page background, and shared layout
- `src/styles/components.css` — shared UI and shell styles
- `src/styles/sections.css` — shared section-title behavior and animations
- `src/styles/sections/offer-hero.css` — Hero
- `src/styles/sections/about-company.css` — About
- `src/styles/sections/agency-values.css` — Values
- `src/styles/sections/agency-services.css` — Services
- `src/styles/sections/agency-portfolio.css` — Portfolio
- `src/styles/sections/agency-team.css` — Team
- `src/styles/sections/agency-contact.css` — Contact and statistics
- `src/styles/sections/shared-section-layout.css` — current shared section alignment overrides
- `src/styles/sections/site-footer.css` — Footer
- `src/styles/sections/scroll-effects.css` — reveal and scroll effects
- `src/styles/utilities.css` — utilities
- `src/styles/custom-cursor.css` — custom cursor
- `src/scripts/main.js` — module initialization
- `src/scripts/modules/` — independent interaction modules
- `public/` — static assets

Do not commit `dist/` or `node_modules/`.

Do not create a large new folder hierarchy merely for architectural appearance.

## CSS architecture

Evolve the CSS toward four layers:

1. design tokens
2. layout primitives
3. reusable visual patterns/components
4. section-specific composition

Shared foundations may include:

- semantic color aliases
- typography tokens
- spacing tokens
- motion duration and easing tokens
- neutral layout rails
- container and section patterns
- section heading, kicker, and title patterns
- stack/gap patterns

Section-specific CSS must retain:

- unique grids and art direction
- section-specific media dimensions
- decorative glows and frames
- unique responsive composition
- section-specific animations
- unique cards, sliders, and layouts that are not genuinely reusable

Do not convert every element into a generic component. Create shared abstractions only for patterns that genuinely repeat or form part of the design system.

Preserve the art-directed character of Hero, About, Values, Services, Portfolio, Team, Contact, and Footer.

## Neutral layout token

Unrelated sections must not depend semantically on About-specific variable names.

When the task includes this cleanup, replace unrelated references to `--about-content-offset` with a neutral global token while preserving the exact computed layout:

```css
--section-heading-rail: clamp(82px, 7.2vw, 162px);
```

Keep compatibility aliases or section-specific variables when removing them would increase risk.

## HTML and JavaScript compatibility

Preserve:

- semantic HTML and heading hierarchy
- IDs used by accessibility relationships
- accessibility attributes and visible focus behavior
- existing class names unless the task explicitly allows additive shared classes
- `data-*` attributes and JavaScript hooks
- navigation targets
- menu, search, preloader, cursor, reveal, slider, filter, counter, form-demo, and smooth-scroll behavior
- reduced-motion behavior

Do not change JavaScript behavior unless required to maintain compatibility with an explicitly requested markup refactor.

When adding shared classes, keep existing section-specific classes until visual and behavioral equivalence is verified.

## Workflow

Work incrementally and keep the diff narrowly scoped.

Before editing:

1. read this file completely
2. inspect `git status` and the current branch
3. inspect the complete relevant files, not only snippets
4. inspect `src/styles/main.css` and the CSS import order
5. inspect the related HTML structure
6. separate repeated declarations from section-specific rules
7. summarize the intended changes briefly
8. continue implementation in the same session unless the user requested plan-only work

During implementation:

- modify only files required by the task
- do not make unrelated or opportunistic cleanup changes
- preserve current visual values
- preserve CSS import order unless a change is necessary and explained
- prefer additive, reversible migration steps
- retain compatibility aliases or local classes when useful
- do not perform aggressive cleanup before shared foundations are verified
- do not redesign components that are outside the stated scope

## Validation

Available commands:

```bash
pnpm dev
pnpm dev:host
pnpm build
pnpm preview
pnpm format
pnpm format:check
pnpm lint
pnpm lint:js
pnpm lint:css
pnpm check
```

Before finishing a coding task, run at minimum:

```bash
pnpm check
git diff --check
git diff --stat
```

`pnpm check` validates formatting, JavaScript linting, CSS linting, and the production build.

Do not run `pnpm format` automatically before reviewing the diff. It is a write command that may touch files outside the intended scope. Run it only when formatting validation fails or formatting is explicitly requested, then review all resulting changes.

For visually sensitive changes, run `pnpm dev` and compare representative viewports when browser access is available:

- 1440 × 900
- 1024 × 768
- 390 × 844

Pay particular attention to:

- Hero → About
- About → Values
- Services and its marquee
- Portfolio
- Team
- Team → brand/stats transition
- Contact → Footer
- continuity of the global diagonal lines

## Final report

Report:

- changed files and the purpose of each
- tokens, primitives, or components introduced
- duplicated declarations removed
- section-specific rules intentionally retained
- validation commands and results
- visual checks completed
- remaining intentional duplication or limitations
- confirmation that immutable page-background selectors were not changed when outside scope

Show `git diff --stat`.

Provide focused diff excerpts only when they materially help review; do not use partial excerpts as a substitute for the complete repository diff.

## Git safety

Unless explicitly instructed, do not:

- stage changes
- commit or push
- merge or rebase
- create or delete branches
- create tags or pull requests
- change remotes

Keep all changes unstaged for review.
