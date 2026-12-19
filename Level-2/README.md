# Level 2 — Responsive Development

Level 2 contains three completed frontend exercises focused on responsive
layouts and clear, usable interactions. Each project is an independent static
site built with HTML, CSS, and JavaScript.

## Project components

| Task | Project | Focus | Entry page |
| --- | --- | --- | --- |
| Task 1 | [Explore Munnar](./Task-1/index.html) | Responsive destination card, expandable details, save and share actions | [Project README](./Task-1/README.md) |
| Task 2 | [Discover South India](./Task-2/index.html) | Bootstrap 5 grid, destination search and state filters, detail modals | [Project README](./Task-2/README.md) |
| Task 2 | [TerraTrail — Hamburger Navigation](./Task-2/Hamburger-Navigation/index.html) | Responsive travel page and accessible mobile navigation | [Project README](./Task-2/Hamburger-Navigation/README.md) |

Task 2 includes two separate components: the South India destination grid is
located directly in `Task-2/`, while the TerraTrail navigation project is in
`Task-2/Hamburger-Navigation/`.

## Technologies and skills

- Semantic HTML5, CSS3, and vanilla JavaScript
- Responsive breakpoints, CSS Grid, and Flexbox
- Bulma in Explore Munnar and Bootstrap 5 in Discover South India
- Keyboard-operable controls, visible focus states, and reduced-motion support
- Client-side search/filtering, native dialogs, and responsive navigation

## Run locally

For the central repository showcase, start a static server from the repository
root:

```powershell
python -m http.server 5500
```

Open `http://localhost:5500/`, then choose a Level 2 project. You can also open
any component folder in Visual Studio Code and use Live Server on its
`index.html`. The framework CDN resources in Explore Munnar and Discover South
India require an internet connection.

## Images and testing

Photographer, source, and license details are documented in each project
guide and the `assets/IMAGE-SOURCE*.txt` files. The project guides contain
their component-specific test results:

- Explore Munnar: responsive widths 320px, 375px, 768px, 1024px, and 1440px;
  details, save, and share controls were also checked.
- Discover South India: 320px, 375px, 768px, 1024px, and 1440px; grid
  breakpoints, individual and combined filters, empty results, all six detail
  modals, image loading, and keyboard controls were checked.
- TerraTrail navigation: its guide documents functionality and image credits;
  the repository-level review includes Chromium checks for opening the mobile
  menu, closing after link selection, and dismissing a destination dialog with
  Escape.

The recorded browser checks were performed in Chromium. See the project guides
for their limitations and untested environments.

## Related links

- [Root project showcase](../index.html)
- [Repository overview and full test summary](../README.md)