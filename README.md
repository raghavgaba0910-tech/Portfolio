# Raghav Gaba — Personal Portfolio

Single-page developer portfolio built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Keeps the floating glassmorphic navigation, centered hero, and vertical timeline structure, styled in a **Warm Obsidian & Amber/Copper** palette with an animated intro popup and pointer-reactive effects — zero build dependencies.

## Features

- **Animated Intro Splash**: Opening curtain featuring Raghav's cropped portrait inside a rotating amber/copper ring and staggered letter-by-letter **Raghav Gaba** reveal (auto-dismisses after ~2.3s or on click/key press; skipped under `prefers-reduced-motion`).
- **Warm Obsidian & Amber/Copper Theme**: Deep charcoal (`#0D0D0C`), warm smoked glass cards, amber gold (`#F59E0B`), and burnt copper (`#E86A33`) accents with `Space Grotesk`, `Inter`, and `JetBrains Mono`.
- **Pointer-Reactive Animations**:
  - **Interactive particle canvas** (`#neural-canvas`) with golden tether threads to the cursor, fading ember cursor trail, safe repulsion physics, and click shockwave ripples.
  - **Custom precision cursor** with ambient glow, lagged outer ring, and dynamic contextual labels (`VIEW`, `CODE`, `LIVE`, `OPEN`, `MAIL`, `COPY`, `FILTER`, `TOP`).
  - **Spotlight hover + edge border glint + 3D tilt** on project, timeline, info, experience, hackathon, and contact cards.
  - **Magnetic buttons** on primary CTAs, `RG.` logo, and back-to-top button.
  - **Scroll progress bar** and **scroll-linked gradient spine** inside the vertical About timeline.
- **Filterable Full GitHub Catalog (14 Projects)**: No `All` clutter — defaults to **AI & ML** with adaptive 2×2 / 3-column grids, native `<dialog>` **Details** modals, GitHub links on every repo-backed project, and live links where deployed.
  - **AI & ML (4, default)**: Retinal Health Tech, RaTan — Music Recommender, BodyFat Health Recommender, Thiranex Intern Tasks
  - **Full-Stack (6)**: UniConnect, Destiny, RaTan, BodyFat Health Recommender, CivicPulse *(Fork)*, Digital Banking Web App
  - **Vision & AR (3)**: Retinal Health Tech, Fire & Water AR, Image Editor
  - **Web & DSA (4)**: LeetCode Solutions (51 C++), SHOP-POP, Feedback Form, CALCU-X
- **Inline Contact Row**: Five balanced, active link cards — Email (`mailto:`), GitHub, LinkedIn, LeetCode, and HackerRank.

## Project Structure

```text
Portfolio/
├── assets/
│   ├── raghav.jpg   # Cropped profile portrait used in intro splash & hero
│   └── resume.pdf   # Downloadable PDF resume linked from the hero section
├── index.html       # Semantic single-page markup, intro splash, timeline, all projects & dialog
├── styles.css       # Warm Obsidian & Amber/Copper theme, animations, spotlight/glint/tilt FX
├── script.js        # Splash logic, canvas + ember trail, cursor labels, filters, modal & copy
└── README.md        # Project documentation
```

## Getting Started

No installation or build step is required.

```bash
git clone https://github.com/raghavgaba0910-tech/Portfolio.git
cd Portfolio
python -m http.server 8000
```

Open `http://localhost:8000`.

## Quick Customization

- **Update resume PDF**: Replace `assets/resume.pdf` with your latest version (the **Download Resume** button in the hero downloads it as `Raghav_Gaba_Resume.pdf`).
- **Replace portrait**: Overwrite `assets/raghav.jpg` with another square-friendly headshot.
- **Theme colors**: Edit `--bg`, `--accent`, `--accent-2`, and `--accent-soft` under `:root` in `styles.css`.
- **Hero roles**: Edit the `roles` array in `typewriter()` inside `script.js`.

## Author

**Raghav Gaba**

- Email: [raghavgaba0910@gmail.com](mailto:raghavgaba0910@gmail.com)
- [GitHub](https://github.com/raghavgaba0910-tech) · [LinkedIn](https://www.linkedin.com/in/raghav-gaba-49996731a/) · [LeetCode](https://leetcode.com/u/raghav0510/) · [HackerRank](https://www.hackerrank.com/profile/raghavgaba0910)
