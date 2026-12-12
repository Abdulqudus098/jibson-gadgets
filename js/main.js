// Jibson — general UI behaviour
document.documentElement.classList.add("js");

// Interactive 3D tilt for the hero iPhone 17 Pro Max stage
(() => {
  const hero = document.querySelector(".hero");
  const visual = document.querySelector(".hero-visual");
  if (!hero || !visual) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    visual.style.setProperty("--tilt-x", `${(nx * 6).toFixed(2)}deg`);
    visual.style.setProperty("--tilt-y", `${(-ny * 4.5).toFixed(2)}deg`);
  });

  hero.addEventListener("pointerleave", () => {
    visual.style.setProperty("--tilt-x", "0deg");
    visual.style.setProperty("--tilt-y", "0deg");
  });
})();

// Scroll reveal
(() => {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        // stagger cards inside the grid
        const siblings = el.parentElement ? [...el.parentElement.children] : [];
        const index = el.classList.contains("category-card") ? siblings.indexOf(el) : 0;
        el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
        el.classList.add("is-visible");
        el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
})();

// Mobile menu
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
})();

// Quick Search drawer (shared across homepage, shop & product pages)
(() => {
  const trigger = document.querySelector(".search-trigger");
  const drawer = document.getElementById("search-bar");
  const input = document.getElementById("quick-search-input");
  const results = document.getElementById("quick-search-results");
  const closeBtn = drawer?.querySelector(".search-close");
  if (!trigger || !drawer || !input || !results) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) {
      input.focus();
      renderMatches(input.value);
    }
  };

  function renderMatches(raw) {
    const catalog = window.JIBSON_CATALOG || [];
    const q = raw.trim().toLowerCase();
    const matches = q
      ? catalog.filter((p) =>
          `${p.name} ${p.brand} ${p.sku || ""} ${p.model || ""} ${p.categoryLabel} ${p.shortSpec}`
            .toLowerCase()
            .includes(q)
        )
      : catalog.slice(0, 4);

    if (!matches.length) {
      results.innerHTML = `<p class="search-empty">No instant match for “${raw.trim()}”. Press Enter to search all or ask us on WhatsApp.</p>`;
      return;
    }

    const fmt = window.formatNaira || ((n) => `₦${Number(n).toLocaleString()}`);
    results.innerHTML = `
      <div class="search-results-head">
        <span>${q ? `${matches.length} matching product${matches.length === 1 ? "" : "s"}` : "Popular right now"}</span>
        <a href="shop.html${q ? `?q=${encodeURIComponent(raw.trim())}` : ""}">View all in shop →</a>
      </div>
      <div class="search-results-grid">
        ${matches
          .slice(0, 4)
          .map(
            (p) => `
          <a class="search-result-item" href="product.html?id=${encodeURIComponent(p.id)}">
            <img src="${p.image}" alt="" />
            <div>
              <strong>${p.name}</strong>
              <small>${p.categoryLabel} · ${fmt(p.price)}</small>
            </div>
          </a>
        `
          )
          .join("")}
      </div>
    `;
  }

  trigger.addEventListener("click", () => setOpen(drawer.hidden));
  closeBtn?.addEventListener("click", () => setOpen(false));
  input.addEventListener("input", () => renderMatches(input.value));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) setOpen(false);
  });
})();

