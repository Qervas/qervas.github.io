/* Studio chrome: scroll progress fallback, sticky header state, pointer sheen. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.getElementById("scroll-progress");
  const header = document.querySelector(".feed-top");

  function setProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.transform = "scaleX(" + ratio + ")";
  }

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  function progressNeedsScript() {
    return !CSS.supports("animation-timeline", "scroll()") || motionQuery.matches;
  }
  if (progress) {
    const syncProgress = function () {
      if (progressNeedsScript()) setProgress();
    };
    syncProgress();
    window.addEventListener("scroll", syncProgress, { passive: true });
    window.addEventListener("resize", syncProgress);
    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", syncProgress);
    }
  }

  if (header) {
    const syncHeader = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  if (reduce) return;

  document.querySelectorAll(".project-item, .project-article").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - rect.left + "px");
      card.style.setProperty("--my", event.clientY - rect.top + "px");
    });
  });
})();
