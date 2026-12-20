import { highlightSearchTerm, normalizeSearchText } from "./highlight-search-term.js?v=2";

document.addEventListener("DOMContentLoaded", function () {
  // actual bibsearch logic
  const filterItems = (query) => {
    const searchTerm = normalizeSearchText(query);
    document.querySelectorAll(".bibliography, .unloaded").forEach((element) => element.classList.remove("unloaded"));

    // highlight-search-term
    if (CSS.highlights) {
      const nonMatchingElements = highlightSearchTerm({ search: searchTerm, selector: ".bibliography > li" });
      if (nonMatchingElements == null) {
        return;
      }
      nonMatchingElements.forEach((element) => {
        element.classList.add("unloaded");
      });
    } else {
      // Simply add unloaded class to all non-matching items if Browser does not support CSS highlights
      document.querySelectorAll(".bibliography > li").forEach((element) => {
        if (!normalizeSearchText(element.textContent).includes(searchTerm)) {
          element.classList.add("unloaded");
        }
      });
    }

    document.querySelectorAll("h2.bibliography, h3.bibliography").forEach(function (element) {
      let iterator = element.nextElementSibling; // get the next group heading or bibliography list
      let hideFirstGroupingElement = true;
      // Stop at the next heading of the same or a higher level.
      while (iterator && iterator.tagName !== "H2" && (element.tagName !== "H3" || iterator.tagName !== "H3")) {
        if (iterator.tagName === "OL") {
          const ol = iterator;
          const unloadedSiblings = ol.querySelectorAll(":scope > li.unloaded");
          const totalSiblings = ol.querySelectorAll(":scope > li");

          if (unloadedSiblings.length === totalSiblings.length) {
            ol.previousElementSibling.classList.add("unloaded"); // Add the '.unloaded' class to the previous grouping element (e.g. year)
            ol.classList.add("unloaded"); // Add the '.unloaded' class to the OL itself
          } else {
            hideFirstGroupingElement = false; // there is at least some visible entry, don't hide the first grouping element
          }
        }
        iterator = iterator.nextElementSibling;
      }
      // Add unloaded class to first grouping element (e.g. year) if no item left in this group
      if (hideFirstGroupingElement) {
        element.classList.add("unloaded");
      }
    });

    document.querySelectorAll(".research-subject").forEach((section) => {
      section.classList.toggle("unloaded", !section.querySelector(".bibliography > li:not(.unloaded)"));
    });
  };

  const updateInputField = () => {
    clearTimeout(timeoutId);
    const hashValue = decodeURIComponent(window.location.hash.substring(1)); // Remove the '#' character
    const anchor = document.getElementById(hashValue);
    const isPublicationAnchor = anchor && anchor.closest(".publications");
    const searchTerm = isPublicationAnchor ? "" : hashValue;
    document.getElementById("bibsearch").value = searchTerm;
    filterItems(searchTerm);
    if (isPublicationAnchor) {
      anchor.scrollIntoView();
    }
  };

  // Sensitive search. Only start searching if there's been no input for 300 ms
  let timeoutId;
  document.getElementById("bibsearch").addEventListener("input", function () {
    clearTimeout(timeoutId); // Clear the previous timeout
    timeoutId = setTimeout(filterItems, 300, this.value);
  });

  document.querySelector('.research-tools a[href="#working-manuscripts"]')?.addEventListener("click", function () {
    if (this.hash === window.location.hash) updateInputField();
  });

  window.addEventListener("hashchange", updateInputField); // Update the filter when the hash changes

  updateInputField(); // Update filter when page loads
});
