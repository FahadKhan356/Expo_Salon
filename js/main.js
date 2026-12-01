/* ==========================================================================
   EXPO SALON — GLOBAL UI, HEADER, TOASTS & SHARED INTERACTIONS (main.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileNavigation();
  initHeroCarousel();
  updateHeaderAppointmentBadge();
  initContactFormIfPresent();
  initServicesFilterIfPresent();

  window.addEventListener("expo:appointments-updated", () => {
    updateHeaderAppointmentBadge();
  });
});

/* ── HERO PHOTO CAROUSEL ── */
function initHeroCarousel() {
  const carousel = document.getElementById("heroCarousel");
  const track = document.getElementById("heroCarouselTrack");
  if (!carousel || !track) return;

  const slides = track.querySelectorAll(".hero-carousel-slide");
  const dots = carousel.querySelectorAll(".hero-carousel-dot");
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");
  if (!slides.length) return;

  let currentIndex = 0;
  let autoTimer = null;
  let touchStartX = 0;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => goToSlide(currentIndex + 1), 4500);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.dataset.slide, 10);
      if (!Number.isNaN(idx)) {
        goToSlide(idx);
        startAutoPlay();
      }
    });
  });

  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  carousel.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      stopAutoPlay();
    },
    { passive: true }
  );

  carousel.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      startAutoPlay();
    },
    { passive: true }
  );

  startAutoPlay();
}

/* ── STICKY HEADER ── */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ── MOBILE HAMBURGER MENU ── */
function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggleBtn || !drawer) return;

  const closeMenu = () => {
    toggleBtn.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    toggleBtn.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeMenu();
    }
  });
}

/* ── HEADER APPOINTMENT COUNTER BADGE ── */
function updateHeaderAppointmentBadge() {
  const badges = document.querySelectorAll(".js-appt-count");
  if (!badges.length || typeof getStoredAppointments !== "function") return;

  const count = getStoredAppointments().length;
  badges.forEach((badge) => {
    badge.textContent = String(count);
    badge.style.display = count > 0 ? "inline-flex" : "none";
  });
}

/* ── TOAST NOTIFICATIONS ── */
function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✓</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 200ms ease";
    setTimeout(() => toast.remove(), 220);
  }, 3600);
}

/* ── SERVICES PAGE DYNAMIC RENDER & FILTERING (GROUPED BY SUBCATEGORY) ── */
function initServicesFilterIfPresent() {
  const container = document.getElementById("servicesPageContainer");
  const filterBar = document.getElementById("servicesFilterBar");
  if (!container || !filterBar || typeof EXPO_DATA === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("category") || "all";
  const highlightService = params.get("highlight") || "";

  function renderServicesList(activeCategory) {
    const categoriesToRender =
      activeCategory === "all"
        ? EXPO_DATA.serviceCategories
        : EXPO_DATA.serviceCategories.filter((c) => c.id === activeCategory);

    container.innerHTML = categoriesToRender
      .map((cat) => {
        const items = EXPO_DATA.services.filter((s) => s.categoryId === cat.id);
        const subNames = [...new Set(items.map((s) => s.subcategory))];

        const subgroupsHtml = subNames
          .map((subName) => {
            const subItems = items.filter((s) => s.subcategory === subName);
            const cardsHtml = subItems
              .map((svc) => {
                const isHighlighted = highlightService && svc.id.includes(highlightService);
                const priceDisplay = svc.priceLabel || `$${svc.price}`;
                const durDisplay = typeof formatDuration === "function" ? formatDuration(svc.duration) : `${svc.duration} min`;
                return `
                  <article class="service-item-card" id="service-${svc.id}" style="${isHighlighted ? "border-color: var(--text-primary); background-color: var(--bg-secondary);" : ""}">
                    <div class="service-item-top">
                      <div>
                        <h4 class="service-item-name">${svc.name}</h4>
                        <p class="service-item-desc">${svc.description}</p>
                      </div>
                      <div class="service-item-price-box">
                        <span class="service-item-price" style="${svc.priceVaries ? "font-size:1.15rem; color:var(--accent);" : ""}">${priceDisplay}</span>
                        ${svc.isStartingPrice ? `<span class="service-item-demo-lbl">Starting Price</span>` : ""}
                      </div>
                    </div>
                    <div class="service-item-bottom">
                      <span class="service-item-duration">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                          <circle cx="12" cy="12" r="9"></circle>
                          <path d="M12 7v5l3 2"></path>
                        </svg>
                        Duration: ${durDisplay}
                      </span>
                      <a href="booking.html?service=${encodeURIComponent(svc.id)}" class="btn btn-primary btn-sm">
                        Book This Service
                      </a>
                    </div>
                  </article>
                `;
              })
              .join("");

            return `
              <div style="margin-bottom: 2.25rem;">
                <h3 style="font-family:var(--font-body); font-size:0.82rem; font-weight:600; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent); margin-bottom:1rem; display:flex; align-items:center; gap:0.5rem;">
                  <span>${subName}</span>
                  <span style="color:var(--text-secondary); font-weight:400;">(${subItems.length})</span>
                </h3>
                <div class="service-items-grid">
                  ${cardsHtml}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <section class="service-category-block" id="cat-${cat.id}">
            <div class="service-category-head">
              <div>
                <span class="eyebrow">Category ${cat.code}</span>
                <h2>${cat.name}</h2>
              </div>
              <p>${cat.tagline}</p>
            </div>
            ${subgroupsHtml}
          </section>
        `;
      })
      .join("");
  }

  // Bind filter buttons
  const buttons = filterBar.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const cat = btn.dataset.category;
    if (cat === initialCat) {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderServicesList(cat);
    });
  });

  const validInitial = EXPO_DATA.serviceCategories.some((c) => c.id === initialCat)
    ? initialCat
    : "all";
  renderServicesList(validInitial);
}

/* ── CONTACT FORM VALIDATION & SUBMISSION ── */
function initContactFormIfPresent() {
  const form = document.getElementById("expoContactForm");
  if (!form) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");
  const successBox = document.getElementById("contactSuccessState");

  const setError = (input, errId, show) => {
    const errEl = document.getElementById(errId);
    if (input) input.classList.toggle("invalid", show);
    if (errEl) errEl.classList.toggle("visible", show);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    if (nameVal.length < 2) {
      setError(nameInput, "errContactName", true);
      valid = false;
    } else {
      setError(nameInput, "errContactName", false);
    }

    if (!emailRegex.test(emailVal)) {
      setError(emailInput, "errContactEmail", true);
      valid = false;
    } else {
      setError(emailInput, "errContactEmail", false);
    }

    if (subjectVal.length < 2) {
      setError(subjectInput, "errContactSubject", true);
      valid = false;
    } else {
      setError(subjectInput, "errContactSubject", false);
    }

    if (messageVal.length < 10) {
      setError(messageInput, "errContactMessage", true);
      valid = false;
    } else {
      setError(messageInput, "errContactMessage", false);
    }

    if (!valid) return;

    form.style.display = "none";
    if (successBox) {
      successBox.style.display = "block";
      const guestSpan = document.getElementById("contactSuccessName");
      if (guestSpan) guestSpan.textContent = nameVal;
    }
    showToast("Message received! Thank you for contacting Expo Salon.");
  });

  const resetBtn = document.getElementById("resetContactFormBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      form.style.display = "block";
      if (successBox) successBox.style.display = "none";
    });
  }
}
