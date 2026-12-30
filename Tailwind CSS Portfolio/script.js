(() => {
  "use strict";

  const yearEl = document.getElementById("year");
  if (yearEl) {
    const currentYear = String(new Date().getFullYear());
    yearEl.textContent = currentYear;
    yearEl.dateTime = currentYear;
  }
})();
