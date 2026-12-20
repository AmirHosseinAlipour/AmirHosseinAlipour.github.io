# AmirHosseinAlipour.github.io

Personal portfolio site for **AmirHossein Alipour** — Computer Engineering student at Shahid Beheshti University, Teaching Assistant, and Unity 2D gameplay developer.

Built as a zero-dependency static site for **GitHub Pages** (`.nojekyll` included).

## Structure

- `index.html` — Semantic markup and page sections
- `styles.css` — Palette, typography, layout, and responsive rules
- `js/site-data.js` — Single source of truth for copy, projects, links, skills, experience, and contact config
- `js/art.js` — Custom SVG cover art used when a project has no `coverImage` yet
- `js/hero-platformer.js` — Interactive 2D platformer sketch in the hero viewport
- `js/app.js` — Project filtering, skill cross-linking, case-study modal, WebGL player, and anti-spam contact form
- `games/` — Drop exported Unity WebGL builds here (see `games/README.md`)
- `Resume.pdf` — Downloadable 1-page CV linked directly from the site

## Updating Content

Edit `js/site-data.js`:

1. **External links**: fill in `profile.itch`, and each project's `itchUrl`, `myketUrl`, or `videoUrl`. Buttons appear automatically only when populated.
2. **Screenshots**: place images in `assets/games/<slug>/cover.webp` (or `.png`) and set `coverImage` on the matching project.
3. **WebGL embeds**: export Unity WebGL into `games/<slug>/` with Compression disabled (or Decompression Fallback enabled) and set `webglUrl: "games/<slug>/index.html"`.
4. **Contact form backend**: paste a Formspree or Web3Forms URL into `contactEndpoint`. While empty, the form validates, runs anti-spam checks, and opens a pre-filled `mailto:` draft.
