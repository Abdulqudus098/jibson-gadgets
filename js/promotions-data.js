/* =========================================================
   Jibson — Owner-curated Promotions & New Arrivals
   Edit this file to control what appears on the landing page.
   Set `enabled: false` on any item (or the featuredOffer) to
   hide it immediately — only genuine offers & stock are shown.
   ========================================================= */

window.JIBSON_PROMOTIONS = {
  currency: "₦",

  // Optional single spotlight offer. Set enabled: false when no offer is running.
  featuredOffer: {
    enabled: true,
    validUntil: null, // Optional ISO date e.g. "2027-01-31" — auto-hides once expired
    badge: "Genuine bundle offer",
    title: "The Everyday MagSafe Pair",
    description:
      "Pair any Jibson MagSafe case with our 15W magnetic wireless charger and save ₦13,000 automatically at checkout. No voucher code needed.",
    price: 55000,
    compareAtPrice: 68000,
    savingsLabel: "Save ₦13,000",
    availabilityNote: "While current stock lasts · 12-month warranty included",
    ctaLabel: "Add bundle to cart",
    image: "assets/products/promo-bundle.jpg",
    imageAlt: "Sage green MagSafe case paired with a 15W magnetic wireless charger",
    id: "bundle-magsafe-pair",
  },

  // Only list products you genuinely want to promote or highlight as new arrivals.
  // type: "new" | "offer"
  items: [
    {
      id: "iphone-16-pro-256",
      enabled: true,
      type: "new",
      badge: "New arrival",
      category: "Phones",
      name: "iPhone 16 Pro — Natural Titanium",
      spec: "256GB · Factory sealed · Global warranty",
      price: 1680000,
      compareAtPrice: null,
      image: "assets/products/prod-iphone.jpg",
      href: "product.html?id=iphone-16-pro-256",
    },
    {
      id: "jibson-silicone-case",
      enabled: true,
      type: "new",
      badge: "New arrival",
      category: "Cases",
      name: "Jibson Everyday Silicone Case",
      spec: "MagSafe compatible · Soft microfibre lining",
      price: 22000,
      compareAtPrice: null,
      image: "assets/products/prod-case.jpg",
      href: "product.html?id=jibson-silicone-case",
    },
    {
      id: "maggo-10k-slim",
      enabled: true,
      validUntil: null, // Optional ISO date e.g. "2027-01-31"
      type: "offer",
      badge: "Save ₦15,000",
      category: "Power banks",
      name: "MagGo 10K Slim Magnetic Bank",
      spec: "Qi2 15W wireless · 30W USB-C fast charge",
      price: 75000,
      compareAtPrice: 90000,
      image: "assets/products/prod-powerbank.jpg",
      href: "product.html?id=maggo-10k-slim",
    },
    {
      id: "pro-anc-earbuds",
      enabled: true,
      type: "new",
      badge: "New arrival",
      category: "Audio",
      name: "Pro Wireless Earbuds (USB-C)",
      spec: "Active Noise Cancellation · 30h battery",
      price: 340000,
      compareAtPrice: null,
      image: "assets/products/prod-earbuds.jpg",
      href: "product.html?id=pro-anc-earbuds",
    },
  ],
};
