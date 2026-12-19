const menuToggle = document.querySelector(".menu-toggle");
const mobileNavigation = document.querySelector("#mobile-navigation");
const desktopNavigation = document.querySelector(".desktop-navigation");
const mobileBreakpoint = window.matchMedia("(min-width: 768px)");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const destinationDialog = document.querySelector("#destination-dialog");

const destinationDetails = {
  munnar: {
    name: "Munnar",
    state: "Kerala · Western Ghats",
    image: "assets/images/munnar.jpg",
    alt: "Terraced tea plantations across the hills of Munnar",
    description: "Follow rolling tea gardens through cool mountain air in this highland escape. Take an unhurried plantation walk and watch the mist move across the hills.",
    tip: "Pair a quiet tea-estate morning with a visit to Eravikulam National Park.",
    source: "https://commons.wikimedia.org/wiki/File:Munnar_-_Lockhart_tea_plantation.jpg"
  },
  coorg: {
    name: "Coorg",
    state: "Karnataka · Kodagu",
    image: "assets/images/coorg.jpg",
    alt: "Misty green forest and rolling hills in Coorg",
    description: "Spend slow mornings among coffee estates, forest paths, and the green highlands of Kodagu. Let the landscape set the pace.",
    tip: "Leave time for a coffee-estate walk and the forest trails around Madikeri.",
    source: "https://www.pexels.com/photo/misty-forest-view-in-madikeri-coorg-hills-33046721/"
  },
  kodaikanal: {
    name: "Kodaikanal",
    state: "Tamil Nadu · Palani Hills",
    image: "assets/images/kodaikanal.jpg",
    alt: "Layered green hills and clouds surrounding Kodaikanal",
    description: "Breathe in pine-scented air beside the lake and explore wooded trails above the plains. This is a place for gentle walks and wide valley views.",
    tip: "Walk Coaker's Walk early, when the valley views are at their clearest.",
    source: "https://commons.wikimedia.org/wiki/File:Hills_of_Kodaikanal,_India.jpg"
  }
};

function closeMobileMenu(restoreFocus) {
  if (mobileNavigation.hidden) {
    return;
  }

  mobileNavigation.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");

  if (restoreFocus) {
    menuToggle.focus();
  }
}

function openMobileMenu() {
  mobileNavigation.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  if (isExpanded) {
    closeMobileMenu(true);
  } else {
    openMobileMenu();
  }
});

mobileNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMobileMenu(false);
    window.requestAnimationFrame(() => menuToggle.focus());
  }
});

document.addEventListener("pointerdown", (event) => {
  if (
    !mobileNavigation.hidden
    && !mobileNavigation.contains(event.target)
    && !menuToggle.contains(event.target)
  ) {
    closeMobileMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileNavigation.hidden) {
    closeMobileMenu(true);
  }

  if (event.key === "Escape" && destinationDialog.open) {
    destinationDialog.close();
  }
});

mobileBreakpoint.addEventListener("change", (event) => {
  if (event.matches) {
    const activeMobileLink = mobileNavigation.contains(document.activeElement)
      ? document.activeElement
      : null;
    const targetHref = activeMobileLink?.getAttribute("href");
    closeMobileMenu(false);

    if (targetHref) {
      desktopNavigation.querySelector(`[href="${targetHref}"]`)?.focus();
    }
  }
});

document.querySelectorAll(".destination-open").forEach((button) => {
  button.addEventListener("click", () => {
    const destination = destinationDetails[button.dataset.place];
    if (!destination) {
      console.error(`No destination details found for "${button.dataset.place}".`);
      return;
    }

    document.querySelector("#dialog-title").textContent = destination.name;
    document.querySelector("#dialog-region").textContent = destination.state;
    document.querySelector("#dialog-description").textContent = destination.description;
    document.querySelector("#dialog-tip").textContent = destination.tip;

    const image = document.querySelector("#dialog-image");
    image.src = destination.image;
    image.alt = destination.alt;

    const sourceLink = document.querySelector("#dialog-source");
    sourceLink.href = destination.source;

    destinationDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  destinationDialog.close();
});

destinationDialog.addEventListener("click", (event) => {
  if (event.target === destinationDialog) {
    destinationDialog.close();
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "This is a demonstration form. Your message was not sent or stored.";
});

const sections = document.querySelectorAll("#home, #destinations, #about, #contact");
const navigationLinks = document.querySelectorAll(".desktop-navigation a, .mobile-navigation a");

function setActiveNavigation(sectionId) {
  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleSection) {
      setActiveNavigation(visibleSection.target.id);
    }
  }, {
    rootMargin: "-30% 0px -55% 0px",
    threshold: [0, 0.1, 0.5]
  });

  sections.forEach((section) => sectionObserver.observe(section));
}

document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());
