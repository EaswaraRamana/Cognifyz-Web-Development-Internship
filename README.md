# Cognifyz Web Development Internship Projects

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=flat-square&logo=javascript&logoColor=F7DF1E)
![Bulma](https://img.shields.io/badge/Bulma-00D1B2?style=flat-square&logo=bulma&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

A collection of six small frontend projects created for the Cognifyz Web
Development Internship exercises across Levels 2 and 3. Each project is a
standalone static website made with HTML, CSS, and JavaScript; no shared build
system or backend is required.

The repository root [showcase](./index.html) brings the six components together
with local previews, project links, technologies, and learning outcomes. Start
a static server from the repository root to use it.

> **Educational project disclaimer:** This repository contains assignment
> demonstrations, not the official Cognifyz Technologies website or an
> authoritative internship listing. It does not establish company policies,
> internship dates, compensation, certificates, or contact details.

## Project index

| Level | Task | Project | What it demonstrates | Entry page | Project guide |
| --- | --- | --- | --- | --- | --- |
| Level 2 | Task 1 | Explore Munnar | Responsive destination card, Bulma layout, expandable details, save and share controls | [Open](./Level-2/Task-1/index.html) | [README](./Level-2/Task-1/README.md) |
| Level 2 | Task 2 | Discover South India | Bootstrap 5 responsive grid, destination search and state filter, empty state, detail modals | [Open](./Level-2/Task-2/index.html) | [README](./Level-2/Task-2/README.md) |
| Level 2 | Task 2 | TerraTrail — Hamburger Navigation | Responsive travel page, accessible menu, destination dialogs, demonstration contact form | [Open](./Level-2/Task-2/Hamburger-Navigation/index.html) | [README](./Level-2/Task-2/Hamburger-Navigation/README.md) |
| Level 3 | Task 1 | TerraTrail — Through the Lens | Nine-photo gallery, category filters, keyboard-operated lightbox | [Open](./Level-3/Task-1/Image-Gallery/index.html) | [README](./Level-3/Task-1/Image-Gallery/README.md) |
| Level 3 | Task 1 | TerraTrail — Beyond the Horizon | Six-slide automatic slideshow with manual controls and reduced-motion behavior | [Open](./Level-3/Task-1/Automatic-Slideshow/index.html) | [README](./Level-3/Task-1/Automatic-Slideshow/README.md) |
| Level 3 | Task 2 | Cognifyz Technologies — Internship Landing Page | Responsive corporate landing page, FAQ accordion, validated demonstration form | [Open](./Level-3/Task-2/index.html) | [README](./Level-3/Task-2/README.md) |

The two Level 2 Task 2 projects are separate components: the South India grid
is at the task root, and TerraTrail navigation is in its own
`Hamburger-Navigation/` folder.

## Repository structure

```text
.
├── .gitignore
├── index.html                           # central project showcase
├── README.md
├── script.js
├── style.css
├── Level-2/
│   ├── README.md                         # level overview
│   ├── Task-1/
│   │   ├── index.html
│   │   ├── style.css
│   │   ├── script.js
│   │   └── assets/
│   └── Task-2/
│       ├── index.html                    # Discover South India
│       ├── style.css
│       ├── script.js
│       ├── assets/
│       └── Hamburger-Navigation/
│           ├── index.html
│           ├── style.css
│           ├── script.js
│           └── assets/
└── Level-3/
    ├── README.md                         # level overview
    ├── Task-1/
    │   ├── index.html                    # empty placeholder retained
    │   ├── style.css                     # empty placeholder retained
    │   ├── script.js                     # empty placeholder retained
    │   ├── Image-Gallery/
    │   │   ├── index.html
    │   │   ├── style.css
    │   │   ├── script.js
    │   │   └── assets/images/
    │   └── Automatic-Slideshow/
    │       ├── index.html
    │       ├── style.css
    │       ├── script.js
    │       └── assets/images/
    └── Task-2/
        ├── index.html
        ├── style.css
        ├── script.js
        └── assets/
```

The three zero-byte files directly under `Level-3/Task-1/` are existing
scaffold placeholders, not the entry points for the two Task 1 projects.
They were left untouched. Recommendation: remove them only after confirming
no external workflow references them. Open the project-specific `index.html`
links in the index above.

## Technologies and learning outcomes

- **Core:** semantic HTML5, CSS3, and vanilla JavaScript
- **Layout:** responsive CSS Grid and Flexbox, media queries, and fluid
  typography
- **Framework exercises:** Bulma 1.0.4 in Explore Munnar and Bootstrap 5.3.3 in
  Discover South India
- **Interaction and accessibility:** search/filter controls, native dialogs,
  accordions, keyboard navigation, focus states, validation, and
  `prefers-reduced-motion` support
- **Assets:** local JPEG photographs, SVG illustrations/icons, image
  alternative text, and per-project attribution records

The projects demonstrate responsive layout, progressive interaction, simple
client-side data filtering, accessible controls, and privacy-conscious
front-end form handling. The two CDN-based framework exercises and projects
using Google Fonts need an internet connection for those external resources;
the websites and local images otherwise run as static files.

## Open the showcase and run locally

To open the central showcase with VS Code Live Server:

1. Open this repository folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Right-click the root `index.html` and choose **Open with Live Server**.
   The showcase links to each independent component using relative paths.

For a simple alternative, open PowerShell at the repository root and run:

```powershell
python -m http.server 5500
```

Then open `http://localhost:5500/`. The same server can serve all project
folders through their links from the showcase. Stop it with `Ctrl+C`.
The showcase itself uses no package install, build command, external fonts, or
remote preview images.

## Image credits and licensing

Photographer, original source, and license details are recorded beside the
relevant project:

- [Explore Munnar image source](./Level-2/Task-1/assets/IMAGE-SOURCE.txt) —
  Wikimedia Commons, CC0 1.0.
- [Discover South India image sources](./Level-2/Task-2/assets/IMAGE-SOURCES.txt)
  — Wikimedia Commons CC BY-SA 4.0 / CC BY 2.0 and the Pexels License.
- [TerraTrail hamburger navigation image credits](./Level-2/Task-2/Hamburger-Navigation/README.md)
  — Pexels License and Wikimedia Commons CC BY-SA / CC BY references.
- [Through the Lens image credits](./Level-3/Task-1/Image-Gallery/README.md)
  and [Beyond the Horizon image credits](./Level-3/Task-1/Automatic-Slideshow/README.md)
  — Pexels License and Creative Commons licenses, including CC BY-SA 4.0,
  CC BY 3.0, CC BY 2.0, and CC BY-SA 3.0.
- [Cognifyz landing page assets](./Level-3/Task-2/README.md) — original
  assignment-created SVG artwork; no third-party photographs.

The slideshow and gallery contain identical local copies of six photographs
so each project remains independently runnable. Those copies are retained.
The framework and font CDN links are documented in each project's README.

## Publication and verification

Repository review performed locally on **2026-12-19**:

- All six project entry points, their stylesheet and script references, and
  their local file paths were found. A static audit found no missing local
  HTML/CSS/JavaScript/image references, case mismatches, invalid in-page
  fragment links, duplicate HTML IDs, or broken Markdown file links.
- In integrated Chromium using the local server, all six entry pages returned
  HTTP 200. Stylesheets and scripts loaded, and there were no browser-console
  errors, uncaught page errors, or failed requests. All non-empty local image
  elements decoded successfully.
- At 320px, 768px, and 1440px, none of the six pages had horizontal overflow.
  Additional responsive widths are recorded in the applicable project guides.
- Existing project guides provide detailed interaction results for the Munnar
  card, South India grid, gallery, slideshow, and landing page. This review
  also tested the hamburger menu opening, closing after link selection, and a
  destination dialog opening and closing with Escape. Not every interaction
  scenario was re-run during this repository pass.
- All six project JavaScript files passed `node --check`.
- The root showcase was checked at 320px, 375px, 425px, 768px, 1024px, and
  1440px in integrated Chromium. At every width, the document and body
  `scrollWidth` stayed within the available client width. Chromium measured
  426px when configured to 425px.
- All six **View project** links navigated to their expected local entry
  pages and returned HTTP 200. The mobile menu was tested for opening,
  Escape/outside-click dismissal, link-selection close, and reset at the
  desktop breakpoint. Skip-link focus, in-page targets, reduced-motion
  styling, and all seven local preview/hero images were checked.
- No showcase console errors, uncaught page errors, or failed requests
  occurred during those checks.
- The privacy scan found no credentials, access tokens, private emails, or
  personal/offer-letter documents. The only email-like strings found are
  `example.com` form placeholders.
- The repository currently has no Git metadata. Git was not initialized, and
  nothing was committed, pushed, published, or deployed.

### GitHub Pages considerations

All six websites use project-relative local asset paths, and the final link
audit found no case-sensitive path mismatches. The new root `index.html` is
the project showcase and uses relative links that are suitable for a
repository subpath. Each component can also be opened from its own subfolder
after a Pages source is configured. No deployment URL is set.
Bulma, Bootstrap, and Google Fonts are external CDN dependencies in the
projects that use them.

### Known limitations and items retained for review

- Testing was performed in integrated Chromium only. Firefox, Safari,
  physical-device behavior, and assistive-technology/screen-reader testing
  were not performed in this repository review.
- Project-specific READMEs report deeper prior interaction tests. The final
  repository pass was a path, load, and responsive smoke audit rather than a
  fresh retest of every control and slideshow timing scenario.
- The external source and license references are present in project
  documentation; not every third-party source page was re-opened during this
  repository-preparation pass.
- The three files directly under `Level-3/Task-1/` are empty placeholders.
  The Level 2 and Level 3 overview READMEs are now populated. The Task 1
  placeholders were not deleted; see the recommendation above.
- Two Discover South India photographs exceed 1 MiB (`coorg-hills.jpg` about
  1.82 MiB and `yercaud-hills.jpg` about 3.55 MiB). They were not recompressed
  during this showcase preparation.
- The same six JPEGs appear byte-for-byte in both Level 3 Task 1 project asset
  folders. This duplication is intentional for standalone offline use and
  was not removed.
- The TerraTrail hamburger-navigation README describes its features and image
  credits but does not have a dedicated testing-results section; its checks
  from this pass are summarized above.

## Educational disclaimer

This repository is a student learning portfolio. TerraTrail is fictional.
The Cognifyz landing page is an assignment demonstration, not the official
Cognifyz Technologies website or an application portal. No internship dates,
salary, certificate, eligibility policy, official contact details, or
deployment address are asserted here. Demonstration forms do not submit
applications or messages.