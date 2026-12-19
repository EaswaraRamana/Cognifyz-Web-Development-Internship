# TerraTrail — Beyond the Horizon

**Every frame, a new adventure.**

TerraTrail — Beyond the Horizon is a cinematic travel slideshow featuring six
photographs from South India. The responsive, single-page project is built
with HTML, CSS, and vanilla JavaScript.

## Internship objective

**Cognifyz Web Development Internship · Level 3 · Task 1**

The objective is to create an automatic image slideshow using HTML, CSS, and
JavaScript. The slideshow advances every five seconds, loops continuously, and
provides accessible manual controls.

## Features

- Six locally stored destination images with descriptive alternative text,
  location, state, headline, description, and photographer credit
- Five-second autoplay with a crossfade, progress bar, counter, and wraparound
- Previous/next controls and six directly selectable slide indicators
- Play and pause controls; manual navigation restarts the five-second timer
- Autoplay pauses on hover, keyboard focus, or a hidden page, then resumes with
  a fresh five-second interval
- Left/Right keyboard navigation and horizontal touch-swipe navigation
- Inactive slides are hidden from assistive technology and removed from the
  keyboard tab order
- Reduced-motion preference disables autoplay initially and minimizes
  transitions; playback can still be started explicitly
- Responsive layout, visible focus indicators, skip link, and no horizontal
  overflow at the tested viewport sizes
- Links to the TerraTrail home and the separate Through the Lens gallery

## Technologies

- Semantic HTML5
- CSS3, Flexbox, transitions, keyframe animation, and media queries
- Vanilla JavaScript
- Inline SVG icons
- Manrope and DM Sans via Google Fonts, with system font fallbacks

There are no framework dependencies, npm packages, or build steps.

## Folder structure

```text
Automatic-Slideshow/
├── assets/
│   └── images/
│       ├── athirappilly.jpg
│       ├── coorg.jpg
│       ├── kodaikanal.jpg
│       ├── munnar.jpg
│       ├── ooty.jpg
│       └── wayanad.jpg
├── index.html
├── README.md
├── script.js
└── style.css
```

The six optimized local JPEGs were copied from the existing TerraTrail gallery;
the original project files were not changed. The copied images are at most
1600 pixels wide.

## Run locally

In Visual Studio Code, open this folder and use Live Server on `index.html`.

Alternatively, open PowerShell in this folder and run:

```powershell
python -m http.server 5503
```

Then visit `http://localhost:5503/`. The page and photographs are local. Google
Fonts and the linked source/license pages need an internet connection; system
font fallbacks are used when Google Fonts are unavailable.

## Image credits and licenses

The images are resized/recompressed local copies of the sources below. The
photographer and license are also shown on each slide. The ShareAlike-licensed
images remain under their corresponding Creative Commons license after
adaptation.

| Destination / local file | Photographer and original source | License |
| --- | --- | --- |
| Munnar — `munnar.jpg` | Ingo Mehling, [Munnar - Lockhart tea plantation](https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Athirappilly — `athirappilly.jpg` | Souradeep Ghosh, [Athirapally Water falls](https://commons.wikimedia.org/wiki/File:Athirapally_Water_falls.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Kodaikanal — `kodaikanal.jpg` | Bikash Das, [Hills of Kodaikanal, India](https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Coorg — `coorg.jpg` | Renjith Ponnappan, [Misty forest view in Madikeri, Coorg hills](https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/) | [Pexels License](https://www.pexels.com/license/) |
| Ooty — `ooty.jpg` | Timothy A. Gonsalves, [East Club Hill, Ooty](https://commons.wikimedia.org/wiki/File:East_Club_Hill_Ooty_Aug25_A7CR_07243.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Wayanad — `wayanad.jpg` | Jansher Chakkittammal, [Road on hill](https://www.pexels.com/photo/road-on-hill-16573093/) | [Pexels License](https://www.pexels.com/license/) |

## Beginner-friendly JavaScript notes

### Slide indexes and looping

`currentIndex` stores the active slide's zero-based position in the `slides`
array. `showSlide()` updates the active class, counter, indicator state, and
accessibility attributes together. The modulo expression
`(requestedIndex + slides.length) % slides.length` wraps navigation from the
last slide back to the first, and from the first to the last.

### The timer and progress bar

`setInterval()` calls the next-slide function every 5,000 milliseconds.
`advanceTimer` stores the one active timer ID; `clearAdvanceTimer()` calls
`clearInterval()` before a timer is restarted or paused, preventing duplicate
timers. Manual navigation restarts the interval and the CSS progress animation
from zero. When autoplay resumes after focus, hover, or page visibility pauses,
it gets a fresh five-second interval so the progress bar and slide timing stay
aligned.

### Event listeners and accessibility

Event listeners respond to control clicks, keyboard arrows, touch pointer
gestures, hover/focus changes, page visibility changes, and reduced-motion
preference changes. The active slide is exposed as the current slide; inactive
slides receive `aria-hidden` and `inert`, so their content is not read or
keyboard-focused. Slide changes are not put in a live region, avoiding repeated
screen-reader announcements during autoplay.

### CSS transitions

CSS transitions crossfade the slide layers and gently scale the photograph.
The progress bar uses a five-second keyframe animation. A reduced-motion media
query minimizes transitions and animations, while JavaScript prevents
autoplay from starting automatically when that preference is active.

## Testing results

Tested in the integrated Chromium browser against the local server:

| Requested viewport | Horizontal overflow |
| ---: | :--- |
| 320px | None |
| 375px | None |
| 425px | None |
| 768px | None |
| 1024px | None |
| 1440px | None |

The embedded Chromium browser reported an `innerWidth` of 426px when set to
425px; the document still had no horizontal overflow at that measured width.

- Confirmed all six local images load (`naturalWidth` is non-zero), have
  destination-specific alt text, and display their intended slide content.
- Observed automatic advancement after the configured five-second interval,
  progress at approximately 49% after 2.35 seconds, and wraparound from
  Wayanad to Munnar after the next interval.
- Tested next/previous buttons, slide indicators, counter updates, keyboard
  Left/Right navigation, and a horizontal touch-pointer swipe.
- Confirmed manual navigation resets the progress bar and timer. After
  restarting, the slide stayed put at 3.3 seconds and advanced after the
  five-second interval; instrumentation showed no more than one active timer.
- Confirmed play/pause, hover pause/resume, keyboard-focus pause/resume, and
  hidden/visible page pause/resume. Page visibility was exercised by emulating
  `document.hidden` and dispatching its event, rather than switching the
  operating system's active browser tab.
- Emulated reduced motion: autoplay started off, the progress animation did
  not run, and the CSS transition duration was reduced. Explicit play remains
  available.
- Confirmed links to the gallery and home project return HTTP 200.
- `node --check script.js` passed. No browser console errors, page errors, or
  failed requests were recorded during the browser checks.

## Known limitations and untested environments

- This is a static educational project; it has no backend or image-management
  system.
- Touch swipe was exercised with synthesized browser pointer events, not on a
  physical phone or tablet.
- Actual operating-system tab switching was not available; the visibility
  handler was tested by emulating the hidden/visible document state.
- Firefox, Safari, physical-device testing, and screen-reader testing were not
  available. Browser interaction checks were performed in Chromium only.
- Google Fonts and linked attribution pages require an internet connection.
