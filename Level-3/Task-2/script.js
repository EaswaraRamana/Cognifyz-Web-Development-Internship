"use strict";

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-navigation");
const desktopNavigation = window.matchMedia("(min-width: 960px)");
let isMenuOpen = false;
let isDesktopView = desktopNavigation.matches;

function setMenuOpen(open, returnFocus) {
  isMenuOpen = !desktopNavigation.matches && open;
  siteNav.classList.toggle("is-open", isMenuOpen);
  menuButton.setAttribute("aria-expanded", String(isMenuOpen));
  menuButton.setAttribute(
    "aria-label",
    isMenuOpen ? "Close navigation menu" : "Open navigation menu"
  );

  if (returnFocus && !isMenuOpen) {
    menuButton.focus();
  }
}

if (menuButton && siteNav) {
  setMenuOpen(false, false);

  function syncMenuForLayout() {
    const isDesktop = desktopNavigation.matches;
    if (isDesktop !== isDesktopView) {
      isDesktopView = isDesktop;
      setMenuOpen(false, false);
    }
  }

  menuButton.addEventListener("click", () => {
    setMenuOpen(!isMenuOpen, false);
  });

  siteNav.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const navigationLink = event.target.closest("a[href^='#']");
    if (!navigationLink) {
      return;
    }

    const destination = document.querySelector(navigationLink.getAttribute("href"));
    setMenuOpen(false, false);

    if (!desktopNavigation.matches && destination) {
      const heading =
        destination.querySelector("h1, h2") ||
        (navigationLink.getAttribute("href") === "#top"
          ? document.querySelector("#hero-title")
          : null);
      if (heading instanceof HTMLElement) {
        heading.tabIndex = -1;
        window.setTimeout(() => {
          if (!desktopNavigation.matches && heading.isConnected) {
            heading.focus({ preventScroll: true });
          }
        }, 0);
      }
    }
  });

  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (
      isMenuOpen &&
      target instanceof Node &&
      !siteNav.contains(target) &&
      !menuButton.contains(target)
    ) {
      setMenuOpen(false, false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      event.preventDefault();
      setMenuOpen(false, true);
    }
  });

  desktopNavigation.addEventListener("change", syncMenuForLayout);
  window.addEventListener("resize", syncMenuForLayout);
}

const applicationForm = document.querySelector("#application-form");
const formFeedback = document.querySelector("#form-feedback");

if (applicationForm && formFeedback) {
  const fields = Array.from(applicationForm.querySelectorAll("input, textarea"));
  const formSubmitButton = applicationForm.querySelector('button[type="submit"]');

  if (formSubmitButton) {
    formSubmitButton.disabled = false;
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
      field.removeAttribute("aria-invalid");
      formFeedback.textContent = "";
    });
  });

  applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    fields.forEach((field) => {
      field.setCustomValidity("");

      if (!field.value.trim()) {
        field.setCustomValidity("Please complete this field using fictional details.");
      } else if (field.type === "email" && !field.validity.valid) {
        field.setCustomValidity("Enter a valid example email address.");
      }

      if (field.validity.valid) {
        field.removeAttribute("aria-invalid");
      } else {
        field.setAttribute("aria-invalid", "true");
      }
    });

    if (!applicationForm.reportValidity()) {
      formFeedback.textContent =
        "Please review the highlighted fields. No information has been sent or saved.";
      return;
    }

    applicationForm.reset();
    formFeedback.textContent =
      "Demo check complete. No application was sent or saved; this form does not collect applicant information.";
  });
}