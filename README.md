# Figma to HTML Responsive Landing Page

Responsive Figma to HTML/CSS/JavaScript landing page demo for a fictional creative agency.

## Live Demo

[Open the live demo](https://andress84.github.io/figma-to-html-responsive-landing/)

This project demonstrates a professional front-end workflow for converting a Figma design into semantic, responsive, accessible, lightweight, and production-ready HTML, CSS, and JavaScript.

## Project Purpose

The goal of this project is to demonstrate professional front-end implementation skills for Figma to HTML/CSS/JavaScript work.

The project can be used as a portfolio example for:

- Figma to HTML development
- Responsive landing page development
- Creative agency website front-end
- Business website front-end
- Portfolio website front-end
- Interactive static website development
- CMS-ready front-end delivery
- Future WordPress, Laravel, PHP template, or custom CMS integration

## Demo Notice

This is a fictional portfolio project created for front-end development demonstration purposes.

- ENVY/US is a fictional creative agency created specifically for this demo.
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

### Semantic Front-End

- Semantic HTML5 structure
- Accessible landmarks and navigation
- Proper heading hierarchy
- Accessible labels and controls
- Keyboard-friendly interactions
- Reduced motion support
- Progressive enhancement approach

### Responsive Design

- Responsive desktop, laptop, tablet, and mobile layouts
- Fluid typography with `clamp()`
- Flexible CSS Grid and Flexbox layouts
- Responsive images
- Adaptive navigation
- Mobile full-screen menu
- Mobile full-screen search interface
- Responsive portfolio grid
- Responsive team slider
- Responsive contact and footer layouts

### Interactive Components

- Preloader animation
- Full-screen navigation menu
- Animated mobile menu opening and closing
- Full-screen mobile search overlay
- Smooth anchor navigation
- Lenis smooth scrolling
- Back-to-top button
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
- Animated marquee elements

### Visual Effects

- Smooth scrolling experience
- Scroll-based parallax
- Mouse-based hero parallax
- Image hover depth effects
- Animated red glow effects
- Diagonal background lines
- Section reveal animations
- Sequential content animations
- Hover transitions
- Reduced-motion fallbacks

### Demo Contact Interface

- Responsive contact form layout
- Read-only demonstration fields
- Non-functional form submission
- Demo status feedback
- No personal data collection
- No external contact redirection

## CSS Architecture

The styles are organized into modular files for easier maintenance and future extension.

The project includes:

- Design tokens
- Base styles
- Layout styles
- Reusable components
- Section-specific styles
- Responsive breakpoints
- Custom cursor styles
- Preloader styles
- Animation and motion styles

CSS features used in the project include:

- CSS custom properties
- CSS Grid
- Flexbox
- Logical properties
- Fluid responsive values
- Modern media query range syntax
- Pseudo-elements
- CSS masks
- Keyframe animations
- Reduced motion media queries

## JavaScript Architecture

JavaScript functionality is separated into independent modules.

Modules include:

- Preloader
- Navigation menu
- Search interface
- Smooth scrolling
- Back-to-top button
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

The project uses Vanilla JavaScript without a front-end framework.

## Performance Approach

The project is designed to remain lightweight and responsive.

Performance considerations include:

- No Bootstrap
- No jQuery
- No page builders
- No unnecessary JavaScript frameworks
- Modular JavaScript initialization
- Lazy-loaded images where appropriate
- Responsive image handling
- GPU-friendly transforms
- Reduced motion support
- Production bundling with Vite
- Automated linting and build checks

## No Heavy Dependencies

No Bootstrap.  
No jQuery.  
No page builders.  
No unnecessary heavy frameworks.

The project focuses on clean HTML, modern CSS, and lightweight JavaScript.

## Getting Started

### Requirements

- Node.js
- pnpm

### Install Dependencies

```bash
pnpm install
```

### Start Development Server

```bash
pnpm dev
```

### Start Development Server with Network Access

```bash
pnpm dev:host
```

### Build for Production

```bash
pnpm build
```

### Preview Production Build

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

### Run Linters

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

### Run Full Project Check

```bash
pnpm check
```

The `pnpm check` command runs:

1. Formatting validation
2. JavaScript linting
3. CSS linting
4. Production build

## Development Workflow

1. Analyze the Figma layout, sections, assets, typography, and responsive behavior.
2. Prepare optimized images, icons, and other visual assets.
3. Build the semantic HTML structure.
4. Create reusable CSS tokens and layout rules.
5. Implement responsive desktop, tablet, and mobile layouts.
6. Add lightweight JavaScript interactions.
7. Add smooth scrolling and scroll-based effects.
8. Test keyboard navigation and reduced-motion behavior.
9. Test desktop, laptop, tablet, and mobile resolutions.
10. Run formatting, linting, and production build checks.
11. Prepare the project for deployment or future CMS integration.

## Responsive Testing

The layout is designed and tested for a wide range of viewport sizes, including:

- Large desktop and 4K displays
- Standard desktop displays
- Laptop displays
- Tablets
- Large mobile devices
- Small mobile devices

Important responsive breakpoints are handled through content-driven media queries rather than device-specific targeting.

## Accessibility

The project includes basic accessibility considerations:

- Semantic HTML elements
- Accessible navigation controls
- ARIA labels where required
- Keyboard-accessible buttons
- Escape-key support for overlays
- Focus management
- Screen-reader labels
- Reduced motion support
- Non-functional demo form disclosure

## Production Build

The production build is generated by Vite:

```bash
pnpm build
```

The output is created in the:

```text
dist/
```

directory.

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

This project is provided as a portfolio demonstration project.

The fictional agency identity, demo content, layout implementation, and visual presentation are intended for educational and portfolio demonstration purposes.