// Promotions / New Arrivals (rendered from owner-curated js/promotions-data.js)
(() => {
  const data = window.JIBSON_PROMOTIONS;
  const offerSlot = document.getElementById("featured-offer-slot");
  const grid = document.getElementById("promotions-grid");
  const tabs = [...document.querySelectorAll(".promo-tab")];
  const toast = document.getElementById("cart-toast");
  const cartCountEl = document.querySelector(".cart-count");
  const cartBtn = document.querySelector(".cart-button");
  if (!data || !grid) return;

  const isValidPromo = (entry) => {
    if (!entry || !entry.enabled) return false;
    if (!entry.validUntil) return true;
    const expiry = new Date(`${entry.validUntil}T23:59:59`);
    return !Number.isNaN(expiry.getTime()) && Date.now() <= expiry.getTime();
  };

  const cur = data.currency || "₦";
  const fmt = (n) => `${cur}${Number(n).toLocaleString()}`;
  const enabledItems = (data.items || []).filter(isValidPromo);

  // Hide the "Current offers" tab if the owner has no active valid offers
  const hasOffers = enabledItems.some((item) => item.type === "offer");
  const offerTab = tabs.find((t) => t.dataset.filter === "offer");
  if (offerTab && !hasOffers) offerTab.hidden = true;

  // Render optional featured spotlight offer (only when enabled & not expired)
  const offer = data.featuredOffer;
  if (offerSlot && isValidPromo(offer)) {
    offerSlot.innerHTML = `
      <article class="offer-spotlight">
        <div class="offer-copy">
          <div class="offer-top-badges">
            <span class="offer-badge">${offer.badge}</span>
            ${offer.savingsLabel ? `<span class="offer-save">${offer.savingsLabel}</span>` : ""}
          </div>
          <h3>${offer.title}</h3>
          <p class="offer-desc">${offer.description}</p>
          <div class="offer-price-row">
            <span class="offer-price">${fmt(offer.price)}</span>
            ${offer.compareAtPrice ? `<span class="offer-compare">${fmt(offer.compareAtPrice)}</span>` : ""}
          </div>
          <div class="offer-actions">
            <button class="button button-lime" type="button" data-add-id="${offer.id}" data-add-name="${offer.title}">
              ${offer.ctaLabel || "Add to cart"}
              <span class="button-icon-dark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </button>
            <span class="offer-note">${offer.availabilityNote || ""}</span>
          </div>
        </div>
        <div class="offer-media">
          <img src="${offer.image}" alt="${offer.imageAlt || offer.title}" loading="lazy" />
        </div>
      </article>
    `;
  } else if (offerSlot) {
    offerSlot.hidden = true;
  }

  // Render product cards
  function renderGrid(filter = "all") {
    const list =
      filter === "all" ? enabledItems : enabledItems.filter((item) => item.type === filter);

    if (!list.length) {
      grid.innerHTML = `<p class="promo-empty">No items in this view right now — check back soon for new arrivals.</p>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (item) => `
      <article class="product-card">
        <a class="product-media" href="${item.href}">
          ${
            item.badge
              ? `<span class="product-badge ${item.type === "offer" ? "is-offer" : ""}">${item.badge}</span>`
              : ""
          }
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </a>
        <div class="product-body">
          <span class="product-cat">${item.category}</span>
          <h3><a href="${item.href}">${item.name}</a></h3>
          <p class="product-spec">${item.spec}</p>
          <div class="product-foot">
            <div class="product-price">
              <strong>${fmt(item.price)}</strong>
              ${item.compareAtPrice ? `<s>${fmt(item.compareAtPrice)}</s>` : ""}
            </div>
            <button
              class="add-btn"
              type="button"
              data-add-id="${item.id}"
              data-add-name="${item.name}"
              aria-label="Add ${item.name} to cart"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              <span>Add</span>
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  renderGrid("all");

  // Filter tabs
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderGrid(tab.dataset.filter);
    });
  });

  // Add to cart -> real cart store + slide-out drawer
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-name]");
    if (!btn) return;
    const id = btn.dataset.addId || "";
    const catalogMatch = (window.JIBSON_CATALOG || []).find((p) => p.id === id);
    const promoMatch =
      (data.featuredOffer && data.featuredOffer.id === id && data.featuredOffer) ||
      (data.items || []).find((p) => p.id === id);

    const item = catalogMatch
      ? {
          id: catalogMatch.id,
          sku: catalogMatch.sku,
          name: catalogMatch.name,
          variant: catalogMatch.variants?.[0]?.label || "",
          price: catalogMatch.price,
          image: catalogMatch.image,
        }
      : promoMatch
        ? {
            id: promoMatch.id,
            sku: promoMatch.id.toUpperCase(),
            name: promoMatch.title || promoMatch.name,
            variant: "",
            price: promoMatch.price,
            image: promoMatch.image,
          }
        : {
            id: btn.dataset.addName,
            sku: "",
            name: btn.dataset.addName,
            variant: "",
            price: 0,
            image: "assets/products/prod-iphone.jpg",
          };

    if (window.jibsonCart) {
      window.jibsonCart.add(item, { openDrawer: true });
    }
  });
})();

