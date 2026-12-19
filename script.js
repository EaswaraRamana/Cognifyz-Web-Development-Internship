"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const siteHeader = document.querySelector(".site-header");
const currentYear = document.querySelector("#current-year");
const desktopQuery = window.matchMedia("(min-width: 761px)");

function setMenuOpen(isOpen) {
  if (!menuToggle || !primaryNavigation) {
    return;
  }

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNavigation.classList.toggle("is-open", isOpen);
}

if (menuToggle && primaryNavigation && siteHeader) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href^='#']") : null;
    if (!link) return;

    setMenuOpen(false);
    const target = document.querySelector(link.getAttribute("href"));
    const focusTarget = target?.querySelector("h1, h2");

    if (focusTarget instanceof HTMLElement) {
      window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !primaryNavigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) {
      const moveFocus = document.activeElement === menuToggle;
      setMenuOpen(false);

      if (moveFocus) {
        const firstLink = primaryNavigation.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    }
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
