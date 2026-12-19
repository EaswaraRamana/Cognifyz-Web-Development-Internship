# Level 3 — Advanced Development

Level 3 brings together three completed projects that extend the responsive
foundations into richer browser interactions and information design. Each
component remains a standalone static site.

## Project components

| Task | Project | Focus | Entry page |
| --- | --- | --- | --- |
| Task 1 | [TerraTrail — Through the Lens](./Task-1/Image-Gallery/index.html) | Filterable destination gallery and accessible lightbox | [Project README](./Task-1/Image-Gallery/README.md) |
| Task 1 | [TerraTrail — Beyond the Horizon](./Task-1/Automatic-Slideshow/index.html) | Timed, controllable image slideshow | [Project README](./Task-1/Automatic-Slideshow/README.md) |
| Task 2 | [Cognifyz — Internship Landing Page](./Task-2/index.html) | Responsive information page, FAQ, and demonstration form | [Project README](./Task-2/README.md) |

Task 1 has two independent projects in sibling folders. The slideshow and
gallery retain their own local copies of shared photographs so both continue
to work as standalone sites.

## Technologies and skills

- Semantic HTML5, CSS3, and vanilla JavaScript
- Responsive CSS Grid, Flexbox, and media queries
- Accessible dialogs, keyboard navigation, and reduced-motion behavior
- Dynamic filtering, slideshow timing, and client-side form validation
- Local image and SVG assets with project-level attribution documentation

## Run locally

From the repository root, start a static server:

```powershell
python -m http.server 5500
```

Visit `http://localhost:5500/` for the showcase and follow a Level 3 project
link. You may also open a project folder directly in Visual Studio Code and
use Live Server on its `index.html`. The image assets are local; Google Fonts
in the TerraTrail projects require an internet connection, with system-font
fallbacks provided.

## Images and testing

Image authors, original source pages, and license terms are recorded in the
gallery and slideshow project guides. The Cognifyz landing page uses its
assignment-created local SVG artwork. Six JPEGs are intentionally duplicated
between the Gallery and Slideshow asset folders for standalone use; they were
not removed.

The component guides record Chromium testing at their requested viewport
widths, including gallery filtering/lightbox controls, slideshow timing and
navigation, and landing-page navigation, FAQ, and form validation. The root
[README](../README.md) summarizes repository-wide checks and browser-test
limitations.

## Existing empty scaffold files

The following zero-byte files directly under `Task-1/` are not the entry points
for either Task 1 project:

- `Task-1/index.html`
- `Task-1/style.css`
- `Task-1/script.js`

They were preserved. **Recommendation:** remove these three placeholders only
after confirming no external workflow references them; the actual Task 1
projects are in `Image-Gallery/` and `Automatic-Slideshow/`.

## Related links

- [Root project showcase](../index.html)
- [Repository overview and full test summary](../README.md)