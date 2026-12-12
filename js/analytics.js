/* =========================================================
   Jibson — Privacy-First Analytics
   Measures product views and WhatsApp order clicks without
   ad cookies or personal data. Respects Do Not Track & GPC.
   Forwards to Plausible or GA4 automatically if added later.
   ========================================================= */
(() => {
  const STORAGE_KEY = "jibson_analytics_v1";

  function isOptedOut() {
    return (
      navigator.doNotTrack === "1" ||
      window.doNotTrack === "1" ||
      navigator.globalPrivacyControl === true
    );
  }

  function readStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        totalProductViews: parsed.totalProductViews || 0,
        totalWhatsappClicks: parsed.totalWhatsappClicks || 0,
        productViews: parsed.productViews || {},
        whatsappClicks: parsed.whatsappClicks || {},
      };
    } catch (_) {
      return { totalProductViews: 0, totalWhatsappClicks: 0, productViews: {}, whatsappClicks: {} };
    }
  }

  function saveStore(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  window.jibsonTrack = function jibsonTrack(eventName, props = {}) {
    if (isOptedOut()) return;

    // 1. Optional external privacy-friendly / standard analytics providers
    if (typeof window.plausible === "function") {
      window.plausible(eventName, { props });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, props);
    }

    // 2. Local aggregate counter (no PII stored)
    const state = readStore();
    const key = props.id || props.source || "general";
    if (eventName === "product_view") {
      state.totalProductViews += 1;
      state.productViews[key] = (state.productViews[key] || 0) + 1;
    } else if (eventName === "whatsapp_click") {
      state.totalWhatsappClicks += 1;
      state.whatsappClicks[key] = (state.whatsappClicks[key] || 0) + 1;
    }
    saveStore(state);
  };

  window.jibsonAnalyticsSummary = () => readStore();

  // Automatically measure WhatsApp order & inquiry clicks across all pages
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href*="wa.me/"]');
    if (!link) return;
    window.jibsonTrack("whatsapp_click", {
      id: link.dataset.productId || "store_whatsapp",
      sku: link.dataset.productSku || "",
      source: link.id || "whatsapp_link",
    });
  });
})();
