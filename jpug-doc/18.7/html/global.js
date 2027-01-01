(() => {
  "use strict";

  const storageKey = "jpug-doc-original-visible";
  const toggle = document.getElementById("original-toggle");

  if (!toggle) {
    return;
  }

  const saved = localStorage.getItem(storageKey);
  if (saved !== null) {
    toggle.checked = saved === "true";
  }

  const updateVisibility = () => {
    document.documentElement.classList.toggle("original-hidden", !toggle.checked);
    localStorage.setItem(storageKey, String(toggle.checked));
  };

  toggle.addEventListener("change", updateVisibility);
  updateVisibility();
})();
