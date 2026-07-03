# AGENTS.md

## Project Overview

This repository is a responsive Figma to HTML/CSS/JavaScript landing page demo.

The project demonstrates a modern, lightweight, CMS-ready front-end workflow for converting Figma designs into semantic HTML, modular CSS, and vanilla JavaScript.

The final output should remain suitable for future integration into WordPress, WordPress FSE/block themes, Laravel Blade, PHP templates, Shopify sections, Webflow custom code, or custom CMS projects.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- pnpm
- Biome
- Stylelint
- GitHub Actions

Do not add React, Vue, Angular, Next.js, Astro, Bootstrap, Tailwind, jQuery, Sass, page builders, or heavy dependencies unless explicitly requested.

## Project Structure

Use the existing structure:

- `index.html` — semantic page markup and content
- `src/styles/tokens.css` — design tokens: colors, fonts, spacing, radii, shadows
- `src/styles/base.css` — reset, base elements, typography defaults
- `src/styles/layout.css` — containers, grids, shared layout utilities
- `src/styles/components.css` — reusable UI components
- `src/styles/sections.css` — page-specific sections
- `src/styles/utilities.css` — small utility classes
- `src/styles/main.css` — CSS entry point
- `src/scripts/main.js` — lightweight interactions only
- `public/` — static assets that should be served as-is
- `docs/` — screenshots, Lighthouse reports, and handoff documentation

Do not commit `dist/` or `node_modules/`.

## Development Commands

Install dependencies:

pnpm install

Start local development server:

pnpm dev

Build for production:

pnpm build

Format files:

pnpm format

Run linters:

pnpm lint

Run full quality check:

pnpm check

Before finishing any task, run:

pnpm format
pnpm check

## Coding Standards

Use semantic HTML5:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `footer`
- proper heading hierarchy
- buttons for actions
- links for navigation

Keep content in HTML, not in JavaScript.

Use vanilla JavaScript only for interactions such as:

- mobile navigation
- scroll reveal
- smooth scrolling
- small UI states
- accessibility helpers

Avoid unnecessary JavaScript for layout or styling.

## CSS Standards

Use modern CSS with cross-browser awareness:

- CSS custom properties
- `clamp()`
- Flexbox
- CSS Grid
- mobile-first media queries
- logical properties where appropriate
- reduced motion support

Use newer CSS features only when they are safe and useful. Avoid experimental or fragile CSS for critical layout.

Keep CSS modular and readable. Prefer clear class names over overly abstract utility-only markup.

## CMS-Ready Requirements

The HTML structure should be easy to split into CMS templates, partials, blocks, or sections.

Write markup that can later be integrated into:

- WordPress template parts
- WordPress FSE/block themes
- ACF blocks
- Laravel Blade partials
- PHP templates
- Shopify sections
- custom CMS components

Use section-based structure:

- site header
- hero
- about
- services
- portfolio/case studies
- stats
- CTA
- contact
- footer

Avoid hard-coding layout behavior inside JavaScript. Avoid component structures that only make sense in a specific framework.

## Accessibility Requirements

Include basic accessibility best practices:

- meaningful alt text for images
- accessible buttons and links
- visible focus states
- keyboard-friendly navigation
- correct heading order
- `aria-expanded` for mobile menu toggles
- respect `prefers-reduced-motion`

Do not remove accessibility attributes unless there is a clear reason.

## Performance Requirements

Keep the project lightweight:

- no heavy frameworks
- optimized assets
- no unnecessary scripts
- minimal DOM complexity
- production build must pass
- avoid layout shifts where possible

The final front-end should be suitable for Core Web Vitals optimization.

## Git and Review Requirements

For every coding task:

1. Modify only the files needed for the task.
2. Run `pnpm format`.
3. Run `pnpm check`.
4. Provide a summary of changes.
5. Provide changed files list.
6. Provide git diff excerpts per changed file.
7. Mention assumptions or missing assets.
8. Do not commit or push unless explicitly asked.

## Implementation Approach

Work in small steps.

Do not implement the whole landing page in one task unless explicitly requested.

Preferred order:

1. Analyze design and define sections.
2. Prepare global tokens and base layout.
3. Implement header and hero.
4. Implement 2–3 content sections at a time.
5. Add responsive polish.
6. Add accessibility and performance polish.
7. Add documentation, screenshots, and handoff notes.

When working from a design screenshot, make reasonable assumptions if exact values are missing and list those assumptions in the response.
