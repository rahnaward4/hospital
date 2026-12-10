/**
 * Rahnaward Hospital - Non-Destructive Title & Direction Helper
 * Does NOT remove or overwrite any existing elements or content.
 * Only ensures:
 * 1. Proper RTL/LTR alignment when switching between دری / پښتو / English.
 * 2. Headings/titles sit cleanly at the top of their related cards/sections.
 */
(function () {
  function syncDirectionAndTitles() {
    const html = document.documentElement;
    const bodyText = document.body.innerText || "";

    // Detect active language button if present
    const activeBtn = document.querySelector(".active");
    const activeLabel = activeBtn ? activeBtn.textContent.trim().toLowerCase() : "";

    if (activeLabel.includes("eng")) {
      html.setAttribute("dir", "ltr");
      html.setAttribute("lang", "en");
    } else if (activeLabel.includes("پښتو")) {
      html.setAttribute("dir", "rtl");
      html.setAttribute("lang", "ps");
    } else if (activeLabel.includes("دری") || /[؀-ۿ]/.test(bodyText)) {
      html.setAttribute("dir", "rtl");
      if (!html.getAttribute("lang")) html.setAttribute("lang", "fa");
    }

    // Ensure every card/section title sits cleanly above its description
    document.querySelectorAll("section, .card, .service-card, .doctor-card").forEach((box) => {
      const heading = box.querySelector("h1, h2, h3, h4");
      if (heading && box.firstElementChild !== heading) {
        // Only move heading to top if it isn't preceded by an icon/badge/image
        const first = box.firstElementChild;
        const isVisualBadge =
          first &&
          (first.tagName === "IMG" ||
            first.classList.contains("icon") ||
            first.classList.contains("badge") ||
            first.textContent.trim().length <= 4);
        if (!isVisualBadge) {
          box.insertBefore(heading, box.firstChild);
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", syncDirectionAndTitles);
  document.addEventListener("click", (e) => {
    if (e.target && e.target.tagName === "BUTTON") {
      setTimeout(syncDirectionAndTitles, 50);
    }
  });
})();
