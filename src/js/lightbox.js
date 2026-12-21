/* Fullscreen render viewer: click a still, then Esc / arrows / buttons. */

(() => {
  const dialog = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const caption = document.getElementById("lb-caption");
  const prevBtn = document.getElementById("lb-prev");
  const nextBtn = document.getElementById("lb-next");
  const closeBtn = document.getElementById("lb-close");
  if (!dialog || !img || typeof dialog.showModal !== "function") return;

  const selector = [
    ".project-item img",
    ".project-article-cover",
    ".project-article .posts-figure img",
    ".posts-article-body .posts-figure img",
  ].join(", ");

  const items = Array.from(document.querySelectorAll(selector)).filter((el) => {
    if (el.tagName !== "IMG") return false;
    if (el.closest(".lightbox")) return false;
    return Boolean(el.currentSrc || el.src);
  });

  if (!items.length) return;

  let index = 0;
  let lastFocus = null;

  function captionFor(el) {
    const figure = el.closest("figure");
    const figcaption = figure ? figure.querySelector("figcaption") : null;
    return el.dataset.caption || (figcaption ? figcaption.textContent : "") || el.alt || "";
  }

  function show(i) {
    index = (i + items.length) % items.length;
    const el = items[index];
    img.src = el.currentSrc || el.src;
    img.alt = el.alt || "";
    caption.textContent = captionFor(el);
    const many = items.length > 1;
    prevBtn.hidden = !many;
    nextBtn.hidden = !many;
  }

  function openAt(i) {
    lastFocus = document.activeElement;
    show(i);
    if (!dialog.open) dialog.showModal();
    dialog.classList.add("is-open");
    closeBtn.focus();
  }

  function close() {
    if (!dialog.open) return;
    dialog.close();
  }

  items.forEach((el, i) => {
    el.classList.add("is-inspectable");
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Inspect render: " + (el.alt || "image"));
    el.addEventListener("click", (event) => {
      event.preventDefault();
      openAt(i);
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openAt(i);
      }
    });
  });

  prevBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    show(index - 1);
  });
  nextBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    show(index + 1);
  });
  closeBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("close", () => {
    dialog.classList.remove("is-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });
})();
