/* ==========================================================================
   EXPO SALON — GALLERY FILTERING & LIGHTBOX SYSTEM (gallery.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initGalleryPage();
});

function initGalleryPage() {
  const grid = document.getElementById("galleryGrid");
  const filterBar = document.getElementById("galleryFilterBar");
  const lightbox = document.getElementById("galleryLightbox");

  if (!grid || typeof EXPO_DATA === "undefined") return;

  let currentItems = [...EXPO_DATA.gallery];
  let activeIndex = 0;

  function renderGallery(category) {
    currentItems =
      category === "all"
        ? [...EXPO_DATA.gallery]
        : EXPO_DATA.gallery.filter((item) => item.category === category);

    grid.innerHTML = currentItems
      .map(
        (item, idx) => `
        <figure class="gallery-card" data-index="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <figcaption class="gallery-card-caption">
            <span class="gallery-card-cat">${item.categoryLabel}</span>
            <h3 class="gallery-card-title">${item.title}</h3>
          </figcaption>
        </figure>
      `
      )
      .join("");

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      const idx = parseInt(card.dataset.index, 10);
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });
  }

  if (filterBar) {
    const btns = filterBar.querySelectorAll(".filter-btn");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.dataset.filter || "all");
      });
    });
  }

  function updateLightboxView() {
    if (!lightbox || !currentItems.length) return;
    const item = currentItems[activeIndex];
    const imgEl = document.getElementById("lbImage");
    const catEl = document.getElementById("lbCategory");
    const titleEl = document.getElementById("lbTitle");
    const countEl = document.getElementById("lbCounter");

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.title;
    }
    if (catEl) catEl.textContent = item.categoryLabel;
    if (titleEl) titleEl.textContent = item.title;
    if (countEl) countEl.textContent = `${activeIndex + 1} / ${currentItems.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    activeIndex = index;
    updateLightboxView();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    if (!currentItems.length) return;
    activeIndex = (activeIndex + 1) % currentItems.length;
    updateLightboxView();
  }

  function showPrev() {
    if (!currentItems.length) return;
    activeIndex = (activeIndex - 1 + currentItems.length) % currentItems.length;
    updateLightboxView();
  }

  if (lightbox) {
    const prevBtn = document.getElementById("lbPrevBtn");
    const nextBtn = document.getElementById("lbNextBtn");
    const closeBtns = lightbox.querySelectorAll(".js-lb-close");

    if (prevBtn) prevBtn.addEventListener("click", showPrev);
    if (nextBtn) nextBtn.addEventListener("click", showNext);
    closeBtns.forEach((b) => b.addEventListener("click", closeLightbox));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    });
  }

  renderGallery("all");
}
