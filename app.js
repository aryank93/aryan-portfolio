/* =====================================================================
   EDIT YOUR FEATURED BANNERS HERE
   Keep all banners inside this single array for easy updates.
   - category: "tech" (AI & Tech tab, default) or "english" (English tab)
   - accent: "teal" or "amber"
   Each banner is fully tappable and opens its link in a new tab.
   ===================================================================== */
const BANNERS = [
  // ---------- AI & Tech Tab (Default) ----------
  {
    id: "all-products-store",
    category: "tech",
    label: "AI & Tech",
    title: "All Products, Visit My Store",
    url: "https://superprofile.bio/360learninghub",
    image: "assets/cover-python-ai.jpg",
    imageAlt: "Geometric illustration for All Products, Visit My Store",
    accent: "teal",
    cta: "Open Store",
  },

  // ---------- English Tab ----------
  {
    id: "english-flashcards-part-1",
    category: "english",
    label: "English",
    title: "10,000 English Flashcards, Part 1",
    url: "https://superprofile.bio/vp/HeyEnglish_FlashCards",
    image: "assets/cover-vocab-builder.jpg",
    imageAlt: "Colorful stacked flashcard illustration for 10,000 English Flashcards, Part 1",
    accent: "amber",
    cta: "Open Flashcards",
  },
];

/* =====================================================================
   App Logic (Theme Toggle, 2-Tab Switcher, Banner Renderer, Footer Year)
   ===================================================================== */
(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeColorMeta = document.getElementById("themeColorMeta");
  const header = document.getElementById("siteHeader");
  const bannersSection = document.getElementById("banners");
  const bannersGrid = document.getElementById("bannersGrid");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const escapeHTML = (str) =>
    String(str).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char]
    );

  // ---------- Theme Handling ----------
  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "light" ? "#FAF9F6" : "#0D1117"
      );
    }
    try {
      localStorage.setItem("aryan-theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("aryan-theme");
    } catch (_) {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      const prefersLight =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches;
      applyTheme(prefersLight ? "light" : "dark");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = html.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // ---------- Render Banner Cards by Tab ----------
  function renderBanners(category) {
    if (!bannersGrid) return;
    const items = BANNERS.filter((banner) => banner.category === category);

    bannersGrid.classList.toggle("is-single", items.length === 1);

    bannersGrid.innerHTML = items
      .map((banner) => {
        const accent = banner.accent === "amber" ? "amber" : "teal";
        return `
        <a
          href="${escapeHTML(banner.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="banner-card banner-card--${accent}"
          aria-label="${escapeHTML(banner.title)} (opens in a new tab)"
        >
          <div class="banner-media">
            <img
              src="${escapeHTML(banner.image)}"
              alt="${escapeHTML(banner.imageAlt || banner.title)}"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="banner-body">
            ${banner.label ? `<span class="banner-label">${escapeHTML(banner.label)}</span>` : ""}
            <h3 class="banner-title">${escapeHTML(banner.title)}</h3>
            <span class="banner-cta">
              ${escapeHTML(banner.cta || "Open")}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10"></path>
              </svg>
            </span>
          </div>
        </a>
      `;
      })
      .join("");
  }

  function switchTab(category, { focus = false } = {}) {
    if (category !== "tech" && category !== "english") return;

    bannersSection.setAttribute("data-active-tab", category);
    bannersGrid.setAttribute("aria-labelledby", `tab-${category}`);

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === category;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      btn.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (isSelected && focus) {
        btn.focus();
      }
    });

    renderBanners(category);
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));

    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const nextIndex =
          event.key === "ArrowRight"
            ? (index + 1) % tabButtons.length
            : (index - 1 + tabButtons.length) % tabButtons.length;
        switchTab(tabButtons[nextIndex].dataset.tab, { focus: true });
      }
    });
  });

  // ---------- Header Scroll Border ----------
  window.addEventListener(
    "scroll",
    () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Initialize (AI & Tech tab active by default)
  initTheme();
  switchTab("tech");
})();
