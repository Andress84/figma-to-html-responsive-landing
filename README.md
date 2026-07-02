# LaimAnd Frontend Kit

Reusable frontend starter kit for clean HTML, CSS, and JavaScript landing pages.

This kit is designed for professional Figma to HTML/CSS/JavaScript projects, responsive landing pages, business websites, portfolio pages, and CMS-ready front-end handoff.

## Purpose

The goal of this starter kit is to provide a clean foundation for converting Figma designs into responsive, semantic, and lightweight front-end code.

It is suitable for static front-end delivery and later integration into:

- WordPress
- Laravel
- PHP templates
- custom CMS
- other back-end systems

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- pnpm
- Biome
- Stylelint

## Project Structure

```text
laimand-frontend-kit/
├── docs/
│   ├── screenshots/
│   └── lighthouse/
├── public/
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   ├── icons/
│   │   └── images/
│   ├── scripts/
│   │   └── main.js
│   └── styles/
│       ├── tokens.css
│       ├── base.css
│       ├── layout.css
│       ├── components.css
│       ├── sections.css
│       ├── utilities.css
│       └── main.css
├── .editorconfig
├── .nvmrc
├── biome.json
├── index.html
├── package.json
├── pnpm-lock.yaml
├── README.md
└── stylelint.config.mjs
```

## Features

- Semantic HTML5 structure
- Mobile-first responsive layout
- CSS variables
- Modular CSS architecture
- Reusable components
- Lightweight vanilla JavaScript
- Mobile navigation
- Scroll reveal animations
- Smooth scrolling
- Accessibility basics
- Reduced motion support
- CMS-ready front-end output

## No Heavy Dependencies

No Bootstrap.  
No page builders.  
No unnecessary heavy frameworks.

## Requirements

Recommended environment:

- Node.js LTS or newer
- pnpm
- Git

This project includes an `.nvmrc` file, so you can switch to the recommended Node version with:

```bash
nvm use
```

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start development server:

```bash
pnpm dev
```

Start development server and expose it to the local network:

```bash
pnpm dev:host
```

Build for production:

```bash
pnpm build
```

Preview production build:

```bash
pnpm preview
```

## Quality Workflow

This kit includes basic quality tools for clean and maintainable front-end projects.

Format files with Biome:

```bash
pnpm format
```

Check formatting:

```bash
pnpm format:check
```

Lint JavaScript and supported project files with Biome:

```bash
pnpm lint:js
```

Lint CSS with Stylelint:

```bash
pnpm lint:css
```

Auto-fix CSS issues where possible:

```bash
pnpm lint:css:fix
```

Run all linters:

```bash
pnpm lint
```

Run full project check:

```bash
pnpm check
```

The `pnpm check` command runs:

```text
format check → JavaScript lint → CSS lint → production build
```

## Development Workflow

This kit is intended to support a clean front-end workflow:

1. Analyze Figma layout, sections, assets, and responsive states.
2. Build semantic HTML structure.
3. Create responsive CSS architecture.
4. Add lightweight JavaScript interactions.
5. Test desktop, tablet, and mobile layouts.
6. Run formatting, linting, and production build checks.
7. Prepare clean handoff for CMS or back-end integration.

## Git Workflow

Before starting work:

```bash
git status
git pull --ff-only
```

Before finishing work:

```bash
pnpm check
git status
git add .
git commit -m "type(scope): describe change"
git push
git status
```

The final `git status` should show:

```text
nothing to commit, working tree clean
```

## Author

Created by Andrii Laimand.
