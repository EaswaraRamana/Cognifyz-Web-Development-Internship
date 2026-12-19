const photos = [
  {
    id: "munnar",
    name: "Munnar",
    location: "Kerala · Western Ghats",
    category: "Mountains",
    image: "assets/images/munnar.jpg",
    alt: "Curving rows of tea bushes cover the high slopes near Munnar, Kerala.",
    description: "Tea gardens ripple over the highlands while the morning mist drifts through the Western Ghats.",
    author: "Ingo Mehling",
    source: "https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    id: "ooty",
    name: "Ooty",
    location: "Tamil Nadu · Nilgiri Hills",
    category: "Mountains",
    image: "assets/images/ooty.jpg",
    alt: "Green tea fields on the lower slopes of Club Hill in Ooty, Tamil Nadu.",
    description: "Soft green tea country opens across the Nilgiri slopes above the cool-weather town of Ooty.",
    author: "Timothy A. Gonsalves",
    source: "https://commons.wikimedia.org/wiki/File:East_Club_Hill_Ooty_Aug25_A7CR_07243.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    location: "Tamil Nadu · Palani Hills",
    category: "Mountains",
    image: "assets/images/kodaikanal.jpg",
    alt: "Clouds drift over the layered green hills surrounding Kodaikanal, Tamil Nadu.",
    description: "Cloud-shadowed ridgelines and pine-scented trails make this highland escape a place to slow down.",
    author: "Bikash Das",
    source: "https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    id: "coorg",
    name: "Coorg",
    location: "Karnataka · Kodagu",
    category: "Forests",
    image: "assets/images/coorg.jpg",
    alt: "A canopy of mist hangs over forested hills in Coorg, Karnataka.",
    description: "A misty green landscape of coffee country, shaded woodland, and the distant hills of Kodagu.",
    author: "Renjith Ponnappan",
    source: "https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  },
  {
    id: "wayanad",
    name: "Wayanad",
    location: "Kerala · Western Ghats",
    category: "Forests",
    image: "assets/images/wayanad.jpg",
    alt: "A narrow road winds through forested hills in Wayanad, Kerala.",
    description: "A winding hill road disappears into the rich green forests and highlands of northern Kerala.",
    author: "Jansher Chakkittammal",
    source: "https://www.pexels.com/photo/road-on-hill-16573093/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  },
  {
    id: "athirappilly",
    name: "Athirappilly Waterfalls",
    location: "Kerala · Thrissur District",
    category: "Waterfalls",
    image: "assets/images/athirappilly.jpg",
    alt: "The broad Athirappilly waterfall spills over a rocky cliff into a green gorge in Kerala.",
    description: "The Chalakudy River pours over a broad escarpment at Athirappilly, surrounded by the forested landscape of Thrissur district.",
    author: "Souradeep Ghosh",
    source: "https://commons.wikimedia.org/wiki/File:Athirapally_Water_falls.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    id: "yercaud",
    name: "Yercaud",
    location: "Tamil Nadu · Shevaroy Hills",
    category: "Forests",
    image: "assets/images/yercaud.jpg",
    alt: "A small forest stream moves over rocks beneath the green trees of Yercaud, Tamil Nadu.",
    description: "A quiet woodland stream makes its way through the shaded folds of the Shevaroy Hills.",
    author: "Rubanchakkaravarthy Raman",
    source: "https://www.pexels.com/photo/serene-forest-stream-in-yercaud-tamil-nadu-41455210/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  },
  {
    id: "valparai",
    name: "Valparai",
    location: "Tamil Nadu · Anaimalai Hills",
    category: "Mountains",
    image: "assets/images/valparai.jpg",
    alt: "Layered Anaimalai Hill ridges rise above the landscape near Valparai, Tamil Nadu.",
    description: "A distant view across the Anaimalai Hills, photographed just northwest of Valparai town.",
    author: "Jaseem Hamza",
    source: "https://commons.wikimedia.org/wiki/File:Analamai_View_from_Valparai_-_panoramio_(1).jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
  },
  {
    id: "hogenakkal",
    name: "Hogenakkal Falls",
    location: "Tamil Nadu · Kaveri River",
    category: "Waterfalls",
    image: "assets/images/hogenakkal.jpg",
    alt: "Water cascades over dark rock ledges at Hogenakkal Falls on the Kaveri River, Tamil Nadu.",
    description: "The Kaveri River threads through dark rock ledges at Hogenakkal, a dramatic waterfall landscape in Tamil Nadu.",
    author: "Mithun Kundu",
    source: "https://commons.wikimedia.org/wiki/File:Hogenakkal_Falls_Close.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  }
];

const galleryGrid = document.querySelector("#gallery-grid");
const cardTemplate = document.querySelector("#photo-card-template");
const filterButtons = document.querySelectorAll(".filter-button");
const photoCount = document.querySelector("#photo-count");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxLocation = document.querySelector("#lightbox-location");
const lightboxCategory = document.querySelector("#lightbox-category");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxAuthor = document.querySelector("#lightbox-author");
const lightboxLicense = document.querySelector("#lightbox-license");
const lightboxSource = document.querySelector("#lightbox-source");
const lightboxCounter = document.querySelector("#lightbox-counter");
const lightboxBottomCount = document.querySelector("#lightbox-bottom-count");
const previousButton = document.querySelector(".lightbox-previous");
const nextButton = document.querySelector(".lightbox-next");
const closeButton = document.querySelector(".lightbox-close");

let activeCategory = "All Photos";
let lightboxPhotos = [];
let currentPhotoIndex = 0;
let activeThumbnail = null;

function getVisiblePhotos() {
  if (activeCategory === "All Photos") {
    return photos;
  }

  return photos.filter((photo) => photo.category === activeCategory);
}

function renderGallery() {
  const visiblePhotos = getVisiblePhotos();
  const cards = visiblePhotos.map((photo) => {
    const card = cardTemplate.content.cloneNode(true);
    const button = card.querySelector(".photo-button");
    const image = card.querySelector(".gallery-image");

    button.dataset.photoId = photo.id;
    button.setAttribute("aria-label", `View ${photo.name} photograph`);
    image.src = photo.image;
    image.alt = photo.alt;
    card.querySelector(".photo-number").textContent = String(photos.indexOf(photo) + 1).padStart(2, "0");
    card.querySelector(".photo-location").textContent = photo.location;
    card.querySelector(".photo-title").textContent = photo.name;
    card.querySelector(".photo-category").textContent = photo.category;
    card.querySelector(".photo-description").textContent = photo.description;
    card.querySelector(".photo-credit").textContent = `Photograph by ${photo.author}`;

    return card;
  });

  galleryGrid.replaceChildren(...cards);
  photoCount.textContent = `${String(visiblePhotos.length).padStart(2, "0")} ${visiblePhotos.length === 1 ? "photograph" : "photographs"}`;
}

function setActiveCategory(category) {
  activeCategory = category;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderGallery();
}

function renderLightboxPhoto() {
  const photo = lightboxPhotos[currentPhotoIndex];
  if (!photo) {
    return;
  }

  lightboxImage.src = photo.image;
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.name;
  lightboxLocation.textContent = photo.location;
  lightboxCategory.textContent = photo.category;
  lightboxDescription.textContent = photo.description;
  lightboxAuthor.textContent = photo.author;
  lightboxLicense.href = photo.licenseUrl;
  lightboxLicense.textContent = photo.license;
  lightboxSource.href = photo.source;

  const position = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(lightboxPhotos.length).padStart(2, "0")}`;
  lightboxCounter.textContent = position;
  lightboxBottomCount.textContent = position;
}

function openLightbox(photoId, trigger) {
  lightboxPhotos = getVisiblePhotos();
  currentPhotoIndex = lightboxPhotos.findIndex((photo) => photo.id === photoId);

  if (currentPhotoIndex < 0) {
    console.error(`Photograph "${photoId}" is not in the active gallery.`);
    return;
  }

  activeThumbnail = trigger;
  renderLightboxPhoto();
  document.body.classList.add("lightbox-open");
  lightbox.showModal();
  closeButton.focus();
}

function closeLightbox() {
  if (!lightbox.open) {
    return;
  }

  lightbox.close();
  document.body.classList.remove("lightbox-open");
  if (activeThumbnail?.isConnected) {
    activeThumbnail.focus({ preventScroll: true });
  }

  activeThumbnail = null;
  lightboxPhotos = [];
}

function moveLightboxPhoto(direction) {
  if (lightboxPhotos.length === 0) {
    return;
  }

  currentPhotoIndex = (currentPhotoIndex + direction + lightboxPhotos.length) % lightboxPhotos.length;
  renderLightboxPhoto();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveCategory(button.dataset.category);
  });
});

galleryGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".photo-button");
  if (!trigger) {
    return;
  }

  openLightbox(trigger.dataset.photoId, trigger);
});

previousButton.addEventListener("click", () => moveLightboxPhoto(-1));
nextButton.addEventListener("click", () => moveLightboxPhoto(1));
closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveLightboxPhoto(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveLightboxPhoto(1);
  }
});

renderGallery();
