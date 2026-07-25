# Figma to HTML Responsive Landing Page

A responsive Figma-to-HTML/CSS/JavaScript portfolio demo for a fictional creative agency.

The project demonstrates a professional front-end workflow for turning a visual design into semantic, accessible, responsive, lightweight, and maintainable code without Bootstrap, jQuery, page builders, or a front-end framework.

## Live Demo

[Open the live demo](https://andress84.github.io/figma-to-html-responsive-landing/)

## Project Overview

This project was created as a portfolio example for:

- Figma to HTML development
- Responsive landing page development
- Creative agency and business website front-end development
- Interactive static website implementation
- Semantic HTML, modular CSS, and Vanilla JavaScript work
- CMS-ready front-end delivery
- Future WordPress, Laravel, PHP template, or custom CMS integration

The implementation focuses on preserving the art-directed visual design while keeping the codebase structured, reusable, and easy to extend.

## Demo Notice

This is a fictional portfolio project created for front-end development demonstration purposes.

- CRE/ATE is a fictional creative agency created specifically for this demo.
- Company information, team members, projects, statistics, addresses, and other business details are fictional.
- The project does not provide external contact methods.
- Any contact information that may have appeared in earlier development versions was placeholder content only.
- The contact form is a visual interface demonstration.
- The contact form does not submit, transmit, process, or store personal data.
- No message is sent when the demo button is activated.
- For projects originating through Upwork, all pre-contract communication should remain on Upwork.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- pnpm
- Lenis smooth scrolling
- Biome
- Stylelint
- GitHub Actions

## Main Features

### Semantic and Accessible Front-End

- Semantic HTML5 structure
- Accessible landmarks and navigation
- Logical heading hierarchy
- Accessible labels and controls
- Keyboard-friendly interactions
- Focus-visible states
- Escape-key support for overlays
- Reduced-motion support
- Progressive enhancement approach

### Responsive Design

- Desktop, laptop, tablet, and mobile layouts
- Fluid typography and spacing with `clamp()`
- Flexible CSS Grid and Flexbox composition
- Responsive images
- Adaptive navigation
- Full-screen mobile menu
- Full-screen mobile search interface
- Responsive portfolio grid
- Responsive team slider
- Responsive contact and footer layouts
- Content-driven media queries

### Interactive Components

- Preloader animation
- Full-screen navigation menu
- Animated menu opening and closing
- Full-screen search overlay
- Smooth anchor navigation
- Lenis smooth scrolling
- Back-to-top control
- Scroll-triggered section reveals
- Animated section headings
- Contact statistics counters
- Portfolio filters
- Portfolio view-all and collapse functionality
- Portfolio card depth effect
- Team slider with navigation controls
- Team slider autoplay
- Mouse drag interaction
- Custom slider cursor
- Services horizontal slider
- Animated marquee components
- Demo contact interface and status feedback

### Visual and Motion Effects

- Scroll-based parallax
- Mouse-based hero parallax
- Image hover depth effects
- Animated red glow effects
- Uninterrupted global diagonal background lines
- Sequential content animations
- Button fill animations
- Hover and focus transitions
- Reduced-motion fallbacks

## CSS Architecture

The CSS is organized as a layered, component-based system. Shared foundations provide reusable behavior, while section-specific files retain the unique art direction, responsive composition, and visual details of each section.

### Style Layers

```text
src/styles/
├── main.css
├── fonts.css
├── tokens.css
├── preloader.css
├── base.css
├── layout.css
├── components.css
├── sections.css
├── utilities.css
├── custom-cursor.css
└── sections/
    ├── offer-hero.css
    ├── about-company.css
    ├── agency-values.css
    ├── agency-services.css
    ├── agency-portfolio.css
    ├── agency-team.css
    ├── agency-contact.css
    ├── shared-section-layout.css
    ├── site-footer.css
    └── scroll-effects.css
```

### Design Tokens

`tokens.css` contains the core visual values and semantic aliases used throughout the project:

- colors and semantic color roles
- typography families
- container dimensions and gutters
- shared heading rail values
- transition and motion values

CSS custom properties are used to preserve exact visual values while giving shared concepts neutral, reusable names.

### Layout Foundations

`layout.css` contains shared structural primitives, including:

- `.container`
- `.section-container`
- `.section`
- `.content-rail`
- `.content-rail--sized`

Section spacing is custom-property driven. Each section keeps its exact desktop and responsive spacing values through:

```css
--section-padding-start
--section-padding-end
```

This centralizes the spacing mechanism without forcing unique art-directed sections into approximate small, medium, or large presets.

### Shared Section Foundations

`sections/shared-section-layout.css` contains the common section-heading foundation:

- `.section-heading`
- `.section-kicker`

These shared classes own only declarations that are genuinely common. Grid templates, title widths, controls, responsive composition, and section-specific offsets remain local.

### Shared UI Components

`components.css` contains reusable UI foundations, including:

- `.button`
- `.button__content`
- `.form-control`
- `.marquee`
- `.marquee__track`
- header and navigation components
- back-to-top control

The shared classes are added compositionally alongside the original section-specific classes. This preserves existing hooks and unique visual variants while removing duplicated foundation code.

Examples:

```html
<a class="offer-hero__cta button" href="#contacts">
  <span class="button__content">Start a project</span>
</a>
```

```html
<input class="agency-contact__input form-control" type="text" />
```

### Marquee Variants

The Services and Contact marquees share one animation foundation but retain different looping strategies:

- Services uses one track with duplicated content, a `28s` duration, and a `-50%` translation.
- Contact uses two sibling tracks, a `34s` duration, and a `-100%` translation.

Custom properties preserve the exact local behavior:

```css
--marquee-duration
--marquee-translate-x
```

### Section-Specific Styles

Each section stylesheet keeps the declarations that are unique to its design:

- art-directed grids
- local content offsets
- responsive breakpoint behavior
- image composition
- section-specific typography
- slider controls
- decorative effects
- unique hover and motion states

The architecture intentionally avoids excessive abstraction and does not introduce a generic utility framework where local styles are clearer.

### CSS Techniques

- CSS custom properties
- CSS Grid
- Flexbox
- Logical properties
- Fluid responsive values
- Modern media query range syntax
- Pseudo-elements
- CSS masks
- Keyframe animations
- GPU-friendly transforms
- Reduced-motion media queries

## JavaScript Architecture

JavaScript functionality is separated into independent modules and initialized without a front-end framework.

Modules include:

- Preloader
- Navigation menu
- Search interface
- Smooth scrolling
- Back-to-top control
- Scroll effects
- Section reveal animations
- Section title animations
- Services slider
- Portfolio filtering
- Portfolio depth effect
- Team slider
- Custom cursor
- Contact counters
- Demo contact form
- Dynamic current year

## Performance Approach

The project is designed to remain lightweight and responsive.

- No Bootstrap
- No jQuery
- No page builders
- No unnecessary JavaScript frameworks
- Modular JavaScript initialization
- Lazy-loaded images where appropriate
- Responsive image handling
- GPU-friendly transforms
- Reduced-motion support
- Production bundling with Vite
- Automated formatting, linting, and build checks

## Getting Started

### Requirements

- Node.js `>= 20`
- pnpm `>= 10`

### Install Dependencies

```bash
pnpm install
```

### Start the Development Server

```bash
pnpm dev
```

### Start with Network Access

```bash
pnpm dev:host
```

### Build for Production

```bash
pnpm build
```

### Build for GitHub Pages

```bash
pnpm build:pages
```

### Preview the Production Build

```bash
pnpm preview
```

## Quality Workflow

### Format Files

```bash
pnpm format
```

### Check Formatting

```bash
pnpm format:check
```

### Run All Linters

```bash
pnpm lint
```

### Run JavaScript Linting

```bash
pnpm lint:js
```

### Run CSS Linting

```bash
pnpm lint:css
```

### Run the Full Project Check

```bash
pnpm check
```

`pnpm check` runs:

1. Formatting validation
2. JavaScript linting
3. CSS linting
4. Production build

## Development Workflow

1. Analyze the Figma layout, sections, assets, typography, and responsive behavior.
2. Prepare optimized images, icons, and visual assets.
3. Build the semantic HTML structure.
4. Define design tokens and shared layout foundations.
5. Implement section-specific desktop, tablet, and mobile layouts.
6. Add shared UI primitives only where behavior is genuinely reusable.
7. Add lightweight JavaScript interactions.
8. Add smooth scrolling and motion effects.
9. Verify keyboard navigation and reduced-motion behavior.
10. Test desktop, laptop, tablet, and mobile viewports.
11. Run formatting, linting, and production build checks.
12. Prepare the project for deployment or future CMS integration.

## Responsive Testing

The layout is designed and tested across:

- Large desktop and 4K displays
- Standard desktop displays
- Laptop displays
- Tablets
- Large mobile devices
- Small mobile devices

Responsive behavior is implemented through content-driven media queries rather than device-specific targeting.

## Accessibility

The project includes practical accessibility considerations:

- Semantic HTML elements
- Accessible navigation controls
- ARIA labels where required
- Keyboard-accessible controls
- Focus management
- Screen-reader labels
- Escape-key support for overlays
- Reduced-motion support
- Non-functional demo-form disclosure

## Production Build

The production build is generated by Vite:

```bash
pnpm build
```

The generated files are written to:

```text
dist/
```

## Future Integration

The front-end can be adapted for:

- WordPress themes
- WordPress Full Site Editing
- Laravel Blade templates
- PHP templates
- Custom CMS platforms
- Headless CMS platforms
- API-connected applications

## Author

Created by Andrii Laimand.

## License

This project is provided for portfolio viewing and professional evaluation purposes only.

The source code, layout implementation, fictional agency identity, demo content, and visual presentation are not licensed for reuse, redistribution, resale, publication, or commercial use.

See [LICENSE.md](LICENSE.md) for the complete terms.
