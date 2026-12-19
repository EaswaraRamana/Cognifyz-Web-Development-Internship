# Cognifyz Technologies — Launch Your Career

A responsive educational landing page introducing web-development learning
areas for **Cognifyz Web Development Internship · Level 3 · Task 2**. The page
is a frontend-only assignment demonstration, not an official Cognifyz website
or internship listing.

## Features

- Corporate layout in navy, royal blue, white, and light gray
- Responsive header with desktop navigation and an accessible mobile menu
- Internship overview and learning cards for HTML, CSS, and JavaScript
- Six illustrative focus areas: practical projects, responsive development,
  frontend programming, portfolio exploration, problem-solving, and career
  preparation
- Suggested skills clearly distinguished from formal eligibility criteria
- Native, keyboard-operable FAQ accordion
- Application form with client-side required-field and email validation
- Form notice and behavior that do not send or store information
- Explicit disclaimers for unverified duration, eligibility, compensation,
  employment, contact, and application details
- Original local SVG hero illustration and project-created abstract brand mark
- Semantic landmarks, skip link, visible focus, descriptive image alternative
  text, and reduced-motion styling

The learning areas are illustrative content requested for this assignment;
they are not claims about guaranteed company benefits or internship terms.

## Technologies

- HTML5
- CSS3, Grid, Flexbox, transitions, and media queries
- Vanilla JavaScript
- Inline SVG interface icons and local SVG assets

No frameworks, npm packages, external fonts, or build tools are required.

## Folder structure

```text
Task-2/
├── assets/
│   ├── icons/
│   │   └── cognifyz-mark.svg
│   └── images/
│       └── career-path.svg
├── index.html
├── README.md
├── script.js
└── style.css
```

## Run locally

Open the `Level-3\Task-2` folder in Visual Studio Code and run `index.html`
with Live Server.

Alternatively, open a terminal in this folder and run:

```powershell
python -m http.server 5504
```

Then visit `http://localhost:5504/`.

## Images and asset credits

There are no third-party photographs or externally loaded images. The
`career-path.svg` illustration and `cognifyz-mark.svg` abstract monogram are
original assets created for this assignment. The monogram is a project design,
not an official Cognifyz logo or supplied company asset.

## Information accuracy

No offer letter or official assignment document confirming program terms was
present in this task folder. Consequently, this page does not invent an
internship duration, formal eligibility rules, compensation, certificate,
mentorship, employment guarantee, official contact information, or application
URL. Check official materials for those details.

The demonstration form is not an application endpoint. It asks users to enter
fictional details, validates them in the browser, clears valid entries, and
does not transmit or persist them. The submit button remains disabled unless
the local validation script is available.

## Testing results

Final review performed in the integrated Chromium browser against the local
Live Server instance:

| Requested viewport | Chromium `innerWidth` | Overflow | Learning / benefits columns | Navigation |
| ---: | ---: | :--- | :---: | :--- |
| 320px | 320px | None | 1 / 1 | Hamburger |
| 375px | 375px | None | 1 / 1 | Hamburger |
| 425px | 426px | None | 2 / 2 | Hamburger |
| 768px | 768px | None | 3 / 3 | Hamburger |
| 1024px | 1024px | None | 3 / 3 | Desktop links |
| 1440px | 1440px | None | 3 / 3 | Desktop links |

Chromium reported an `innerWidth` of 426px when configured to 425px; the page
still had no horizontal overflow at that measured width. The 15px difference
between `innerWidth` and the document width is the browser's vertical scrollbar,
not horizontal overflow.

- Tested mobile and desktop navigation, all six main navigation targets, both
  hero CTAs, menu open/close, outside-click dismissal, Escape dismissal and
  focus return, keyboard link selection, and reset when resizing an open menu
  from mobile to desktop. With the mobile menu closed, keyboard tabbing skips
  its `display: none` links; with it open, those links are reachable.
- Confirmed every in-page anchor has a matching target, including the footer
  links. The mobile keyboard navigation test confirmed focus moves to the
  destination heading and remains visibly indicated.
- Opened the native FAQ accordion with keyboard and pointer input.
- Tested empty form submission (four required-field errors), malformed email,
  and a valid demonstration check. The valid status explicitly says nothing
  was sent or saved, and all four field values were cleared. No non-GET
  requests or external requests were observed, and no form data appeared in
  local storage.
- The Live Server browser environment contained its own
  `IsThisFirstTime_Log_From_LiveServer` session marker. This is unrelated to
  the page; the project code contains no storage API calls, and no form values
  were written to session storage.
- Confirmed all three rendered local SVG image instances loaded; the hero
  illustration has descriptive alternative text. Inline SVG icons are part
  of the page markup.
- Checked reduced-motion styling: smooth scrolling is disabled and transition
  duration is reduced to `0.00001s`.
- No browser console errors, page errors, or failed requests were recorded.
- `node --check .\\Level-3\\Task-2\\script.js` passed.

## Known limitations

- This is a static educational page with no backend, application processing,
  or data storage.
- Internship-specific terms and official contact/application details remain
  unverified and are intentionally not supplied.
- Browser interaction checks were performed in Chromium only. Firefox, Safari,
  physical devices, and screen-reader testing were not available.
