# TerraTrail — Through the Lens

**A thousand places. A million stories.**

TerraTrail — Through the Lens is a small, cinematic photo journal about South
India. It presents nine locally stored destination photographs with category
filters and an interactive lightbox for viewing each image at a larger size.

## Internship objective

**Cognifyz Web Development Internship · Level 3 · Task 1**

The primary objective is to build an interactive image gallery where selecting
a thumbnail displays an enlarged photograph. This project intentionally does
not include an automatic slideshow; that feature is separate for a later task.

## Features

- Nine destination photographs with their location, category, descriptive alt
  text, and photographer credit
- Three-column desktop, two-column tablet, and one-column mobile CSS Grid
- All Photos, Mountains, Waterfalls, and Forests filters with active button
  state and a live count of visible photographs
- Accessible native dialog lightbox with fitted, undistorted images, image
  details, author and license links, and a position counter
- Previous/next buttons and Left/Right keyboard navigation cycle through only
  the currently selected category
- Escape and close-button dismissal, backdrop dismissal, background scroll
  locking, and focus restoration to the thumbnail that opened the lightbox
- Lazy-loaded gallery thumbnails, reduced-motion support, visible focus
  indicators, and a skip link
- Header links back to the existing TerraTrail navigation project

## Technologies

- Semantic HTML5
- CSS3, Grid, Flexbox, and media queries
- Vanilla JavaScript
- Native HTML `<dialog>` element
- Inline SVG mountain-inspired TerraTrail mark
- Manrope and DM Sans from Google Fonts, with system font fallbacks

There are no framework dependencies, npm packages, or build steps.

## Folder structure

```text
Image-Gallery/
├── assets/
│   └── images/
│       ├── athirappilly.jpg
│       ├── coorg.jpg
│       ├── hogenakkal.jpg
│       ├── kodaikanal.jpg
│       ├── munnar.jpg
│       ├── ooty.jpg
│       ├── valparai.jpg
│       ├── wayanad.jpg
│       └── yercaud.jpg
├── index.html
├── script.js
├── style.css
└── README.md
```

## Run locally

Open the `Image-Gallery` folder in Visual Studio Code and use Live Server on
`index.html`. Alternatively, from this folder, run:

```powershell
python -m http.server 5502
```

Then open `http://localhost:5502/`.

The photos and site code are local. Google Fonts need an internet connection;
system font fallbacks are used when they are unavailable.

## Image credits and licenses

The source pages were checked for the destination, author, and license. Images
are stored locally as resized and recompressed JPEGs. Attribution and links to
the original pages and license terms are included below and in each lightbox.
Resized/recompressed adaptations of ShareAlike-licensed works remain available
under their corresponding CC BY-SA license.

| Destination / local file | Author and original source | License |
| --- | --- | --- |
| Munnar — `munnar.jpg` | Ingo Mehling, [Munnar - Lockhart tea plantation](https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Ooty — `ooty.jpg` | Timothy A. Gonsalves, [East Club Hill, Ooty](https://commons.wikimedia.org/wiki/File:East_Club_Hill_Ooty_Aug25_A7CR_07243.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Kodaikanal — `kodaikanal.jpg` | Bikash Das, [Hills of Kodaikanal, India](https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Coorg — `coorg.jpg` | Renjith Ponnappan, [Misty forest view in Madikeri, Coorg hills](https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/) | [Pexels License](https://www.pexels.com/license/) |
| Wayanad — `wayanad.jpg` | Jansher Chakkittammal, [Road on hill](https://www.pexels.com/photo/road-on-hill-16573093/) | [Pexels License](https://www.pexels.com/license/) |
| Athirappilly — `athirappilly.jpg` | Souradeep Ghosh, [Athirapally Water falls](https://commons.wikimedia.org/wiki/File:Athirapally_Water_falls.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Yercaud — `yercaud.jpg` | Rubanchakkaravarthy Raman, [Serene forest stream in Yercaud](https://www.pexels.com/photo/serene-forest-stream-in-yercaud-tamil-nadu-41455210/) | [Pexels License](https://www.pexels.com/license/) |
| Valparai — `valparai.jpg` | Jaseem Hamza, [Anaimalai view from Valparai](https://commons.wikimedia.org/wiki/File:Analamai_View_from_Valparai_-_panoramio_(1).jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Hogenakkal — `hogenakkal.jpg` | Mithun Kundu, [Hogenakkal Falls Close](https://commons.wikimedia.org/wiki/File:Hogenakkal_Falls_Close.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

Image files were recompressed as progressive JPEG at quality 82; source images
wider than 1600 pixels were reduced to a maximum width of 1600 pixels. Original
source projects and files were not edited.

## Beginner-friendly interaction notes

### Filtering

The `photos` array in `script.js` is the gallery's source of truth. Every item
stores its destination, category, image path, alt text, description, author,
source, and license. Clicking a category button changes `activeCategory`.
`getVisiblePhotos()` returns all photos or only the photos in that category,
and `renderGallery()` recreates the matching cards and updates the live count.

### Lightbox

When a photo button is selected, `openLightbox()` saves that button for focus
restoration and takes a snapshot of the currently visible photos. The native
`<dialog>` opens with the selected photo and its details. The counter and
previous/next controls use that snapshot, so navigation stays within the
selected category. Left/Right keys call the same navigation function as the
arrows. Closing removes the page scroll lock and returns focus to the selected
thumbnail.

## Testing results

Tested in the integrated Chromium browser through the local Live Server:

| Viewport | Gallery columns | Horizontal overflow |
| ---: | ---: | :--- |
| 320px | 1 | None |
| 375px | 1 | None |
| 425px | 1 | None |
| 768px | 2 | None |
| 1024px | 2 | None |
| 1440px | 3 | None |

- Confirmed all nine thumbnails and enlarged images load, have alt text, and
  open the correct destination, credit, license, and image counter.
- Confirmed filters show 9 All Photos, 4 Mountains, 2 Waterfalls, and 3 Forests
  photographs; active buttons update `aria-pressed`.
- Confirmed thumbnail opening, previous/next buttons, Left/Right keys, wraparound
  navigation, category-limited navigation, Escape, close button, and backdrop
  dismissal.
- Confirmed the lightbox uses `object-fit: contain`, does not overflow at 320px,
  locks background scrolling, and restores focus after closing.
- Checked all nine local gallery images for successful decoding and all
  internal section links for valid targets.
- `node --check script.js` passed. No browser console or page errors occurred.

## Known limitations and untested environments

- This is a static educational project; there is no server, user-upload flow,
  or image-management backend.
- Browser interaction testing was performed in Chromium only. Firefox, Safari,
  physical devices, and assistive-technology/screen-reader testing were not
  available.
- Google Fonts and the linked source/license pages require an internet
  connection. The gallery photographs themselves are local.
