/* =========================================================
   Jibson — Product Detail & WhatsApp Order Controller
   ========================================================= */
(() => {
  const catalog = window.JIBSON_CATALOG || [];
  const fmt = window.formatNaira || ((n) => `₦${Number(n).toLocaleString()}`);
  const root = document.getElementById("pdp-root");
  const relatedGrid = document.getElementById("related-grid");
  if (!root || !catalog.length) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = catalog.find((p) => p.id === id) || catalog[0];

  document.title = `${product.name} (${fmt(product.price)}) — Jibson`;

  // Dynamic SEO meta description, Open Graph & JSON-LD Product structured data
  const setMeta = (selector, attr, value) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      const [k, v] = attr;
      el.setAttribute(k, v);
      document.head.appendChild(el);
    }
    el.setAttribute("content", value);
  };
  const seoDesc = `${product.name} — ${fmt(product.price)} at Jibson Ibadan. ${product.shortSpec}. ${product.availabilityText}.`;
  setMeta('meta[name="description"]', ["name", "description"], seoDesc);
  setMeta('meta[property="og:title"]', ["property", "og:title"], `${product.name} — Jibson`);
  setMeta('meta[property="og:description"]', ["property", "og:description"], seoDesc);
  setMeta('meta[property="og:type"]', ["property", "og:type"], "product");
  setMeta('meta[property="og:image"]', ["property", "og:image"], product.image);

  const schemaAvail =
    product.availability === "out-of-stock"
      ? "https://schema.org/OutOfStock"
      : product.availability === "low-stock"
        ? "https://schema.org/LimitedAvailability"
        : "https://schema.org/InStock";

  let ld = document.getElementById("product-jsonld");
  if (!ld) {
    ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "product-jsonld";
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    image: product.image,
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.price,
      availability: schemaAvail,
      seller: { "@type": "Organization", name: "Jibson Gadgets & Accessories" },
    },
  });

  // Track privacy-safe product view
  if (typeof window.jibsonTrack === "function") {
    window.jibsonTrack("product_view", {
      id: product.id,
      sku: product.sku,
      category: product.category,
      price: product.price,
    });
  }

  let selectedVariant = (product.variants && product.variants[0]) || {
    label: "",
    price: product.price,
  };
  const savedProfile = window.getJibsonProfile ? window.getJibsonProfile() : {};
  const fulfillmentOptions = [
    "Same-day Ibadan delivery",
    "Store pickup (Olaiya Complex, Ibadan)",
    "Nationwide tracked waybill",
  ];
  let selectedFulfillment = fulfillmentOptions.includes(savedProfile.fulfillment)
    ? savedProfile.fulfillment
    : fulfillmentOptions[0];

  const savings =
    product.compareAtPrice && product.compareAtPrice > selectedVariant.price
      ? product.compareAtPrice - selectedVariant.price
      : 0;

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span aria-hidden="true">/</span>
      <a href="shop.html">Shop</a>
      <span aria-hidden="true">/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.categoryLabel}</a>
      <span aria-hidden="true">/</span>
      <span>${product.name}</span>
    </nav>

    <div class="pdp-grid">
      <!-- Left: Studio gallery + guarantees -->
      <div class="pdp-gallery-col">
        <div class="pdp-image-card">
          ${
            product.badge
              ? `<span class="product-badge ${product.isDeal ? "is-offer" : ""}">${product.badge}</span>`
              : ""
          }
          <img id="pdp-main-img" src="${selectedVariant.image || product.image}" alt="${product.name}" />
        </div>

        <ul class="pdp-guarantees">
          <li>
            <strong>100% genuine</strong>
            <span>Check serial / IMEI on delivery or pickup</span>
          </li>
          <li>
            <strong>12-month warranty</strong>
            <span>Official Jibson receipt issued</span>
          </li>
          <li>
            <strong>Ibadan pickup</strong>
            <span>Olaiya Shopping Complex</span>
          </li>
        </ul>
      </div>

      <!-- Right: Price, availability, options & Order on WhatsApp -->
      <div class="pdp-info-col">
        <div class="pdp-kicker-row">
          <span class="pdp-brand">${product.brand} · ${product.categoryLabel}</span>
          <span class="pdp-sku">Ref: ${product.sku}</span>
        </div>

        <h1 class="pdp-title">${product.name}</h1>
        <p class="pdp-desc">${product.description}</p>

        <div class="pdp-price-block">
          <strong class="pdp-price" id="pdp-price">${fmt(selectedVariant.price)}</strong>
          ${product.compareAtPrice ? `<s class="pdp-compare">${fmt(product.compareAtPrice)}</s>` : ""}
          ${savings > 0 ? `<span class="pdp-save">Save ${fmt(savings)}</span>` : ""}
        </div>

        <div class="pdp-availability is-${product.availability}">
          <span class="pdp-avail-dot" aria-hidden="true"></span>
          <span>${product.availabilityText}</span>
        </div>

        ${
          product.variants && product.variants.length > 0
            ? `
          <div class="pdp-option-group">
            <span class="pdp-option-label">Choose option</span>
            <div class="pdp-option-pills" id="pdp-variant-pills" role="radiogroup" aria-label="Product options">
              ${product.variants
                .map(
                  (v, i) => `
                <button
                  type="button"
                  role="radio"
                  class="pdp-option-pill ${i === 0 ? "is-active" : ""}"
                  aria-checked="${i === 0}"
                  data-variant-idx="${i}"
                >${
                  v.swatch
                    ? `<span class="option-swatch" style="background:${v.swatch}" aria-hidden="true"></span>`
                    : ""
                }<span>${v.label}</span></button>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        <div class="pdp-option-group">
          <span class="pdp-option-label">Delivery or store pickup</span>
          <div class="pdp-option-pills" id="pdp-fulfillment-pills" role="radiogroup" aria-label="Delivery method">
            ${fulfillmentOptions
              .map(
                (opt, i) => `
              <button
                type="button"
                role="radio"
                class="pdp-option-pill ${opt === selectedFulfillment ? "is-active" : ""}"
                aria-checked="${opt === selectedFulfillment}"
                data-fulfillment="${opt}"
              >${opt}</button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="pdp-cta-stack">
          <a
            id="whatsapp-order-btn"
            class="button button-whatsapp"
            href="#"
            data-product-id="${product.id}"
            data-product-sku="${product.sku}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L4 20.5l1.2-4a8.5 8.5 0 1 1 15.3-4.7Z" />
              <path d="M9.5 9.2c.2-.4.5-.4.8-.4h.6c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .5.4.8 1.2 1.5 2 1.9.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.6c0 .3 0 .6-.4.8-.6.4-1.5.6-2.7.2-1.8-.6-3.7-2.4-4.3-4.2-.4-1.2-.2-2.1.2-2.7Z" />
            </svg>
            <span>${product.availability === "out-of-stock" ? "Inquire / Pre-order on WhatsApp" : "Order on WhatsApp"}</span>
          </a>

          <button type="button" id="pdp-add-cart-btn" class="button button-ghost pdp-cart-btn">
            Add to cart
          </button>

          <button
            type="button"
            id="pdp-save-btn"
            class="button button-ghost pdp-save-btn ${
              window.getJibsonSavedIds?.().includes(product.id) ? "is-saved" : ""
            }"
            aria-pressed="${window.getJibsonSavedIds?.().includes(product.id) ? "true" : "false"}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.8-7.5-10.2A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.5 2.8c0 5.4-7.5 10.2-7.5 10.2Z" />
            </svg>
            <span>${window.getJibsonSavedIds?.().includes(product.id) ? "Saved" : "Save"}</span>
          </button>
        </div>

        <p class="pdp-whatsapp-note">
          Opens WhatsApp with a pre-filled message containing this product, option, and price so
          our team can confirm stock and complete your order right away.
        </p>
      </div>
    </div>

    <!-- Specifications & Box Contents -->
    <div class="pdp-details-grid">
      <section class="pdp-specs-card" aria-labelledby="specs-heading">
        <h2 id="specs-heading">Specifications</h2>
        <dl class="specs-list">
          ${(product.specs || [])
            .map(
              (s) => `
            <div class="spec-row">
              <dt>${s.label}</dt>
              <dd>${s.value}</dd>
            </div>
          `
            )
            .join("")}
        </dl>
      </section>

      <aside class="pdp-box-card" aria-labelledby="box-heading">
        <h2 id="box-heading">What's in the box</h2>
        <ul class="box-list">
          ${(product.inTheBox || []).map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <div class="pdp-store-callout">
          <strong>Prefer to inspect in person?</strong>
          <p>
            Visit us at Olaiya Shopping Complex, Behind Lagos Garage, along World Oil Filling
            Station, Ibadan.
          </p>
          <a class="text-link" href="index.html#store-info">Store hours &amp; directions →</a>
        </div>
      </aside>
    </div>
  `;

  const priceEl = document.getElementById("pdp-price");
  const waBtn = document.getElementById("whatsapp-order-btn");
  const mainImg = document.getElementById("pdp-main-img");

  function syncOrderLink(animateImage = false) {
    if (priceEl) priceEl.textContent = fmt(selectedVariant.price);

    if (mainImg) {
      const nextSrc = selectedVariant.image || product.image;
      const nextFilter = selectedVariant.filter || "none";
      const srcChanged = mainImg.getAttribute("src") !== nextSrc;

      if (animateImage && srcChanged) {
        mainImg.classList.add("is-switching");
        setTimeout(() => {
          mainImg.src = nextSrc;
          mainImg.style.filter = nextFilter;
          mainImg.alt = `${product.name} — ${selectedVariant.label}`;
          mainImg.onload = () => mainImg.classList.remove("is-switching");
          setTimeout(() => mainImg.classList.remove("is-switching"), 250);
        }, 120);
      } else {
        mainImg.src = nextSrc;
        mainImg.style.filter = nextFilter;
        mainImg.alt = selectedVariant.label
          ? `${product.name} — ${selectedVariant.label}`
          : product.name;
      }
    }

    if (waBtn && window.buildWhatsAppOrderUrl) {
      waBtn.href = window.buildWhatsAppOrderUrl({
        product,
        variantLabel: selectedVariant.label,
        price: selectedVariant.price,
        fulfillment: selectedFulfillment,
      });
    }
  }

  document.getElementById("pdp-variant-pills")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-variant-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.variantIdx);
    selectedVariant = product.variants[idx] || selectedVariant;
    btn.parentElement.querySelectorAll(".pdp-option-pill").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
    syncOrderLink(true);
  });

  document.getElementById("pdp-fulfillment-pills")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-fulfillment]");
    if (!btn) return;
    selectedFulfillment = btn.dataset.fulfillment;
    btn.parentElement.querySelectorAll(".pdp-option-pill").forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-checked", String(active));
    });
    syncOrderLink();

  // Add selected variant to cart & open slide-out cart drawer
  document.getElementById("pdp-add-cart-btn")?.addEventListener("click", () => {
    window.jibsonCart?.add(
      {
        id: product.id,
        sku: product.sku,
        name: product.name,
        variant: selectedVariant.label,
        price: selectedVariant.price,
        image: selectedVariant.image || product.image,
      },
      { openDrawer: true }
    );
  });

  // Save/unsave product to Profile wishlist
  const saveBtn = document.getElementById("pdp-save-btn");
  saveBtn?.addEventListener("click", () => {
    if (!window.toggleJibsonSaved) return;
    const saved = window.toggleJibsonSaved(product.id);
    saveBtn.classList.toggle("is-saved", saved);
    saveBtn.setAttribute("aria-pressed", String(saved));
    const span = saveBtn.querySelector("span");
    if (span) span.textContent = saved ? "Saved" : "Save";
  });

  // Record WhatsApp order inquiry into Profile history
  waBtn?.addEventListener("click", () => {
    window.recordJibsonOrderInquiry?.({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      variant: selectedVariant.label,
      price: selectedVariant.price,
      fulfillment: selectedFulfillment,
      image: selectedVariant.image || product.image,
      whatsappUrl: waBtn.href,
    });
  });
  });

  syncOrderLink();

  // Add selected variant to cart & open slide-out cart drawer
  document.getElementById("pdp-add-cart-btn")?.addEventListener("click", () => {
    window.jibsonCart?.add(
      {
        id: product.id,
        sku: product.sku,
        name: product.name,
        variant: selectedVariant.label,
        price: selectedVariant.price,
        image: selectedVariant.image || product.image,
      },
      { openDrawer: true }
    );
  });

  // Save/unsave product to Profile wishlist
  const saveBtn = document.getElementById("pdp-save-btn");
  saveBtn?.addEventListener("click", () => {
    if (!window.toggleJibsonSaved) return;
    const saved = window.toggleJibsonSaved(product.id);
    saveBtn.classList.toggle("is-saved", saved);
    saveBtn.setAttribute("aria-pressed", String(saved));
    const span = saveBtn.querySelector("span");
    if (span) span.textContent = saved ? "Saved" : "Save";
  });

  // Record WhatsApp order inquiry into Profile history
  waBtn?.addEventListener("click", () => {
    window.recordJibsonOrderInquiry?.({
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      variant: selectedVariant.label,
      price: selectedVariant.price,
      fulfillment: selectedFulfillment,
      image: selectedVariant.image || product.image,
      whatsappUrl: waBtn.href,
    });
  });

  // Render related products
  if (relatedGrid) {
    const others = catalog.filter((p) => p.id !== product.id);
    const sameCat = others.filter((p) => p.category === product.category);
    const rest = others.filter((p) => p.category !== product.category);
    const related = [...sameCat, ...rest].slice(0, 4);

    relatedGrid.innerHTML = related
      .map(
        (p) => `
      <article class="product-card">
        <a class="product-media" href="product.html?id=${encodeURIComponent(p.id)}">
          ${p.badge ? `<span class="product-badge ${p.isDeal ? "is-offer" : ""}">${p.badge}</span>` : ""}
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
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
    `
      )
      .join("");
  }
})();
