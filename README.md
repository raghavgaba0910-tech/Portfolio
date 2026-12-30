# Raghav Gaba — Personal Portfolio

A single-page developer portfolio built with vanilla **HTML5**, **CSS3**, and **JavaScript**. It features a dark glassmorphic UI, an interactive HTML5 Canvas neural-network particle background, scroll-triggered reveal animations, and zero build dependencies.

## Features

- **Interactive Neural-Network Canvas**: Fixed full-viewport `<canvas>` background (`#neural-canvas`) with up to 90 drifting nodes (scaled to viewport area), proximity-based connecting lines, edge bouncing, and cursor repulsion.
- **Floating Glassmorphic Navigation**: Fixed top navbar with frosted-glass blur, scroll elevation state, responsive mobile drawer (`<= 800px`), and automatic active-link highlighting via `IntersectionObserver`.
- **Hero Section**: Gradient-animated display heading, rotating typewriter role text, **Download Resume** CTA, **Get In Touch** anchor button, and animated scroll cue.
- **Responsive Single-Page Sections**:
  - **About Me** — bio, Education & Core Interests cards, and a vertical learning/career timeline.
  - **Skills** — categorized grid covering AI/ML, Programming Languages, Frameworks & Libraries, and Tools & Platforms.
  - **Projects** — responsive card grid linking to 6 GitHub repositories.
  - **Experience & Internships** — status card noting active availability for opportunities.
  - **Certifications & Achievements** — image-backed card grid ready for certificate uploads.
  - **Contact** — direct links to GitHub, LinkedIn, LeetCode, and HackerRank.
- **Accessibility & Performance**: Respects `prefers-reduced-motion`, includes `:focus-visible` outlines, lazy-loads certificate images, and ships with no npm packages or bundler overhead.
- **Footer Utilities**: Auto-updating copyright year and smooth-scroll back-to-top button.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | CSS3 (Custom Properties, Flexbox, Grid, Backdrop Filter, Keyframes) |
| Scripting | Vanilla JavaScript (ES6+, Canvas 2D API, Intersection Observer API) |
| Typography | Google Fonts — `Space Grotesk`, `Inter`, `JetBrains Mono` |

## Project Structure

```text
Portfolio/
├── index.html   # Page markup, content sections, metadata, and Google Fonts imports
├── styles.css   # Design tokens, glassmorphic theme, layout grids, animations, media queries
├── script.js    # Canvas particles, typewriter, navbar scroll spy, scroll reveals, footer helpers
└── README.md    # Project documentation
```

### Expected Assets (Not Yet Added)

The markup references two local files that should be added before publishing:

- `resume.pdf` — linked by the **Download Resume** button in the hero section.
- `assets/certs/sample-certificate.jpg` — placeholder image referenced by the Certifications section.

## Architecture Overview

### `styles.css` — Design Tokens & Theme

- **Color Palette**: Navy background (`--dark-bg: #0F172A`), cyan accent (`--cyan: #00D9FF`), purple accent (`--purple: #6C63FF`), translucent card surface (`--glass-bg: rgba(15, 23, 42, 0.65)`), and muted borders (`--glass-border: rgba(255, 255, 255, 0.08)`).
- **Layout**: Centered `.section` containers (`max-width: 1180px`) with fluid vertical padding (`clamp(60px, 10vw, 120px)`) and a subtle 48×48px fixed grid overlay via `body::before`.
- **Breakpoints**: Mobile navbar collapses at `max-width: 800px`; the About grid stacks to a single column at `max-width: 860px`; Skills, Projects, Certifications, and Contact grids adapt automatically with `repeat(auto-fit, minmax(...))`.

### `script.js` — Client-Side Modules

The script is organized into six self-contained IIFEs:

