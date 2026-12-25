/* =====================================================================
   EDIT YOUR DIGITAL PDF PRODUCTS HERE
   Keep all product data inside this single array for easy updates.
   - category: "aicoder" (AI/ML/Coding tab) or "english" (Spoken English tab)
   - price: Price in Indian Rupees (number)
   - originalPrice: Optional higher price for strike-through display
   - url: Your Superprofile or Instamojo checkout link (opens in new tab)
   ===================================================================== */
const PRODUCTS = [
  // ---------- AI Coder Tab (AI, ML & Coding) ----------
  {
    id: "python-ai-blueprint",
    category: "aicoder",
    title: "Python for AI Blueprint",
    description:
      "Go from Python basics to building your first AI scripts with clean code examples, NumPy patterns, and mini-projects.",
    price: 299,
    originalPrice: 599,
    pages: "84 pages",
    level: "Beginner",
    tag: "Bestseller",
    image: "assets/cover-python-ai.jpg",
    url: "https://superprofile.bio/your-link-python-ai",
  },
  {
    id: "ml-visual-handbook",
    category: "aicoder",
    title: "Machine Learning Visual Handbook",
    description:
      "Regression, classification, decision trees, and neural networks explained visually without overwhelming math.",
    price: 349,
    originalPrice: 699,
    pages: "112 pages",
    level: "Beginner–Interm.",
    tag: "PDF Guide",
    image: "assets/cover-ml-guide.jpg",
    url: "https://instamojo.com/your-link-ml-handbook",
  },
  {
    id: "prompt-eng-playbook",
    category: "aicoder",
    title: "Prompt Engineering for Coders",
    description:
      "100+ battle-tested prompts to debug faster, design APIs, refactor legacy code, and automate daily dev workflows.",
    price: 199,
    originalPrice: 399,
    pages: "62 pages",
    level: "All Levels",
    tag: "New Release",
    image: "assets/cover-prompt-eng.jpg",
    url: "https://superprofile.bio/your-link-prompt-playbook",
  },

  // ---------- Spoken English Tab ----------
  {
    id: "speak-english-naturally",
    category: "english",
    title: "Speak English Naturally in 30 Days",
    description:
      "A practical daily speaking routine with real-life dialogues, common mistakes to drop, and confidence exercises.",
    price: 249,
    originalPrice: 499,
    pages: "90 pages",
    level: "Beginner",
    tag: "Popular",
    image: "assets/cover-spoken-english.jpg",
    url: "https://superprofile.bio/your-link-spoken-english",
  },
  {
    id: "interview-english-kit",
    category: "english",
    title: "Interview & Office English Kit",
    description:
      "Ready-to-use scripts for introductions, HR questions, standups, client calls, and polite workplace emails.",
    price: 299,
    originalPrice: 549,
    pages: "76 pages",
    level: "Career Ready",
    tag: "PDF Guide",
    image: "assets/cover-interview-english.svg",
    url: "https://instamojo.com/your-link-interview-english",
  },
  {
    id: "daily-vocabulary-pack",
    category: "english",
    title: "500 Power Phrases for Daily Talk",
    description:
      "Natural idioms, sentence starters, and smart alternatives to basic words so you sound fluent in every conversation.",
    price: 149,
    originalPrice: 299,
    pages: "58 pages",
    level: "All Levels",
    tag: "Quick Read",
    image: "assets/cover-vocab-builder.jpg",
    url: "https://superprofile.bio/your-link-power-phrases",
  },
];

/* Track metadata shown above the grid when switching tabs */
const TRACK_INFO = {
  aicoder: {
    title: "AI, Machine Learning & Coding Guides",
    description:
      "Hands-on cheat sheets, visual explanations, and code-first handbooks built for students and developers.",
  },
  english: {
    title: "Spoken English & Fluency Guides",
    description:
      "Practical speaking routines, interview scripts, and natural phrases to help you communicate clearly every day.",
  },
};

/* =====================================================================
   App Logic (Theme Toggle, 2-Tab Dashboard, Card Renderer, Scroll Reveal)
   ===================================================================== */
(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeColorMeta = document.getElementById("themeColorMeta");
  const header = document.getElementById("siteHeader");
  const productsSection = document.getElementById("products");
  const productsGrid = document.getElementById("productsGrid");
  const trackBannerTitle = document.getElementById("trackBannerTitle");
  const trackBannerDesc = document.getElementById("trackBannerDesc");
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const jumpButtons = Array.from(document.querySelectorAll("[data-jump-tab]"));
  const yearSpan = document.getElementById("year");

  // Update footer year automatically
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Format rupee prices cleanly (e.g., ₹299)
  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Escape HTML to safely render product strings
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

  // ---------- Tab Counts & Product Rendering ----------
  function updateCounts() {
    const aiCount = PRODUCTS.filter((p) => p.category === "aicoder").length;
    const enCount = PRODUCTS.filter((p) => p.category === "english").length;
    const aiEl = document.getElementById("count-aicoder");
    const enEl = document.getElementById("count-english");
    if (aiEl) aiEl.textContent = aiCount;
    if (enEl) enEl.textContent = enCount;
  }

  function renderProducts(category) {
    if (!productsGrid) return;
    const items = PRODUCTS.filter((product) => product.category === category);

    productsGrid.innerHTML = items
      .map(
        (item) => `
        <article class="product-card">
          <div class="product-cover">
            <img
              src="${escapeHTML(item.image)}"
              alt="${escapeHTML(item.title)} PDF guide cover"
              loading="lazy"
              width="800"
              height="600"
            />
            <span class="product-tag">${escapeHTML(item.tag || "PDF Guide")}</span>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${escapeHTML(item.level || "All Levels")}</span>
              <span>${escapeHTML(item.pages || "PDF")}</span>
            </div>
            <h3 class="product-title">${escapeHTML(item.title)}</h3>
            <p class="product-desc">${escapeHTML(item.description)}</p>
            <div class="product-footer">
              <div class="product-price" aria-label="Price ${formatINR(item.price)}">
                <span class="price-current">${formatINR(item.price)}</span>
                ${
                  item.originalPrice && item.originalPrice > item.price
                    ? `<span class="price-original">${formatINR(item.originalPrice)}</span>`
                    : ""
                }
              </div>
              <a
                href="${escapeHTML(item.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-buy"
                aria-label="Buy ${escapeHTML(item.title)} for ${formatINR(item.price)}"
              >
                Buy Now
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10"></path>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function switchTab(category, { focus = false } = {}) {
    if (!TRACK_INFO[category]) return;

    productsSection.setAttribute("data-active-tab", category);
    productsGrid.setAttribute("aria-labelledby", `tab-${category}`);

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === category;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      btn.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (isSelected && focus) {
        btn.focus();
      }
    });

    const info = TRACK_INFO[category];
    if (trackBannerTitle) trackBannerTitle.textContent = info.title;
    if (trackBannerDesc) trackBannerDesc.textContent = info.description;

    renderProducts(category);
  }

  tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));

    // Keyboard navigation (Left/Right arrow keys)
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

  // Hero dual-track quick-jump cards
  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.jumpTab;
      switchTab(targetTab);
      productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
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

  // ---------- Scroll Reveal ----------
  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Preload all cover images for instant tab switching
  PRODUCTS.forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });

  // Initialize
  initTheme();
  updateCounts();
  switchTab("aicoder");
  initReveal();
})();