// Trust & customer proof (rendered from owner-verified js/trust-data.js)
(() => {
  const trust = window.JIBSON_TRUST;
  if (!trust) return;

  const scoreEl = document.querySelector("[data-trust-score]");
  const countEl = document.querySelector("[data-trust-count]");
  const sourceEl = document.querySelector("[data-trust-source]");
  if (trust.ratingSummary) {
    if (scoreEl) scoreEl.textContent = trust.ratingSummary.score;
    if (countEl) countEl.textContent = trust.ratingSummary.totalReviews;
    if (sourceEl) sourceEl.textContent = trust.ratingSummary.sourceLabel;
  }

  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid && Array.isArray(trust.reviews)) {
    const active = trust.reviews.filter((r) => r.enabled);
    reviewsGrid.innerHTML = active
      .map((r) => {
        const stars = "★".repeat(Math.max(1, Math.min(5, r.rating || 5)));
        const initial = (r.name || "J").trim().charAt(0).toUpperCase();
        return `
          <article class="review-card">
            <div class="review-top">
              <span class="stars" aria-label="${r.rating || 5} out of 5 stars">${stars}</span>
              <span class="review-channel">${r.channel}</span>
            </div>
            <blockquote>“${r.quote}”</blockquote>
            <div class="review-author">
              <span class="review-avatar" aria-hidden="true">${initial}</span>
              <div>
                <strong>${r.name}</strong>
                <small>${r.location} · ${r.item}</small>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const businessList = document.getElementById("business-details-list");
  if (businessList && Array.isArray(trust.businessDetails)) {
    businessList.innerHTML = trust.businessDetails
      .map(
        (item) => `
      <div class="business-item">
        <dt>${item.label}</dt>
        <dd>
          <strong>${item.value}</strong>
          <span>${item.note}</span>
        </dd>
      </div>
    `
      )
      .join("");
  }
})();

// Store Information (rendered from owner-editable js/store-data.js)
(() => {
  const store = window.JIBSON_STORE;
  const section = document.getElementById("store-info");
  const card = document.getElementById("store-details-card");
  const mapCol = document.getElementById("store-map-col");
  const toast = document.getElementById("cart-toast");
  if (!section || !store) return;

  if (!store.enabled) {
    section.hidden = true;
    return;
  }

  // Compute live open/closed status in WAT (UTC+1)
  const now = new Date();
  const watMs = now.getTime() + (now.getTimezoneOffset() + 60) * 60000;
  const wat = new Date(watMs);
  const todayNum = wat.getDay();
  const currentHour = wat.getHours() + wat.getMinutes() / 60;
  const todayRule = (store.hours || []).find((h) => h.dayNums.includes(todayNum));
  const isOpen =
    todayRule &&
    todayRule.openHour !== null &&
    currentHour >= todayRule.openHour &&
    currentHour < todayRule.closeHour;
  const statusText = isOpen
    ? `Open now · Closes ${todayRule.time.split("–")[1]?.trim() || ""}`
    : todayRule && todayRule.openHour !== null
      ? `Currently closed · ${todayRule.days} ${todayRule.time}`
      : "Closed today · Online orders open 24/7";

  if (card) {
    card.innerHTML = `
      <div class="store-status ${isOpen ? "is-open" : ""}">
        <span class="store-status-dot" aria-hidden="true"></span>
        <span>${statusText}</span>
      </div>

      <div class="store-block">
        <span class="store-label">Physical address</span>
        <h3>${store.storeName}</h3>
        <p class="store-address">${store.streetAddress}</p>
        <p class="store-landmark">${store.landmark}</p>
        <button class="copy-address-btn" type="button" id="copy-address-btn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy address
        </button>
      </div>

      <div class="store-block">
        <span class="store-label">Opening hours (WAT)</span>
        <ul class="hours-list">
          ${(store.hours || [])
            .map(
              (h) => `
            <li class="${h.dayNums.includes(todayNum) ? "is-today" : ""}">
              <span>${h.days}</span>
              <strong>${h.time}</strong>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>

      <div class="store-actions">
        <a class="button button-primary" href="${store.mapsUrl}" target="_blank" rel="noopener noreferrer">
          Get directions
          <span class="button-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </span>
        </a>
        <a class="button button-ghost" href="${store.whatsappHref}" target="_blank" rel="noopener noreferrer">
          WhatsApp store
        </a>
      </div>
    `;

    const copyBtn = document.getElementById("copy-address-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(store.streetAddress);
        } catch (_) {}
        if (toast) {
          toast.textContent = "Store address copied to clipboard";
          toast.classList.add("is-visible");
          setTimeout(() => toast.classList.remove("is-visible"), 2400);
        }
      });
    }
  }

  if (mapCol) {
    mapCol.innerHTML = `
      <div class="map-frame">
        <iframe
          title="Map showing ${store.storeName}"
          src="${store.mapsEmbedUrl}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
        <div class="map-pin-chip">
          <span class="map-pin-dot" aria-hidden="true"></span>
          <span><strong>${store.storeName}</strong><small>${store.streetAddress}</small></span>
        </div>
      </div>

      <div class="directions-card">
        <span class="store-label">Directions &amp; walk-in tips</span>
        <ul class="directions-list">
          ${(store.directions || [])
            .map(
              (d, i) => `
            <li>
              <span class="dir-num" aria-hidden="true">0${i + 1}</span>
              <div>
                <strong>${d.title}</strong>
                <p>${d.detail}</p>
              </div>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `;
  }
})();
