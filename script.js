function toggleUnitSelectors(clickedRadioElement) {
  document.querySelectorAll(".unit-selectors").forEach((selectorDiv) => {
    selectorDiv.classList.add("hidden");
  });
  document.querySelectorAll(".plan-popular-tag").forEach((tagDiv) => {
    tagDiv.classList.add("hidden");
  });
  document.querySelectorAll(".plan-card").forEach((card) => {
    card.classList.remove("selected");
  });

  const targetId = clickedRadioElement.getAttribute("data-target");
  const targetSelectorsDiv = document.getElementById(targetId);

  if (clickedRadioElement.checked && targetSelectorsDiv) {
    targetSelectorsDiv.classList.remove("hidden");
  }

  const tagTargetId = clickedRadioElement.getAttribute(
    "data-popular-tag-target"
  );
  const targetTagDiv = document.getElementById(tagTargetId);
  if (targetTagDiv) {
    targetTagDiv.classList.remove("hidden");
  }

  const parentLabel = clickedRadioElement.closest(".plan-card");
  if (parentLabel) {
    parentLabel.classList.add("selected");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".unit-selectors").forEach((div) => {
    div.classList.add("hidden");
  });
  document.querySelectorAll(".plan-popular-tag").forEach((div) => {
    div.classList.add("hidden");
  });
});
