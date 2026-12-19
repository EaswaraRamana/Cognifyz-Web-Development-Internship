# TerraTrail — Every trail tells a story

TerraTrail is a responsive, editorial-style travel and nature exploration
website created for the Cognifyz Web Development Internship, Level 2. It
introduces three South Indian destinations and demonstrates accessible
responsive hamburger navigation.

## Technologies

- HTML5, CSS3, and vanilla JavaScript
- CSS Grid and Flexbox, media queries, and native HTML dialog
- Inline SVG feature icons and a custom SVG brand mark
- Manrope body and heading typography, with DM Sans and system sans-serif
  fallbacks; Google Fonts are loaded when online

No framework, package manager, or build step is required.

## Features

- Sticky desktop header with section-aware active navigation
- Accessible mobile hamburger menu with animated close state, outside-click
  dismissal, Escape dismissal, link dismissal, and desktop breakpoint reset
- Hero calls to action that navigate to the destinations and about sections
- Munnar, Coorg, and Kodaikanal destination cards with local, optimized photos
- Each Explore button opens a keyboard-accessible native dialog with destination
  context, a thoughtful travel tip, and photo attribution
- About section with three nature- and responsibility-focused principles
- Contact form with required fields, email format checks, and minimum lengths.
  Submission is intentionally frontend-only and explicitly does not send or
  store messages.
- Skip link, visible focus states, reduced-motion support, descriptive image
  alternatives, and no external social links

## Run locally

Open this folder in Visual Studio Code and use Live Server, or start a simple
static server from this directory:

```powershell
python -m http.server 5501
```

Then visit `http://localhost:5501/`.

The page can also be opened directly as `index.html`. The local photographs and
the rest of the site work offline. Google Fonts are optional; system fallbacks
are used if the fonts cannot be fetched.

## Image sources, licenses, and optimization

All images are local JPEGs in `assets/images/`. They are resized and recompressed
copies of the source project photos, preserving their source/author/license
metadata below. The source photos remain untouched in the parent project.

| Local image | Used for | Author and source | License |
| --- | --- | --- | --- |
| `hero-western-ghats.jpg` | Hero, Coorg photo | Renjith Ponnappan, [Pexels photo](https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/) | [Pexels License](https://www.pexels.com/license/) |
| `coorg.jpg` | Coorg card and dialog | Renjith Ponnappan, [Pexels photo](https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/) | [Pexels License](https://www.pexels.com/license/) |
| `munnar.jpg` | Munnar card and dialog | Ingo Mehling, [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `kodaikanal.jpg` | Kodaikanal card and dialog | Bikash Das, [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |

Photo credits appear alongside destination cards; the dialog also links to the
corresponding source. Attribution is retained here for clarity and reuse.

## Project structure

```text
Hamburger-Navigation/
├── assets/
│   ├── icons/terratrail-mark.svg
│   └── images/
├── index.html
├── script.js
├── style.css
└── README.md
```
