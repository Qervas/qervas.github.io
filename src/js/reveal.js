/* Scroll reveal with stagger, reduced-motion, and a safety net. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const auto = document.querySelectorAll(
    ".feed-section-label, .project-item, .project-article, .entry, .home-journal-compact, .render-tile"
  );
  auto.forEach(function (el, i) {
    el.classList.add("reveal");
    if (!el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", Math.min(i % 6, 5) * 55 + "ms");
    }
  });

  const revs = Array.from(document.querySelectorAll(".reveal"));
  function revealNow(el) {
    el.classList.add("is-in");
  }
  if (reduce || !("IntersectionObserver" in window)) {
    revs.forEach(revealNow);
    return;
  }
  const rio = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealNow(entry.target);
          rio.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  revs.forEach(function (el) {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.94 && r.bottom > 0) revealNow(el);
    else rio.observe(el);
  });
  setTimeout(function () {
    revs.forEach(revealNow);
  }, 2200);
})();