1. `initCanvas` — manages canvas sizing, particle spawning, animation loop (`requestAnimationFrame`), and mouse repulsion.
2. `typewriter` — cycles through the `roles` array with separate typing, pause, and deleting intervals.
3. `nav` — toggles `.scrolled` on scroll, controls the mobile hamburger menu, and updates `.active` nav links using `IntersectionObserver`.
4. `revealOnScroll` — adds `.in-view` to `.reveal` elements once they cross the `0.15` intersection threshold, then unobserves them.
5. `skillChips` — defines staggered entrance animations, 3D hover tilt/glow, and click pulse handlers targeting `.skill-chip` elements *(see [Known Notes](#known-notes))*.
6. `footerExtras` — populates `#year` with the current year and wires smooth scrolling for `#back-to-top`.

## Projects Showcased

| Project | Tags | Repository |
| --- | --- | --- |
| Music Recommendation System | Python, Machine Learning, Recommendation Engine | [View on GitHub](https://github.com/raghavgaba0910-tech/Music-Recommendation-System) |
| Shop Pop — Ultimate Ecommerce Platform | Full Stack, E-Commerce, Web App | [View on GitHub](https://github.com/raghavgaba0910-tech/SHOP-POP) |
| Digital Banking Web Application | Web App, Database, Authentication | [View on GitHub](https://github.com/raghavgaba0910-tech/Digital-Banking-Web-Application) |
| Image Editor | Image Processing, Web App | [View on GitHub](https://github.com/raghavgaba0910-tech/Image-editor) |
| Go-Calculus (C++ Calculator) | C++, Math, CLI / App | [View on GitHub](https://github.com/raghavgaba0910-tech/Go-Calculus) |
| Feedback Form | Frontend, Forms | [View on GitHub](https://github.com/raghavgaba0910-tech/Feedback-form) |

## Getting Started

No installation or build step is required.

1. **Clone the repository**

   ```bash
   git clone https://github.com/raghavgaba0910-tech/Portfolio.git
   cd Portfolio
   ```

2. **Open locally**

   Open `index.html` directly in any modern browser, or serve it with a local static server (recommended):

   ```bash
   # Using Python
   python -m http.server 8000

   # Or using VS Code
   # Right-click index.html -> "Open with Live Server"
   ```

   Then visit `http://localhost:8000`.

## Customization

- **Hero Roles**: Edit the `roles` array in `script.js` inside the `typewriter` module.
- **Resume**: Place your PDF at `resume.pdf` next to `index.html`, or update the `href` on the `.btn-primary` link in `#hero`.
- **Education / Timeline**: Update the placeholder text in `#about` (`"Update with your college & year"`).
- **Skills**: Duplicate or modify a `.skill-card` block inside any `.skill-category` in `index.html`.
- **Projects**: Copy and edit an `<article class="project-card reveal">` block inside `.projects-grid` in `index.html`.
- **Certifications**: Add images to `assets/certs/` and update the `.cert-card` entries inside `.certs-grid`.
- **Theme Colors & Fonts**: Adjust the CSS custom properties in `:root` at the top of `styles.css`.
- **Contact Links**: Update the social profile URLs inside `.contact-grid` in `index.html`.

## Deployment

Because this is a static site, it can be deployed directly to:

- **GitHub Pages**: Push to `main`, go to **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
- **Netlify / Vercel**: Import the GitHub repository with no build command and `.` as the publish/output directory.

## Known Notes

A few minor items worth addressing in future updates:

- **Skills JS/CSS mismatch**: `script.js` queries `.skill-chip` for staggered reveal, tilt/glow, and click-pulse effects, while `index.html` uses `.skill-card` (and `styles.css` defines legacy `.skill-bar` / `.skill-fill` rules that aren't rendered). Aligning the class names and styles will enable the interactive skill animations.
- **Placeholder content**: `resume.pdf`, `assets/certs/sample-certificate.jpg`, and the Education subtitle still use placeholder values.
- **Canvas repulsion edge case**: In `initCanvas`, dividing by `dist` when `dist === 0` (cursor directly on a particle center) can produce `NaN` coordinates for that node.

## Author

**Raghav Gaba**

- [GitHub](https://github.com/raghavgaba0910-tech)
- [LinkedIn](https://www.linkedin.com/in/raghav-gaba-49996731a/)
- [LeetCode](https://leetcode.com/u/raghav0510/)
- [HackerRank](https://www.hackerrank.com/profile/raghavgaba0910)

