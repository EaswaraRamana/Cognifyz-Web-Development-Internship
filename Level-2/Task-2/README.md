# Discover South India

A responsive travel destination grid featuring six hill stations across Kerala,
Karnataka, and Tamil Nadu.

## Technologies

- HTML5, CSS3, and vanilla JavaScript
- Bootstrap 5.3.3 CSS and JavaScript bundle, loaded from jsDelivr CDN
- Inter typeface, loaded from Google Fonts

No npm packages or build step are required. An internet connection is needed
for the Bootstrap and Google Fonts CDNs.

## Features

- Six destination cards: Munnar, Ooty, Kodaikanal, Coorg, Wayanad, and Yercaud
- Search by destination, state, or description and filter by state
- Empty state with a clear-filters action
- Bootstrap modal with trip details, image, and photo attribution
- Local, legally reusable destination images with descriptive alt text
- Keyboard-operable controls and reduced-motion support

## Bootstrap grid

The destination template places each card in a Bootstrap `.container` and
`.row`. The responsive column classes are:

- `.col-12`: one full-width card on small screens
- `.col-md-6`: two cards per row from Bootstrap's `md` breakpoint (768px)
- `.col-lg-4`: three cards per row from the `lg` breakpoint (992px)

Bootstrap's `.row` gutters provide consistent spacing. Each column uses flex
layout and each card fills its column, keeping cards equal height within a row.

## Important JavaScript functions

- `renderDestinations()` clones the HTML card template, fills destination and
  photo-credit content, and updates the result count and empty state.
- `filterDestinations()` matches the search text against each destination's
  name, state, and description, then applies the selected-state filter.
- `openDestination()` fills the Bootstrap modal with the selected destination's
  overview, best travel time, highlight, image, and attribution.

The Explore buttons use event delegation on the grid, so filtering and
re-rendering cards does not require adding a new click listener to every card.

## Run locally

From the repository root, start any static server in this `Task-2` folder.
For example:

```powershell
cd "Level-2\Task-2"
python -m http.server 5500
```

Then open `http://localhost:5500/`.

You can also open the folder in Visual Studio Code, install the Live Server
extension if needed, and select **Open with Live Server** from `index.html`.

## Validation results

Tested the page in Chromium with Playwright at these viewport widths:

| Width | Grid columns | Horizontal overflow |
| ---: | ---: | :--- |
| 320px | 1 | None |
| 375px | 1 | None |
| 768px | 2 | None |
| 1024px | 3 | None |
| 1440px | 3 | None |

- Confirmed Bootstrap's responsive row and modal are loaded.
- All six destination cards render from the Bootstrap `.row`/`.col-*` grid.
- Verified 320px and 375px use one column, 768px uses two columns, and
  1024px and 1440px use three columns.
- Search by description and state filtering returned the expected destinations;
  combined filters worked, no matches displayed the empty state, and Clear
  filters restored all six cards.
- Each Explore control opened the correct destination in a modal. Enter opened
  each modal with keyboard focus, Escape and both modal close controls dismissed
  it, and the modal showed the selected destination and photo credit.
- Tab navigation reached the search, state select, attribution links, and
  Explore buttons in document order.
- All six local images loaded and had descriptive alternative text. The 320px
  modal also had no horizontal overflow.
- No browser console or page errors were observed. `node --check script.js`
  completed without syntax errors.

The automated browser run covered Chromium only. Firefox, Safari, touch-device
physical interaction, and screen-reader software were not available for testing.

## Image sources and licenses

All six image files are stored in the `assets/` folder. Sources, photographers,
and applicable license terms are recorded in
[assets/IMAGE-SOURCES.txt](assets/IMAGE-SOURCES.txt). Photo credits and license
links are also available on each card and in its Explore modal.
