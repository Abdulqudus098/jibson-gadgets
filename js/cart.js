/* =========================================================
   Jibson — Persistent Cart & Slide-Out Drawer
   Works across index.html, shop.html, product.html & profile.html.
   Stores items in localStorage and generates a clean itemized
   WhatsApp order message for multi-item checkout.
   ========================================================= */
(() => {
  const STORAGE_KEY = "jibson_cart_v1";
  const fmt = (n) => `₦${Number(n || 0).toLocaleString()}`;

  function readCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  function buildMultiItemWhatsAppUrl(items, fulfillment) {
    const profile = window.getJibsonProfile ? window.getJibsonProfile() : {};
    const subtotal = items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
    const lines = [
      "Hello Jibson, I would like to order the following items:",
      "",
      ...items.map(
        (it, idx) =>
          `${idx + 1}. ${it.name}${it.variant ? ` (${it.variant})` : ""} × ${it.qty} — ${fmt(
            Number(it.price) * Number(it.qty)
          )}`
      ),
      "",
      `• Total: ${fmt(subtotal)}`,
      fulfillment ? `• Delivery / Pickup: ${fulfillment}` : null,
      profile.name ? `• Customer: ${profile.name}` : null,
      profile.address ? `• Address: ${profile.address}` : null,
      "",
      "Please confirm availability and how to complete payment.",
    ].filter(Boolean);

    const num = window.JIBSON_WHATSAPP_NUMBER || "2348107708994";
    return `https://wa.me/${num}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  // Inject drawer DOM once
  const backdrop = document.createElement("div");
  backdrop.className = "cart-backdrop";
  backdrop.id = "cart-backdrop";
  backdrop.hidden = true;

  const drawer = document.createElement("aside");
  drawer.className = "cart-drawer";
  drawer.id = "cart-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-labelledby", "cart-drawer-title");
  drawer.hidden = true;
  drawer.innerHTML = `
    <div class="cart-drawer-head">
      <div>
        <h2 id="cart-drawer-title">Your cart</h2>
        <span class="cart-drawer-sub" id="cart-drawer-count">0 items</span>
      </div>
      <button type="button" class="cart-close-btn" id="cart-close-btn" aria-label="Close cart">&times;</button>
    </div>

    <div class="cart-drawer-body" id="cart-drawer-body"></div>

    <div class="cart-drawer-foot" id="cart-drawer-foot">
      <label class="cart-fulfillment-field">
        <span>Delivery or pickup</span>
        <select id="cart-fulfillment-select">
          <option value="Same-day Ibadan delivery">Same-day Ibadan delivery</option>
          <option value="Store pickup (Olaiya Complex, Ibadan)">Store pickup (Olaiya Complex, Ibadan)</option>
          <option value="Nationwide tracked waybill">Nationwide tracked waybill</option>
        </select>
      </label>

      <div class="cart-subtotal-row">
        <span>Estimated total</span>
        <strong id="cart-subtotal">₦0</strong>
      </div>

      <a
        id="cart-whatsapp-checkout"
        class="button button-whatsapp cart-wa-btn"
        href="#"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L4 20.5l1.2-4a8.5 8.5 0 1 1 15.3-4.7Z" />
          <path d="M9.5 9.2c.2-.4.5-.4.8-.4h.6c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .5.4.8 1.2 1.5 2 1.9.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.6c0 .3 0 .6-.4.8-.6.4-1.5.6-2.7.2-1.8-.6-3.7-2.4-4.3-4.2-.4-1.2-.2-2.1.2-2.7Z" />
        </svg>
        <span>Order all on WhatsApp</span>
      </a>

      <div class="cart-foot-links">
        <a href="shop.html" class="cart-continue-link">Continue shopping</a>
        <button type="button" class="cart-clear-btn" id="cart-clear-btn">Clear cart</button>
      </div>
    </div>
  `;

  document.body.append(backdrop, drawer);

  const bodyEl = drawer.querySelector("#cart-drawer-body");
  const footEl = drawer.querySelector("#cart-drawer-foot");
  const countLabel = drawer.querySelector("#cart-drawer-count");
  const subtotalEl = drawer.querySelector("#cart-subtotal");
  const waBtn = drawer.querySelector("#cart-whatsapp-checkout");
  const fulfillmentSelect = drawer.querySelector("#cart-fulfillment-select");
  const closeBtn = drawer.querySelector("#cart-close-btn");
  const clearBtn = drawer.querySelector("#cart-clear-btn");

  // Sync default fulfillment from profile if saved
  const savedProfile = window.getJibsonProfile ? window.getJibsonProfile() : {};
  if (savedProfile.fulfillment && fulfillmentSelect) {
    fulfillmentSelect.value = savedProfile.fulfillment;
  }

  function updateHeaderBadges(totalQty) {
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = String(totalQty);
      el.hidden = totalQty === 0;
    });
    document.querySelectorAll(".cart-button").forEach((btn) => {
      btn.setAttribute(
        "aria-label",
        totalQty > 0 ? `Open cart, ${totalQty} item${totalQty === 1 ? "" : "s"}` : "Open cart"
      );
    });
  }

  function render() {
    const items = readCart();
    const totalQty = items.reduce((sum, it) => sum + Number(it.qty || 1), 0);
    const subtotal = items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.qty || 1), 0);

    updateHeaderBadges(totalQty);
    if (countLabel) countLabel.textContent = `${totalQty} item${totalQty === 1 ? "" : "s"}`;
    if (subtotalEl) subtotalEl.textContent = fmt(subtotal);

    if (!items.length) {
      if (footEl) footEl.hidden = true;
      bodyEl.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          </div>
          <h3>Your cart is empty</h3>
          <p>Add phones, cases, chargers, audio or gaming gear and order everything in one WhatsApp message.</p>
          <a class="button button-primary" href="shop.html">
            Browse catalog
            <span class="button-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
          </a>
        </div>
      `;
      return;
    }

    if (footEl) footEl.hidden = false;
    bodyEl.innerHTML = `
      <ul class="cart-items-list">
        ${items
          .map(
            (it) => `
          <li class="cart-item" data-key="${encodeURIComponent(it.key)}">
            <a class="cart-item-thumb" href="product.html?id=${encodeURIComponent(it.id)}">
              <img src="${it.image}" alt="" />
            </a>
            <div class="cart-item-info">
              <a class="cart-item-name" href="product.html?id=${encodeURIComponent(it.id)}">${it.name}</a>
              ${it.variant ? `<span class="cart-item-variant">${it.variant}</span>` : ""}
              <strong class="cart-item-price">${fmt(Number(it.price) * Number(it.qty))}</strong>
              <div class="cart-item-controls">
                <div class="qty-stepper" aria-label="Quantity for ${it.name}">
                  <button type="button" data-qty-delta="-1" aria-label="Decrease quantity">−</button>
                  <span>${it.qty}</span>
                  <button type="button" data-qty-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-remove-item>Remove</button>
              </div>
            </div>
          </li>
        `
          )
          .join("")}
      </ul>
    `;

    if (waBtn) {
      waBtn.href = buildMultiItemWhatsAppUrl(items, fulfillmentSelect?.value);
    }
  }

  function open() {
    render();
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function close() {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!drawer.classList.contains("is-open")) {
        backdrop.hidden = true;
        drawer.hidden = true;
      }
    }, 240);
  }

  function add(item, { openDrawer = false } = {}) {
    const items = readCart();
    const key = `${item.id}::${item.variant || ""}`;
    const existing = items.find((x) => x.key === key);
    if (existing) {
      existing.qty += Number(item.qty || 1);
    } else {
      items.unshift({
        key,
        id: item.id,
        sku: item.sku || "",
        name: item.name,
        variant: item.variant || "",
        price: Number(item.price || 0),
        image: item.image || "assets/products/prod-iphone.jpg",
        qty: Number(item.qty || 1),
      });
    }
    saveCart(items);
    render();
    if (openDrawer) open();
  }

  function updateQty(key, delta) {
    const items = readCart();
    const idx = items.findIndex((x) => x.key === key);
    if (idx === -1) return;
    items[idx].qty += delta;
    if (items[idx].qty <= 0) items.splice(idx, 1);
    saveCart(items);
    render();
  }

  function remove(key) {
    saveCart(readCart().filter((x) => x.key !== key));
    render();
  }

  function clear() {
    saveCart([]);
    render();
  }

  // Event listeners
  document.addEventListener("click", (e) => {
    if (e.target.closest(".cart-button")) {
      e.preventDefault();
      open();
    }
  });

  backdrop.addEventListener("click", close);
  closeBtn?.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
  });

  bodyEl.addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item");
    if (!row) return;
    const key = decodeURIComponent(row.dataset.key || "");
    const deltaBtn = e.target.closest("[data-qty-delta]");
    if (deltaBtn) {
      updateQty(key, Number(deltaBtn.dataset.qtyDelta));
      return;
    }
    if (e.target.closest("[data-remove-item]")) {
      remove(key);
    }
  });

  fulfillmentSelect?.addEventListener("change", () => {
    const items = readCart();
    if (waBtn && items.length) {
      waBtn.href = buildMultiItemWhatsAppUrl(items, fulfillmentSelect.value);
    }
  });

  clearBtn?.addEventListener("click", clear);

  waBtn?.addEventListener("click", () => {
    const items = readCart();
    if (!items.length) return;
    const subtotal = items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
    window.recordJibsonOrderInquiry?.({
      productId: items[0].id,
      productName:
        items.length === 1 ? items[0].name : `${items[0].name} + ${items.length - 1} more`,
      sku: items.map((i) => i.sku).filter(Boolean).join(", ") || "JIB-CART",
      variant: items.map((i) => `${i.name} ×${i.qty}`).join(" · "),
      price: subtotal,
      fulfillment: fulfillmentSelect?.value || "",
      image: items[0].image,
      whatsappUrl: waBtn.href,
    });
  });

  window.jibsonCart = {
    get: readCart,
    add,
    updateQty,
    remove,
    clear,
    open,
    close,
    render,
  };

  render();
})();
