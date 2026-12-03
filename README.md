# Harshita Verma — Portfolio

Responsive portfolio website built from the Figma design (`D6vm5gO95z2yQAdvVNuKYn`) using semantic HTML, CSS, and vanilla JavaScript.

## Folder Structure

```text
harshita-portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── svg/
│   ├── images/
│   └── fonts/
└── README.md
```

## Extracted SVG Asset Inventory (`assets/svg/`)

| File | Figma Source | Used In |
| --- | --- | --- |
| `arrow-up-right-cta.svg` | `Desktop - 8` (`40:67`) | Nav CTA, Hero CTA, Tagline CTA, Mobile CTA, Modal submit buttons |
| `arrow-up-right.svg` | `PROJECTS` (`40:111`, `43:6079`, `45:6183`) | `VIEW PROJECT` button on Project Cards |
| `brace-name.svg` | `Desktop - 8` (`40:72`) | Top curly brace over `harshitaverma` in email anatomy |
| `brace-instagram.svg` | `Desktop - 8` (`40:70`) | Bottom curly brace under `100harshitaverma` |
| `brace-email.svg` | `Desktop - 8` (`40:71`) | Bottom curly brace under `@gmail.com` |
| `icon-user.svg` | `Desktop - 8` (`40:74`) | `Name` label in email anatomy |
| `icon-instagram.svg` | `Desktop - 8` (`40:78`) | `Instagram` link label in email anatomy |
| `icon-email.svg` | `Desktop - 8` (`40:82`) | `Email` link label in email anatomy |
| `icon-linkedin.svg` | `Desktop - 8` (`40:86`) | Social links row (LinkedIn) |
| `icon-behance.svg` | `Desktop - 8` (`40:88`) | Social links row (Behance) |
| `icon-github.svg` | `Desktop - 8` (`40:95`) | Social links row (GitHub) |
| `icon-github-mask.svg` | `Desktop - 8` (`40:92`) | CSS mask layer for GitHub icon |
| `frietsync-logo.svg` | `cube frietsync` (`45:6190`) | Frietsync face of the 3D project cube |
| `quorum-part-1.svg` – `quorum-part-6.svg` | `cube quorum` (`47:6`–`47:11`) | Quorum logo mark on the 3D project cube |

## Image Assets (`assets/images/`)

- `frietsync-card-thumb.png` — Frietsync project card preview (`40:119`)
- `quorum-card-thumb.png` — Quroum project card preview (`43:6081`)
- `pigpen-card-thumb.png` — Pigpen project card preview (`45:6185`)
- `cube-pigpen-thumb.png` — Pigpen 3D cube face artwork (`51:20`)

## Interactive States & Functionality

- **Navigation:** Sticky header with active section tracking, smooth scrolling, and accessible mobile hamburger menu (`aria-expanded` Expanded/Collapsed states).
- **3D Project Cube:** Smooth pointer drag (mouse & touch), click-a-face to rotate & sync with the project card, keyboard controls (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `1`/`2`/`3`, `Enter`/`Space`), and `Prev`/`Reset`/`Next` buttons.
- **Project Card & Modal:** Project tabs (`Selected` state) + `VIEW PROJECT` modal showing full role, overview, tools, and direct transition to the Contact Modal.
- **Email Anatomy:** Hover/focus highlight states, click-to-copy with live status toast, and direct Instagram / `mailto:` links.
- **Skills Filter:** Interactive category filter buttons (`Selected` / `aria-pressed` states).
- **Contact Modal:** Direct AJAX submission via FormSubmit to `100harshitaverma@gmail.com` with validation, `Disabled`/`Loading` (`Sending...`) state, error/success feedback, and `mailto:` fallback.

## Unextractable / Non-Vector Figma Elements

- `Isometric Design Cube Trio 1` (`40:98` in `PROJECTS`): Stored in Figma as a raster `IMAGE` fill rather than vector paths, so it could not be extracted as SVG. Replaced functionally by the interactive 3D CSS Cube using the dedicated `cube frietsync` (`45:6187`), `cube quorum` (`47:2`), and `cube pigpen` (`47:15`) face designs from the same page.
- `image 7` (`51:20` in `cube pigpen`) and project card thumbnails (`40:119`, `43:6081`, `45:6185`): Raster PNG screenshots/renders in Figma, exported as PNGs in `assets/images/`.
- Figma Prototype Reactions / Component Variants: None were authored in the source Figma file (`components: []`, `withReactions: []`), so hover, active, focus, selected, disabled, expanded, and loading states were implemented consistently with the `#f2f0e9` / `#162da4` / `#5268d8` design system.
