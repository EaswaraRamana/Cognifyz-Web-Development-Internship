"use strict";

const slideshow = document.querySelector("#slideshow");

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll(".slide"));
  const indicators = Array.from(slideshow.querySelectorAll(".slide-indicator"));
  const counter = slideshow.querySelector("#current-slide-number");
  const progress = slideshow.querySelector("#slide-progress");
  const playToggle = slideshow.querySelector(".play-toggle");
  const playLabel = playToggle.querySelector(".play-label");
  const previousButton = slideshow.querySelector(".previous-control");
  const nextButton = slideshow.querySelector(".next-control");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  const intervalDuration = 5000;
  let currentIndex = 0;
  let advanceTimer = null;
  let isPlaying = !motionPreference.matches;
  let isHovered = false;
  let hasFocus = false;
  let touchStart = null;

  function isTemporarilyPaused() {
    return document.hidden || isHovered || hasFocus;
  }

  function clearAdvanceTimer() {
    if (advanceTimer !== null) {
      window.clearInterval(advanceTimer);
      advanceTimer = null;
    }
  }

  function restartProgress() {
    slideshow.classList.remove("is-progressing", "is-paused");
    void progress.offsetWidth;
    slideshow.classList.add("is-progressing");
  }

  function syncPlayback(resetProgress) {
    clearAdvanceTimer();

    if (resetProgress) {
      restartProgress();
    }

    if (isPlaying && !isTemporarilyPaused()) {
      if (!resetProgress) {
        restartProgress();
      }

      advanceTimer = window.setInterval(() => {
        showSlide(currentIndex + 1, false);
      }, intervalDuration);
      return;
    }

    slideshow.classList.add("is-paused");
  }

  function updatePlaybackControl() {
    playToggle.setAttribute("aria-pressed", String(isPlaying));
    playToggle.setAttribute(
      "aria-label",
      isPlaying ? "Pause automatic slideshow" : "Play automatic slideshow"
    );
    playLabel.textContent = isPlaying ? "Pause" : "Play";
  }

  function showSlide(requestedIndex, isManualNavigation) {
    currentIndex = (requestedIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      const isActive = index === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.toggleAttribute("inert", !isActive);
    });

    indicators.forEach((indicator, index) => {
      const isActive = index === currentIndex;
      indicator.classList.toggle("is-active", isActive);
      indicator.setAttribute("aria-pressed", String(isActive));
    });

    counter.textContent = String(currentIndex + 1).padStart(2, "0");

    if (isManualNavigation) {
      syncPlayback(true);
    } else {
      restartProgress();
    }
  }

  function navigateBy(offset) {
    showSlide(currentIndex + offset, true);
  }

  previousButton.addEventListener("click", () => navigateBy(-1));
  nextButton.addEventListener("click", () => navigateBy(1));

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      showSlide(Number(indicator.dataset.slideTo), true);
    });
  });

  playToggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    updatePlaybackControl();
    syncPlayback(true);
  });

  slideshow.addEventListener("mouseenter", () => {
    if (!isHovered) {
      isHovered = true;
      syncPlayback(false);
    }
  });

  slideshow.addEventListener("mouseleave", () => {
    if (isHovered) {
      isHovered = false;
      syncPlayback(true);
    }
  });

  slideshow.addEventListener("focusin", () => {
    if (!hasFocus) {
      hasFocus = true;
      syncPlayback(false);
    }
  });

  slideshow.addEventListener("focusout", (event) => {
    if (!slideshow.contains(event.relatedTarget) && hasFocus) {
      hasFocus = false;
      syncPlayback(true);
    }
  });

  document.addEventListener("visibilitychange", () => {
    syncPlayback(!document.hidden && isPlaying);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isEditingText =
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.matches("input, textarea, select, [role='textbox']"));

    if (
      isEditingText ||
      !slideshow.contains(document.activeElement) ||
      (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
    ) {
      return;
    }

    event.preventDefault();
    navigateBy(event.key === "ArrowRight" ? 1 : -1);
  });

  slideshow.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (
      event.pointerType !== "touch" ||
      (target instanceof Element && target.closest("button, a"))
    ) {
      touchStart = null;
      return;
    }

    touchStart = { x: event.clientX, y: event.clientY };
  });

  slideshow.addEventListener("pointerup", (event) => {
    if (touchStart === null) {
      return;
    }

    const deltaX = event.clientX - touchStart.x;
    const deltaY = event.clientY - touchStart.y;
    touchStart = null;

    if (Math.abs(deltaX) >= 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      navigateBy(deltaX < 0 ? 1 : -1);
    }
  });

  slideshow.addEventListener("pointercancel", () => {
    touchStart = null;
  });

  motionPreference.addEventListener("change", (event) => {
    if (event.matches && isPlaying) {
      isPlaying = false;
      updatePlaybackControl();
      syncPlayback(true);
    }
  });

  updatePlaybackControl();
  syncPlayback(false);
}
