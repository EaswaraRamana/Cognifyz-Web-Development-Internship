// Toggle the extra trip details and keep the button state accessible to assistive technology.
const exploreButton = document.querySelector("#explore-button");
const destinationDetails = document.querySelector("#destination-details");
const buttonLabel = exploreButton.querySelector(".button-label");

exploreButton.addEventListener("click", () => {
  const isExpanded = exploreButton.getAttribute("aria-expanded") === "true";

  exploreButton.setAttribute("aria-expanded", String(!isExpanded));
  destinationDetails.hidden = isExpanded;
  buttonLabel.textContent = isExpanded ? "Explore more" : "Show less";
});

const shareButton = document.querySelector("#share-button");
const saveButton = document.querySelector("#save-button");
const actionStatus = document.querySelector("#action-status");

// Keep the save control's visual and accessible states in sync.
saveButton.addEventListener("click", () => {
  const isSaved = saveButton.getAttribute("aria-pressed") === "true";
  saveButton.setAttribute("aria-pressed", String(!isSaved));
  saveButton.setAttribute("aria-label", isSaved ? "Save Munnar" : "Remove Munnar from saved destinations");
  actionStatus.textContent = isSaved ? "Munnar removed from saved destinations." : "Munnar saved.";
});

// Use the native share sheet where available, with a copy-link fallback.
shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "Explore Munnar",
    text: "Discover tea plantations and peaceful mountain landscapes in Munnar, Kerala.",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        actionStatus.textContent = "Sharing is unavailable right now. You can copy this page address instead.";
      }
    }
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(shareData.url);
      actionStatus.textContent = "Page link copied to clipboard.";
    } catch {
      actionStatus.textContent = "Copy this page address to share the destination.";
    }
    return;
  }

  actionStatus.textContent = "Copy this page address to share the destination.";
});