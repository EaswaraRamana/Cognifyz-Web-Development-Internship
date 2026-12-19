// Destination data also carries each photo's attribution and license details.
const destinations = [
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    image: "assets/munnar-lockhart.jpg",
    alt: "Rolling tea fields across the Lockhart plantation in Munnar, Kerala",
    description: "Follow rolling tea gardens through cool mountain air in the heart of the Western Ghats.",
    overview: "Munnar is a high-altitude hill town known for its sweeping tea estates, cool climate, and quiet mountain roads. Take a plantation walk, pause at a viewpoint, and watch the hills change color with the mist.",
    bestTime: "October to March",
    highlight: "Lockhart tea estate and Eravikulam National Park",
    photographer: "Ingo Mehling",
    photoPage: "https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    image: "assets/ooty-club-hill.jpg",
    alt: "Tea fields on the lower slopes of Club Hill in Ooty, Tamil Nadu",
    description: "Ride the Nilgiri hills, stroll through botanical gardens, and settle into the pace of the Blue Mountains.",
    overview: "Ooty, the Queen of the Nilgiris, pairs cool mountain weather with tea gardens, heritage rail journeys, and flower-filled gardens. Take in the valley views from the hills around town.",
    bestTime: "March to June and September to November",
    highlight: "Nilgiri Mountain Railway and the Botanical Garden",
    photographer: "Timothy A. Gonsalves",
    photoPage: "https://commons.wikimedia.org/wiki/File:East_Club_Hill_Ooty_Aug25_A7CR_07243.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    state: "Tamil Nadu",
    image: "assets/kodaikanal-hills.jpg",
    alt: "Clouds drift over the green hills surrounding Kodaikanal in Tamil Nadu",
    description: "Breathe in pine-scented air beside the lake and discover forest trails above the plains.",
    overview: "Set high in the Palani Hills, Kodaikanal is loved for its wooded slopes, cool weather, and peaceful lake. Explore a shaded walking trail, visit a waterfall, or simply enjoy the far-reaching valley views.",
    bestTime: "October to June",
    highlight: "Kodaikanal Lake and Coaker's Walk",
    photographer: "Bikash Das",
    photoPage: "https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    id: "coorg",
    name: "Coorg",
    state: "Karnataka",
    image: "assets/coorg-hills.jpg",
    alt: "Forest-covered hills and green countryside in Coorg, Karnataka",
    description: "Wake to coffee country, forested hills, and the soft green landscapes of Kodagu.",
    overview: "Coorg, also known as Kodagu, is a lush highland region of coffee estates, forest paths, and cascading falls. Spend a slow morning among the hills, then sample the region's celebrated coffee.",
    bestTime: "October to March",
    highlight: "Coffee estates and Abbey Falls",
    photographer: "Renjith Ponnappan",
    photoPage: "https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  },
  {
    id: "wayanad",
    name: "Wayanad",
    state: "Kerala",
    image: "assets/wayanad-road.jpg",
    alt: "A winding road crossing the dense green forested hills of Wayanad, Kerala",
    description: "Explore a greener side of Kerala, from forested hills and spice gardens to quiet lakes.",
    overview: "Wayanad brings together rainforest, spice plantations, waterfalls, and mountain scenery. It is an inviting base for nature walks and a visit to the prehistoric Edakkal Caves.",
    bestTime: "October to May",
    highlight: "Edakkal Caves and Banasura Sagar Dam",
    photographer: "Jansher Chakkittammal",
    photoPage: "https://www.pexels.com/photo/road-on-hill-16573093/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  },
  {
    id: "yercaud",
    name: "Yercaud",
    state: "Tamil Nadu",
    image: "assets/yercaud-hills.jpg",
    alt: "A peaceful forest stream flowing over rocks beneath trees in Yercaud, Tamil Nadu",
    description: "Take the scenic road into the Shevaroy Hills for lake walks, orange groves, and valley views.",
    overview: "Yercaud is a relaxed hill station in the Shevaroy range. Its lake, coffee and orange plantations, and open viewpoints make it a gentle escape from the heat of the plains.",
    bestTime: "October to June",
    highlight: "Yercaud Lake and Lady's Seat viewpoint",
    photographer: "Rubanchakkaravarthy Raman",
    photoPage: "https://www.pexels.com/photo/serene-forest-stream-in-yercaud-tamil-nadu-41455210/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/"
  }
];

const grid = document.querySelector("#destination-grid");
const cardTemplate = document.querySelector("#destination-card-template");
const searchInput = document.querySelector("#destination-search");
const stateFilter = document.querySelector("#state-filter");
const filterForm = document.querySelector("#destination-filters");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const clearFiltersButton = document.querySelector("#clear-filters");

const modalElement = document.querySelector("#destination-modal");
const destinationModal = bootstrap.Modal.getOrCreateInstance(modalElement);
const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalState = document.querySelector("#modal-state");
const modalDescription = document.querySelector("#modal-description");
const modalBestTime = document.querySelector("#modal-best-time");
const modalHighlight = document.querySelector("#modal-highlight");
const modalPhotoSource = document.querySelector("#modal-photo-source");
const modalPhotoLicense = document.querySelector("#modal-photo-license");

// Clone one semantic card template so every destination keeps the same layout.
function renderDestinations(destinationList) {
  const cards = destinationList.map((destination, index) => {
    const card = cardTemplate.content.cloneNode(true);
    const article = card.querySelector(".destination-card");
    const image = card.querySelector(".destination-image");
    const title = card.querySelector(".destination-name");
    const exploreButton = card.querySelector(".destination-explore");
    const sourceLink = card.querySelector(".photo-source");
    const licenseLink = card.querySelector(".photo-license");

    article.setAttribute("aria-labelledby", `destination-title-${destination.id}`);
    image.src = destination.image;
    image.alt = destination.alt;
    card.querySelector(".image-location").textContent = destination.name;
    card.querySelector(".destination-state").textContent = destination.state;
    title.id = `destination-title-${destination.id}`;
    title.textContent = destination.name;
    card.querySelector(".destination-description").textContent = destination.description;
    card.querySelector(".destination-index").textContent = String(index + 1).padStart(2, "0");

    sourceLink.href = destination.photoPage;
    sourceLink.textContent = `Photo: ${destination.photographer}`;
    licenseLink.href = destination.licenseUrl;
    licenseLink.textContent = destination.license;

    exploreButton.dataset.destinationId = destination.id;
    exploreButton.setAttribute("aria-label", `Explore ${destination.name}`);
    exploreButton.textContent = "Explore";
    return card;
  });

  grid.replaceChildren(...cards);
  emptyState.hidden = destinationList.length > 0;
  resultCount.textContent = destinationList.length === 1
    ? "Showing 1 destination"
    : `Showing ${destinationList.length} destinations`;
}

// Search matches destination names, states, and descriptions; the state select narrows that result.
function filterDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedState = stateFilter.value;

  const matches = destinations.filter((destination) => {
    const searchableText = `${destination.name} ${destination.state} ${destination.description}`.toLocaleLowerCase();
    const matchesSearch = searchableText.includes(query);
    const matchesState = !selectedState || destination.state === selectedState;
    return matchesSearch && matchesState;
  });

  renderDestinations(matches);
}

// Populate and open the Bootstrap modal for the selected destination.
function openDestination(destination) {
  modalTitle.textContent = destination.name;
  modalState.textContent = destination.state;
  modalDescription.textContent = destination.overview;
  modalBestTime.textContent = destination.bestTime;
  modalHighlight.textContent = destination.highlight;
  modalImage.src = destination.image;
  modalImage.alt = destination.alt;

  modalPhotoSource.href = destination.photoPage;
  modalPhotoSource.textContent = `Photo: ${destination.photographer}`;
  modalPhotoLicense.href = destination.licenseUrl;
  modalPhotoLicense.textContent = destination.license;

  destinationModal.show();
}

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

searchInput.addEventListener("input", filterDestinations);
stateFilter.addEventListener("change", filterDestinations);

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  stateFilter.value = "";
  filterDestinations();
  searchInput.focus();
});

grid.addEventListener("click", (event) => {
  const exploreButton = event.target.closest(".destination-explore");
  if (!exploreButton) {
    return;
  }

  const destination = destinations.find((item) => item.id === exploreButton.dataset.destinationId);
  if (!destination) {
    console.error(`No destination data found for "${exploreButton.dataset.destinationId}".`);
    return;
  }

  openDestination(destination);
});

renderDestinations(destinations);