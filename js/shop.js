/* =========================================================
   Jibson — Shop Listings Controller (shop.html)
   ========================================================= */
(() => {
  const catalog = window.JIBSON_CATALOG || [];
  const categories = window.JIBSON_CATEGORIES || [];
  const fmt = window.formatNaira || ((n) => `₦${Number(n).toLocaleString()}`);

  const grid = document.getElementById("shop-grid");
  const pillsEl = document.getElementById("shop-category-pills");
  const searchInput = document.getElementById("shop-search-input");
  const priceSelect = document.getElementById("shop-price-select");
  const stockSelect = document.getElementById("shop-stock-select");
  const sortSelect = document.getElementById("shop-sort-select");
  const titleEl = document.getElementById("shop-title");
  const countEl = document.getElementById("shop-count");
  const crumbEl = document.getElementById("breadcrumb-current");
  if (!grid || !pillsEl) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "all";
  let query = (params.get("q") || "").trim();
  let priceRange = params.get("price") || "all";
  let stockFilter = params.get("stock") || "all";
  let sortBy = params.get("sort") || "featured";

  // Map extra homepage chip slugs gracefully to known categories or search
  const aliasMap = {
    "screen-protectors": "cases",
    speakers: "audio",
    car: "charging",
  };
  if (aliasMap[activeCategory]) activeCategory = aliasMap[activeCategory];
  const validSlugs = new Set(categories.map((c) => c.slug));
  if (!validSlugs.has(activeCategory)) activeCategory = "all";

  if (searchInput && query) searchInput.value = query;
  if (priceSelect) priceSelect.value = priceRange;
  if (stockSelect) stockSelect.value = stockFilter;
  if (sortSelect) sortSelect.value = sortBy;

  function renderPills() {
    pillsEl.innerHTML = categories
      .map(
        (cat) => `
      <button
        type="button"
        role="tab"
        class="shop-pill ${cat.slug === activeCategory ? "is-active" : ""}"
        aria-selected="${cat.slug === activeCategory}"
        data-cat="${cat.slug}"
      >${cat.label}</button>
    `
      )
      .join("");
  }

  function updateUrl() {
    const next = new URLSearchParams();
    if (activeCategory !== "all") next.set("category", activeCategory);
    if (query) next.set("q", query);
    if (priceRange !== "all") next.set("price", priceRange);
    if (stockFilter !== "all") next.set("stock", stockFilter);
    if (sortBy !== "featured") next.set("sort", sortBy);
    const qs = next.toString();
    history.replaceState(null, "", qs ? `shop.html?${qs}` : "shop.html");
  }

  function matchesPrice(price) {
    if (priceRange === "under-50k") return price < 50000;
    if (priceRange === "50k-200k") return price >= 50000 && price <= 200000;
    if (priceRange === "200k-1m") return price > 200000 && price <= 1000000;
    if (priceRange === "over-1m") return price > 1000000;
    return true;
  }

  function render() {
    let list = catalog.slice();

    if (activeCategory === "deals") {
      list = list.filter((p) => p.isDeal);
    } else if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (priceRange !== "all") {
      list = list.filter((p) => matchesPrice(p.price));
    }

    if (stockFilter !== "all") {
      list = list.filter((p) => p.availability === stockFilter);
    }

    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) =>
        `${p.name} ${p.brand} ${p.sku} ${p.model || ""} ${p.categoryLabel} ${p.shortSpec} ${p.description}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    const activeCatObj = categories.find((c) => c.slug === activeCategory);
    const heading = query
      ? `Results for “${query}”`
      : activeCatObj
        ? activeCatObj.label
        : "All products";
    if (titleEl) titleEl.textContent = heading;
    if (crumbEl) crumbEl.textContent = heading;
    if (countEl) countEl.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    document.title = `${heading} — Jibson`;

    if (!list.length) {
      const waAsk = `https://wa.me/${window.JIBSON_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Jibson, I'm looking for "${query || heading}". Do you currently have it in stock?`
      )}`;
      grid.innerHTML = `
        <div class="shop-empty">
          <h3>No exact match found</h3>
          <p>We update stock daily in Ibadan. Message us on WhatsApp to check if we have it in store or can source it for you.</p>
          <div class="shop-empty-actions">
            <button type="button" class="button button-ghost" id="clear-shop-filters">Show all products</button>
            <a class="button button-primary" href="${waAsk}" target="_blank" rel="noopener noreferrer">
              Ask Jibson on WhatsApp
              <span class="button-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
            </a>
          </div>
        </div>
      `;
      document.getElementById("clear-shop-filters")?.addEventListener("click", () => {
        activeCategory = "all";
        query = "";
        priceRange = "all";
        stockFilter = "all";
        sortBy = "featured";
        if (searchInput) searchInput.value = "";
        if (priceSelect) priceSelect.value = "all";
        if (stockSelect) stockSelect.value = "all";
        if (sortSelect) sortSelect.value = "featured";
        renderPills();
        updateUrl();
        render();
      });
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const stockLabel =
          p.availability === "low-stock"
            ? "Few left"
            : p.availability === "out-of-stock"
              ? "Out of stock"
              : "In stock";
        return `
          <article class="product-card">
            <a class="product-media" href="product.html?id=${encodeURIComponent(p.id)}">
              ${
                p.badge
                  ? `<span class="product-badge ${p.isDeal ? "is-offer" : ""}">${p.badge}</span>`
                  : ""
              }
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
            </a>
            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-cat">${p.categoryLabel}</span>
                <span class="stock-dot is-${p.availability}">${stockLabel}</span>
              </div>
              <h3><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3>
              <p class="product-spec">${p.shortSpec}</p>
              <div class="product-foot">
                <div class="product-price">
                  <strong>${fmt(p.price)}</strong>
                  ${p.compareAtPrice ? `<s>${fmt(p.compareAtPrice)}</s>` : ""}
                </div>
                <a class="view-details-btn" href="product.html?id=${encodeURIComponent(p.id)}">
                  Details <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  pillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderPills();
    updateUrl();
    render();
  });

  searchInput?.addEventListener("input", () => {
    query = searchInput.value.trim();
    updateUrl();
    render();
  });

  priceSelect?.addEventListener("change", () => {
    priceRange = priceSelect.value;
    updateUrl();
    render();
  });

  stockSelect?.addEventListener("change", () => {
    stockFilter = stockSelect.value;
    updateUrl();
    render();
  });

  sortSelect?.addEventListener("change", () => {
    sortBy = sortSelect.value;
    updateUrl();
    render();
  });

  renderPills();
  render();
})();
