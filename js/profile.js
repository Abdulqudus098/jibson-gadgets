/* =========================================================
   Jibson — Customer Profile Controller (profile.html)
   Manages saved delivery details, saved wishlist products,
   and WhatsApp order inquiry history in localStorage.
   ========================================================= */
(() => {
  const catalog = window.JIBSON_CATALOG || [];
  const fmt = window.formatNaira || ((n) => `₦${Number(n).toLocaleString()}`);

  const form = document.getElementById("profile-form");
  const toast = document.getElementById("cart-toast");
  const avatarEl = document.getElementById("profile-avatar");
  const headingEl = document.getElementById("profile-heading");
  const subEl = document.getElementById("profile-sub");
  const statSaved = document.getElementById("stat-saved");
  const statOrders = document.getElementById("stat-orders");
  const tabSavedCount = document.getElementById("tab-saved-count");
  const tabOrdersCount = document.getElementById("tab-orders-count");
  const savedGrid = document.getElementById("profile-saved-grid");
  const ordersList = document.getElementById("profile-orders-list");
  const warrantyWa = document.getElementById("profile-warranty-wa");
  const tabs = [...document.querySelectorAll(".profile-tab")];
  const panels = {
    details: document.getElementById("panel-details"),
    saved: document.getElementById("panel-saved"),
    orders: document.getElementById("panel-orders"),
  };

  if (!form) return;

  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function readOrders() {
    try {
      const arr = JSON.parse(localStorage.getItem("jibson_orders_v1") || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function syncHeader(profile) {
    const cleanName = (profile.name || "").trim();
    if (avatarEl) {
      avatarEl.textContent = cleanName ? cleanName.charAt(0).toUpperCase() : "J";
    }
    if (headingEl) {
      headingEl.textContent = cleanName ? `Welcome back, ${cleanName.split(" ")[0]}` : "Your Jibson Profile";
    }
    if (subEl) {
      subEl.textContent = profile.address
        ? `Default: ${profile.fulfillment || "Same-day Ibadan delivery"} · ${profile.address}`
        : "Save your delivery details once so every WhatsApp order is pre-filled automatically.";
    }
    if (warrantyWa) {
      const msg = [
        "Hello Jibson Support, I need help with an order or warranty.",
        cleanName ? `Name: ${cleanName}` : null,
        profile.phone ? `Phone: ${profile.phone}` : null,
      ]
        .filter(Boolean)
        .join("\n");
      warrantyWa.href = `https://wa.me/${window.JIBSON_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  function loadForm() {
    const profile = window.getJibsonProfile ? window.getJibsonProfile() : {};
    form.elements.name.value = profile.name || "";
    form.elements.phone.value = profile.phone || "";
    form.elements.email.value = profile.email || "";
    form.elements.address.value = profile.address || "";
    if (profile.fulfillment) form.elements.fulfillment.value = profile.fulfillment;
    syncHeader(profile);
  }

  function renderSaved() {
    const savedIds = window.getJibsonSavedIds ? window.getJibsonSavedIds() : [];
    const items = savedIds.map((id) => catalog.find((p) => p.id === id)).filter(Boolean);

    if (statSaved) statSaved.textContent = String(items.length);
    if (tabSavedCount) tabSavedCount.textContent = String(items.length);
    if (!savedGrid) return;

    if (!items.length) {
      savedGrid.innerHTML = `
        <div class="profile-empty">
          <h3>No saved gadgets yet</h3>
          <p>Tap <strong>Save</strong> on any product page to keep a shortlist here for quick comparison and WhatsApp ordering.</p>
          <a class="button button-primary" href="shop.html">
            Browse catalog
            <span class="button-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
          </a>
        </div>
      `;
      return;
    }

    savedGrid.innerHTML = items
      .map(
        (p) => `
      <article class="product-card">
        <a class="product-media" href="product.html?id=${encodeURIComponent(p.id)}">
          ${p.badge ? `<span class="product-badge ${p.isDeal ? "is-offer" : ""}">${p.badge}</span>` : ""}
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </a>
        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-cat">${p.categoryLabel}</span>
            <button type="button" class="remove-saved-btn" data-remove-id="${p.id}">Remove</button>
          </div>
          <h3><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3>
          <p class="product-spec">${p.shortSpec}</p>
          <div class="product-foot">
            <div class="product-price">
              <strong>${fmt(p.price)}</strong>
            </div>
            <a class="view-details-btn" href="product.html?id=${encodeURIComponent(p.id)}">
              Order <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderOrders() {
    const orders = readOrders();
    if (statOrders) statOrders.textContent = String(orders.length);
    if (tabOrdersCount) tabOrdersCount.textContent = String(orders.length);
    if (!ordersList) return;

    if (!orders.length) {
      ordersList.innerHTML = `
        <div class="profile-empty">
          <h3>No WhatsApp orders recorded yet</h3>
          <p>Whenever you tap <strong>Order on WhatsApp</strong> on a product page, we log it here so you can easily track or follow up.</p>
          <a class="button button-primary" href="shop.html">
            Start browsing
            <span class="button-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
          </a>
        </div>
      `;
      return;
    }

    ordersList.innerHTML = orders
      .map((o) => {
        const dateStr = o.createdAt
          ? new Date(o.createdAt).toLocaleDateString("en-NG", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "";
        return `
          <article class="order-row-card">
            <img src="${o.image || "assets/products/prod-iphone.jpg"}" alt="" />
            <div class="order-row-info">
              <div class="order-row-top">
                <span class="order-status-pill">Sent via WhatsApp</span>
                <span class="order-date">${dateStr} · Ref: ${o.sku || "JIB"}</span>
              </div>
              <h3><a href="product.html?id=${encodeURIComponent(o.productId || "")}">${o.productName}</a></h3>
              <p>${[o.variant, o.fulfillment].filter(Boolean).join(" · ")}</p>
            </div>
            <div class="order-row-right">
              <strong>${fmt(o.price)}</strong>
              <a
                class="view-details-btn"
                href="${o.whatsappUrl || `https://wa.me/${window.JIBSON_WHATSAPP_NUMBER}`}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow up <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Tab switching
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, el]) => {
        if (el) el.hidden = key !== target;
      });
    });
  });

  // Save profile form
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const profile = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      address: form.elements.address.value.trim(),
      fulfillment: form.elements.fulfillment.value,
    };
    try {
      localStorage.setItem("jibson_profile_v1", JSON.stringify(profile));
    } catch (_) {}
    syncHeader(profile);
    showToast("Profile saved — WhatsApp orders will now auto-fill your details");
  });

  // Clear saved data
  document.getElementById("clear-profile-btn")?.addEventListener("click", () => {
    try {
      localStorage.removeItem("jibson_profile_v1");
    } catch (_) {}
    loadForm();
    showToast("Saved profile details cleared from this device");
  });

  // Remove saved item
  savedGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-id]");
    if (!btn) return;
    window.toggleJibsonSaved?.(btn.dataset.removeId);
    renderSaved();
    showToast("Removed from saved items");
  });

  loadForm();
  renderSaved();
  renderOrders();
})();
