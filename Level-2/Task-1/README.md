# Explore Munnar

A responsive travel destination card introducing Munnar, Kerala. The page pairs a
tea-garden photograph with destination details and small interactive controls.

## Technologies

- HTML5 for the semantic page structure
- CSS3 for styling, responsive behavior, and motion preferences
- JavaScript for the expandable details, save toggle, and share action
- Bulma 1.0.4, loaded from jsDelivr CDN, for the card and responsive columns
- Inter, loaded from Google Fonts, for the page typography

The Bulma stylesheet and Google Font require an internet connection. No npm
packages or build step are needed.

## Features

- Responsive Munnar destination card with accessible landscape-image alt text
- **Explore more / Show less** button that reveals trip-planning information
- Bookmark button with an accessible pressed state
- Share button using the Web Share API when available, with a clipboard fallback
- Keyboard-operable buttons and reduced-motion support
- No horizontal scrolling at the tested viewport widths

## Run locally

1. Open this `Task-1` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Right-click `index.html` and select **Open with Live Server**.

## Image source and license

The local image `assets/munnar-tea-plantations.jpg` is the 1920px thumbnail for
**“Amidst the Tea Gardens (Unsplash).jpg”** by Vivek Kumar (`kumarvivek0811`).

- Source: [Wikimedia Commons file page](https://commons.wikimedia.org/wiki/File:Amidst_the_Tea_Gardens_(Unsplash).jpg)
- License: [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/deed.en)

The source and license are also recorded in [assets/IMAGE-SOURCE.txt](assets/IMAGE-SOURCE.txt)
and credited in the page footer.

## Verification

Browser checks were run at 320px, 375px, 768px, 1024px, and 1440px widths. All
five widths had no horizontal overflow. The image loaded at 1920px natural width,
and its alt text was present. Bulma's CDN stylesheet loaded and its responsive
columns rendered as flex layout.

The details button was tested with Enter and Space; the save button was tested
with Space; and the share button was tested with Enter. The share action copied
the page URL to the clipboard in the test browser. No browser console errors or
uncaught page errors were observed.
