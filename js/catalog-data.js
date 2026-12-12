/* =========================================================
   Jibson — Shared Product Catalog & WhatsApp Order Builder
   Single source of truth for shop.html, product.html, and
   homepage quick search. All prices are in Nigerian Naira (₦).
   ========================================================= */

window.JIBSON_WHATSAPP_NUMBER = "2348107708994";
window.JIBSON_CURRENCY = "₦";

window.JIBSON_CATEGORIES = [
  { slug: "all", label: "All products" },
  { slug: "phones", label: "Phones" },
  { slug: "cases", label: "Cases & protection" },
  { slug: "audio", label: "Audio" },
  { slug: "charging", label: "Chargers & cables" },
  { slug: "wearables", label: "Smartwatches" },
  { slug: "power-banks", label: "Power banks" },
  { slug: "gaming", label: "Gaming" },
  { slug: "deals", label: "Deals & bundles" },
];

window.JIBSON_CATALOG = [
  {
    id: "iphone-17-pro-max",
    sku: "JIB-IP17PM",
    name: "iPhone 17 Pro Max",
    brand: "Apple",
    category: "phones",
    categoryLabel: "Phones",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Same-day Ibadan delivery or Olaiya store pickup",
    price: 2150000,
    compareAtPrice: null,
    image: "assets/hero/iphone-17-pro-max-hand.jpg",
    shortSpec: "6.9\" ProMotion · 48MP Triple Fusion camera bar · Factory sealed",
    description:
      "The flagship iPhone 17 Pro Max with its full-width horizontal Pro camera bar, brushed unibody finish, and all-day battery. Factory-sealed with verifiable IMEI and 12-month warranty.",
    variants: [
      {
        label: "Cosmic Orange · 256GB",
        price: 2150000,
        swatch: "#e2783c",
        image: "assets/hero/iphone-17-pro-max-hand.jpg",
      },
      {
        label: "Cosmic Orange · 512GB",
        price: 2450000,
        swatch: "#e2783c",
        image: "assets/hero/iphone-17-pro-max-hand.jpg",
      },
      {
        label: "Silver · 256GB",
        price: 2150000,
        swatch: "#e4e3de",
        image: "assets/products/iphone17-silver.jpg",
      },
      {
        label: "Deep Blue · 512GB",
        price: 2450000,
        swatch: "#263a59",
        image: "assets/products/iphone17-deep-blue.jpg",
      },
    ],
    specs: [
      { label: "Display", value: "6.9-inch Super Retina XDR OLED, 120Hz ProMotion" },
      { label: "Rear Camera", value: "48MP Triple Fusion system · Up to 8× optical-quality zoom" },
      { label: "Build", value: "Unibody brushed metal frame with Ceramic Shield glass" },
      { label: "Connectivity", value: "5G, Wi-Fi 7, USB-C (USB 3), MagSafe wireless charging" },
      { label: "Condition", value: "Brand new, factory sealed (verifiable Apple serial/IMEI)" },
      { label: "Warranty", value: "12-month warranty + official Jibson receipt" },
    ],
    inTheBox: ["iPhone 17 Pro Max", "USB-C braided charge cable (1m)", "Documentation & SIM pin"],
  },
  {
    id: "iphone-16-pro-256",
    sku: "JIB-IP16P",
    name: "iPhone 16 Pro — Natural Titanium",
    brand: "Apple",
    category: "phones",
    categoryLabel: "Phones",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Ready for pickup or dispatch today",
    price: 1680000,
    compareAtPrice: null,
    image: "assets/products/prod-iphone.jpg",
    shortSpec: "256GB · Grade 5 Titanium · A18 Pro · Factory sealed",
    description:
      "Precision-crafted Grade 5 Titanium iPhone 16 Pro powered by the A18 Pro chip. Features Camera Control, 4K 120fps Dolby Vision video, and crisp ProMotion display.",
    variants: [
      {
        label: "Natural Titanium · 128GB",
        price: 1520000,
        swatch: "#c4bfb5",
        image: "assets/products/prod-iphone.jpg",
      },
      {
        label: "Natural Titanium · 256GB",
        price: 1680000,
        swatch: "#c4bfb5",
        image: "assets/products/prod-iphone.jpg",
      },
      {
        label: "Desert Titanium · 256GB",
        price: 1680000,
        swatch: "#d2b695",
        image: "assets/products/iphone16-desert.jpg",
      },
      {
        label: "Black Titanium · 512GB",
        price: 1960000,
        swatch: "#2c2e30",
        image: "assets/products/iphone16-black.jpg",
      },
    ],
    specs: [
      { label: "Display", value: "6.3-inch Super Retina XDR, 120Hz ProMotion" },
      { label: "Chip", value: "Apple A18 Pro" },
      { label: "Camera", value: "48MP Fusion + 48MP Ultra Wide + 5× Telephoto" },
      { label: "Body", value: "Grade 5 Titanium with textured matte glass back" },
      { label: "Port", value: "USB-C with USB 3 transfer speeds" },
      { label: "Warranty", value: "12-month official warranty + Jibson receipt" },
    ],
    inTheBox: ["iPhone 16 Pro", "USB-C woven charging cable", "Documentation"],
  },
  {
    id: "bundle-magsafe-pair",
    sku: "JIB-BND-MS",
    name: "The Everyday MagSafe Pair",
    brand: "Jibson",
    category: "deals",
    categoryLabel: "Deals & bundles",
    badge: "Save ₦13,000",
    isNew: false,
    isDeal: true,
    availability: "in-stock",
    availabilityText: "In stock · Genuine bundle offer while stock lasts",
    price: 55000,
    compareAtPrice: 68000,
    image: "assets/products/promo-bundle.jpg",
    shortSpec: "MagSafe silicone case + 15W magnetic wireless charger",
    description:
      "Pair any Jibson Everyday Silicone MagSafe case with our 15W magnetic wireless charging puck (with braided USB-C cable) and save ₦13,000 automatically.",
    variants: [
      { label: "iPhone 17 Pro Max · Sage Green", price: 55000, swatch: "#8da18a", filter: "none" },
      { label: "iPhone 16 Pro / Pro Max · Sage Green", price: 55000, swatch: "#8da18a", filter: "none" },
      {
        label: "iPhone 15 Pro / Pro Max · Forest Green",
        price: 55000,
        swatch: "#2c4d3e",
        filter: "brightness(0.86) contrast(1.12) saturate(1.15)",
      },
    ],
    specs: [
      { label: "Included Case", value: "Soft-touch silicone MagSafe case with microfibre lining" },
      { label: "Included Charger", value: "15W fast magnetic wireless charging puck" },
      { label: "Cable", value: "Integrated 1.5m braided USB-C cable" },
      { label: "Magnet Alignment", value: "Strong N52 MagSafe magnetic ring" },
      { label: "Warranty", value: "12-month Jibson replacement warranty" },
    ],
    inTheBox: ["1× Jibson MagSafe Silicone Case", "1× 15W Magnetic Wireless Charger", "Warranty receipt"],
  },
  {
    id: "jibson-silicone-case",
    sku: "JIB-CS-SIL",
    name: "Jibson Everyday Silicone Case",
    brand: "Jibson",
    category: "cases",
    categoryLabel: "Cases & protection",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Multiple iPhone models available",
    price: 22000,
    compareAtPrice: null,
    image: "assets/products/prod-case.jpg",
    shortSpec: "MagSafe compatible · Soft microfibre lining · Raised camera lip",
    description:
      "Silky liquid silicone finish that feels great in hand without catching lint. Lined with soft microfibre inside to keep your iPhone's back glass spotless, with strong built-in MagSafe magnets.",
    variants: [
      { label: "Forest Green · iPhone 17 Pro Max", price: 22000, swatch: "#365646", filter: "none" },
      { label: "Forest Green · iPhone 16 Pro Max", price: 22000, swatch: "#365646", filter: "none" },
      {
        label: "Sage Green · iPhone 16 Pro",
        price: 22000,
        swatch: "#8da68a",
        filter: "brightness(1.18) saturate(0.75) hue-rotate(-14deg)",
      },
      {
        label: "Warm Tan · iPhone 15 Pro Max",
        price: 22000,
        swatch: "#a86b42",
        filter: "hue-rotate(-108deg) saturate(1.55) brightness(1.06)",
      },
    ],
    specs: [
      { label: "Material", value: "Liquid silicone exterior + soft microfibre interior" },
      { label: "MagSafe", value: "Built-in magnetic array for chargers & wallets" },
      { label: "Protection", value: "1.5mm raised camera rim & shock-absorbing corners" },
      { label: "Buttons", value: "Tactile covered side & volume buttons" },
    ],
    inTheBox: ["Jibson Everyday Silicone Case"],
  },
  {
    id: "clear-magsafe-armor-case",
    sku: "JIB-CS-CLR",
    name: "Crystal Clear MagSafe Case",
    brand: "Spigen",
    category: "cases",
    categoryLabel: "Cases & protection",
    badge: null,
    isNew: false,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Anti-yellowing polycarbonate",
    price: 26000,
    compareAtPrice: null,
    image: "assets/categories/cases.jpg",
    shortSpec: "Anti-yellowing · Air-cushion corners · Full MagSafe support",
    description:
      "Show off your phone's finish without risking drops. Engineered with anti-yellowing clear polycarbonate and reinforced air-cushion corners.",
    variants: [
      { label: "Clear · iPhone 17 Pro Max", price: 26000 },
      { label: "Clear · iPhone 16 Pro / Pro Max", price: 26000 },
      { label: "Clear · iPhone 15 Pro / Pro Max", price: 24000 },
    ],
    specs: [
      { label: "Material", value: "Hard polycarbonate back + flexible TPU bumper" },
      { label: "Clarity", value: "UV anti-yellowing coating" },
      { label: "MagSafe", value: "Flush magnetic ring, compatible with all MagSafe accessories" },
      { label: "Drop Protection", value: "Air-cushion corner shock absorption" },
    ],
    inTheBox: ["Crystal Clear MagSafe Case"],
  },
  {
    id: "maggo-10k-slim",
    sku: "JIB-PB-10K",
    name: "MagGo 10K Slim Magnetic Bank",
    brand: "Anker",
    category: "power-banks",
    categoryLabel: "Power banks",
    badge: "Save ₦15,000",
    isNew: false,
    isDeal: true,
    availability: "in-stock",
    availabilityText: "In stock · Genuine current offer",
    price: 75000,
    compareAtPrice: 90000,
    image: "assets/products/prod-powerbank.jpg",
    shortSpec: "10,000mAh · Qi2 15W wireless · 30W USB-C fast charge",
    description:
      "Ultra-slim 10,000mAh magnetic power bank that snaps cleanly onto the back of your iPhone without blocking the camera. Certified Qi2 15W wireless plus 30W wired USB-C.",
    variants: [
      { label: "Matte Graphite · 10,000mAh", price: 75000, swatch: "#3c3e42", filter: "none" },
      {
        label: "Matte Stone · 10,000mAh",
        price: 75000,
        swatch: "#c9c6be",
        filter: "brightness(1.42) contrast(0.82) saturate(0.55)",
      },
    ],
    specs: [
      { label: "Capacity", value: "10,000mAh (approx. 1.8 full iPhone Pro charges)" },
      { label: "Wireless Output", value: "Qi2 certified 15W fast magnetic wireless" },
      { label: "Wired Output", value: "30W USB-C Power Delivery (in & out)" },
      { label: "Safety", value: "ActiveShield temperature monitoring" },
      { label: "Warranty", value: "12-month Jibson warranty" },
    ],
    inTheBox: ["MagGo 10K Slim Power Bank", "60cm USB-C to USB-C cable", "Welcome guide"],
  },
  {
    id: "travel-20k-powerbank",
    sku: "JIB-PB-20K",
    name: "20,000mAh 65W Laptop & Phone Power Bank",
    brand: "Anker",
    category: "power-banks",
    categoryLabel: "Power banks",
    badge: null,
    isNew: false,
    isDeal: false,
    availability: "low-stock",
    availabilityText: "Few units left · Confirm via WhatsApp before walk-in",
    price: 118000,
    compareAtPrice: null,
    image: "assets/categories/powerbanks.jpg",
    shortSpec: "20,000mAh · 65W USB-C PD · Charges phones, tablets & laptops",
    description:
      "Built for long power outages and travel days. Delivers up to 65W through dual USB-C ports so you can fast-charge a MacBook and iPhone at the same time.",
    variants: [{ label: "Charcoal Matte · 20,000mAh", price: 118000 }],
    specs: [
      { label: "Capacity", value: "20,000mAh (flight-safe)" },
      { label: "Max Output", value: "65W USB-C PD + 18W USB-A" },
      { label: "Ports", value: "2× USB-C, 1× USB-A" },
      { label: "Recharge Time", value: "Approx. 2 hours with 65W charger" },
    ],
    inTheBox: ["20,000mAh 65W Power Bank", "USB-C to USB-C cable"],
  },
  {
    id: "pro-anc-earbuds",
    sku: "JIB-AU-PRO2",
    name: "Pro Wireless Earbuds (USB-C)",
    brand: "Apple",
    category: "audio",
    categoryLabel: "Audio",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Factory sealed with serial check",
    price: 340000,
    compareAtPrice: null,
    image: "assets/products/prod-earbuds.jpg",
    shortSpec: "Active Noise Cancellation · Adaptive Audio · 30h total battery",
    description:
      "Rich spatial sound, class-leading Active Noise Cancellation, and effortless Transparency mode. Comes with the MagSafe USB-C charging case with Precision Finding speaker.",
    variants: [{ label: "White · USB-C MagSafe Case", price: 340000 }],
    specs: [
      { label: "Noise Control", value: "Active Noise Cancellation + Adaptive Transparency" },
      { label: "Battery Life", value: "Up to 6h listening (30h with charging case)" },
      { label: "Charging Case", value: "USB-C, MagSafe & Apple Watch charger compatible" },
      { label: "Water Resistance", value: "IP54 dust, sweat & water resistant" },
      { label: "Warranty", value: "12-month official warranty" },
    ],
    inTheBox: ["Pro Wireless Earbuds", "MagSafe USB-C Charging Case", "4 silicone ear tip sizes (XS, S, M, L)", "USB-C cable"],
  },
  {
    id: "studio-anc-headphones",
    sku: "JIB-AU-OVR",
    name: "Studio Over-Ear ANC Headphones",
    brand: "JBL",
    category: "audio",
    categoryLabel: "Audio",
    badge: null,
    isNew: false,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Available to test in-store",
    price: 165000,
    compareAtPrice: null,
    image: "assets/categories/audio.jpg",
    shortSpec: "Adaptive ANC · 50h battery · Multipoint Bluetooth 5.3",
    description:
      "Plush memory-foam earcups, warm balanced bass, and up to 50 hours of wireless playback. Seamlessly switch between your phone and laptop with Bluetooth Multipoint.",
    variants: [
      { label: "Warm Sand", price: 165000, swatch: "#d4c8b8", filter: "none" },
      {
        label: "Matte Black",
        price: 165000,
        swatch: "#242629",
        filter: "brightness(0.58) contrast(1.38) saturate(0.2)",
      },
    ],
    specs: [
      { label: "Driver Size", value: "40mm dynamic drivers" },
      { label: "Battery", value: "Up to 50h (ANC on) / 70h (ANC off)" },
      { label: "Fast Charge", value: "5 minutes = 4 hours playback" },
      { label: "Connectivity", value: "Bluetooth 5.3 Multipoint + 3.5mm audio cable" },
    ],
    inTheBox: ["Over-Ear ANC Headphones", "USB-C charge cable", "3.5mm audio cable", "Carry pouch"],
  },
  {
    id: "gan-45w-charger-kit",
    sku: "JIB-CH-45W",
    name: "45W GaN Fast Charger + Braided USB-C Cable",
    brand: "Belkin",
    category: "charging",
    categoryLabel: "Chargers & cables",
    badge: "Save ₦5,000",
    isNew: false,
    isDeal: true,
    availability: "in-stock",
    availabilityText: "In stock · UK 3-pin plug for Nigeria",
    price: 38000,
    compareAtPrice: 43000,
    image: "assets/categories/charging.jpg",
    shortSpec: "45W USB-C PD · Compact GaN · Includes 2m braided cable",
    description:
      "Compact Gallium Nitride (GaN) wall adapter with surge protection designed for reliable fast charging. Takes an iPhone from 0% to 50% in under 25 minutes without overheating.",
    variants: [
      { label: "White · UK 3-Pin + 2m USB-C Cable", price: 38000 },
      { label: "Dual-Port 65W · UK 3-Pin + Cable", price: 54000 },
    ],
    specs: [
      { label: "Output", value: "45W USB-C Power Delivery (PPS supported)" },
      { label: "Plug Type", value: "Standard UK 3-pin (fits Nigerian wall sockets)" },
      { label: "Included Cable", value: "2m 60W nylon-braided USB-C to USB-C" },
      { label: "Protection", value: "Over-voltage, short-circuit & thermal guard" },
    ],
    inTheBox: ["45W GaN Wall Charger", "2m Braided USB-C Cable"],
  },
  {
    id: "smartwatch-series-10",
    sku: "JIB-WR-S10",
    name: "Smartwatch Series 10 (GPS)",
    brand: "Apple",
    category: "wearables",
    categoryLabel: "Smartwatches",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · 42mm & 46mm sizes",
    price: 620000,
    compareAtPrice: null,
    image: "assets/categories/wearables.jpg",
    shortSpec: "Always-On OLED · Health & fitness sensors · 50m swimproof",
    description:
      "Thinner, brighter, and faster charging than ever. Track workouts, heart rate, sleep stages, and answer calls right from your wrist with a comfortable sport band.",
    variants: [
      { label: "42mm · Sage Sport Band", price: 620000, swatch: "#90ad82", filter: "none" },
      { label: "46mm · Sage Sport Band", price: 675000, swatch: "#90ad82", filter: "none" },
      {
        label: "46mm · Midnight Sport Band",
        price: 675000,
        swatch: "#26303d",
        filter: "hue-rotate(115deg) saturate(0.65) brightness(0.84) contrast(1.08)",
      },
    ],
    specs: [
      { label: "Display", value: "Wide-angle Always-On Retina OLED (up to 2,000 nits)" },
      { label: "Health", value: "Heart rate, ECG, sleep tracking, cycle tracking" },
      { label: "Water Resistance", value: "WR50 swimproof + depth gauge" },
      { label: "Fast Charge", value: "0–80% in about 30 minutes" },
      { label: "Warranty", value: "12-month official warranty" },
    ],
    inTheBox: ["Smartwatch Series 10", "Sport Band", "Magnetic Fast Charger to USB-C Cable"],
  },
  {
    id: "ps5-slim-1tb",
    sku: "JIB-GM-PS5S",
    name: "PlayStation 5 Slim (1TB)",
    brand: "Sony",
    category: "gaming",
    categoryLabel: "Gaming",
    badge: "New arrival",
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Factory sealed · Test at Olaiya store",
    price: 860000,
    compareAtPrice: null,
    image: "assets/products/prod-ps5-slim.jpg",
    shortSpec: "1TB Ultra-High-Speed SSD · 4K 120Hz · Includes DualSense controller",
    description:
      "The sleeker PS5 Slim with 1TB built-in SSD storage, lightning-fast loading, ray tracing, and immersive DualSense haptic feedback. Brand new, factory sealed with 12-month warranty.",
    variants: [
      { label: "Standard White · 1TB Disc Edition", price: 860000, swatch: "#f0f0ed", filter: "none" },
      { label: "Standard White · 1TB Digital Edition", price: 760000, swatch: "#e2e2de", filter: "none" },
    ],
    specs: [
      { label: "Storage", value: "1TB custom NVMe SSD (expandable M.2 slot)" },
      { label: "Output", value: "Up to 4K at 120Hz, HDR & 8K support via HDMI 2.1" },
      { label: "Audio", value: "Tempest 3D AudioTech" },
      { label: "Controller", value: "1× DualSense Wireless Controller included" },
      { label: "Condition", value: "Brand new, factory sealed" },
      { label: "Warranty", value: "12-month warranty + official Jibson receipt" },
    ],
    inTheBox: [
      "PlayStation 5 Slim Console (1TB)",
      "1× DualSense Wireless Controller",
      "HDMI 2.1 cable, AC power cord & USB-C cable",
      "Horizontal stand feet & manuals",
    ],
  },
  {
    id: "dualsense-controller",
    sku: "JIB-GM-DS5",
    name: "DualSense Wireless Controller",
    brand: "Sony",
    category: "gaming",
    categoryLabel: "Gaming",
    badge: null,
    isNew: true,
    isDeal: false,
    availability: "in-stock",
    availabilityText: "In stock · Works on PS5, PC, iPhone & iPad",
    price: 115000,
    compareAtPrice: null,
    image: "assets/products/prod-controller.jpg",
    shortSpec: "Haptic feedback · Adaptive triggers · Built-in mic & USB-C",
    description:
      "Original DualSense wireless controller featuring dynamic adaptive triggers, responsive haptic feedback, built-in microphone, and Bluetooth pairing for PS5, PC, and mobile.",
    variants: [
      { label: "Glacier White", price: 115000, swatch: "#f2f2ef", filter: "none" },
      {
        label: "Midnight Black",
        price: 118000,
        swatch: "#222428",
        filter: "brightness(0.56) contrast(1.42) saturate(0.25)",
      },
      {
        label: "Cosmic Red",
        price: 122000,
        swatch: "#9e2438",
        filter: "sepia(0.65) hue-rotate(-42deg) saturate(2.4) brightness(0.86)",
      },
      {
        label: "Cobalt Blue",
        price: 122000,
        swatch: "#24478f",
        filter: "sepia(0.55) hue-rotate(178deg) saturate(2.3) brightness(0.88)",
      },
    ],
    specs: [
      { label: "Compatibility", value: "PS5, Windows PC, Mac, iOS & Android via Bluetooth/USB-C" },
      { label: "Features", value: "Haptic feedback, adaptive triggers, motion sensor" },
      { label: "Audio", value: "Built-in microphone + 3.5mm headset jack" },
      { label: "Charging", value: "USB-C rechargeable internal battery" },
    ],
    inTheBox: ["DualSense Wireless Controller", "Quick start guide"],
  },
  {
    id: "pro-wireless-gaming-headset",
    sku: "JIB-GM-HST",
    name: "Low-Latency Wireless Gaming Headset",
    brand: "JBL",
    category: "gaming",
    categoryLabel: "Gaming",
    badge: "Save ₦8,000",
    isNew: false,
    isDeal: true,
    availability: "in-stock",
    availabilityText: "In stock · 2.4GHz USB-C dongle + Bluetooth",
    price: 72000,
    compareAtPrice: 80000,
    image: "assets/products/prod-gaming-headset.jpg",
    shortSpec: "2.4GHz lag-free wireless · Detachable boom mic · 40h battery",
    description:
      "Built for competitive console, PC, and mobile gaming. Ultra-low-latency 2.4GHz USB-C wireless dongle plus Bluetooth 5.3, crystal-clear flip-to-mute boom mic, and breathable memory-foam ear cushions.",
    variants: [
      { label: "Stealth Black", price: 72000, swatch: "#232629", filter: "none" },
      {
        label: "Arctic White",
        price: 72000,
        swatch: "#ecece8",
        filter: "brightness(1.48) contrast(0.84) saturate(0.45)",
      },
    ],
    specs: [
      { label: "Drivers", value: "50mm spatial gaming drivers" },
      { label: "Wireless", value: "2.4GHz USB-C dongle + Bluetooth 5.3 + 3.5mm wired" },
      { label: "Battery", value: "Up to 40 hours per charge (USB-C fast charge)" },
      { label: "Compatibility", value: "PS5, PS4, PC, Nintendo Switch, iPhone & Android" },
    ],
    inTheBox: ["Wireless Gaming Headset", "2.4GHz USB-C Dongle", "Detachable Boom Mic", "USB-C Charge Cable"],
  },
];

window.formatNaira = (amount) => `${window.JIBSON_CURRENCY}${Number(amount).toLocaleString()}`;

window.getJibsonProfile = () => {
  try {
    return JSON.parse(localStorage.getItem("jibson_profile_v1") || "{}") || {};
  } catch (_) {
    return {};
  }
};

window.getJibsonSavedIds = () => {
  try {
    const arr = JSON.parse(localStorage.getItem("jibson_saved_v1") || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
};

window.toggleJibsonSaved = (productId) => {
  const current = window.getJibsonSavedIds();
  const exists = current.includes(productId);
  const next = exists ? current.filter((id) => id !== productId) : [productId, ...current];
  try {
    localStorage.setItem("jibson_saved_v1", JSON.stringify(next));
  } catch (_) {}
  return !exists;
};

window.recordJibsonOrderInquiry = (entry) => {
  try {
    const list = JSON.parse(localStorage.getItem("jibson_orders_v1") || "[]");
    const next = [
      { ...entry, createdAt: new Date().toISOString() },
      ...(Array.isArray(list) ? list : []),
    ].slice(0, 20);
    localStorage.setItem("jibson_orders_v1", JSON.stringify(next));
  } catch (_) {}
};

window.buildWhatsAppOrderUrl = ({ product, variantLabel, price, fulfillment }) => {
  const profile = window.getJibsonProfile();
  const lines = [
    "Hello Jibson, I would like to place an order:",
    "",
    `• Product: ${product.name}`,
    variantLabel ? `• Option: ${variantLabel}` : null,
    `• Price: ${window.formatNaira(price ?? product.price)}`,
    fulfillment ? `• Delivery / Pickup: ${fulfillment}` : null,
    `• Ref: ${product.sku}`,
    profile.name ? `• Customer: ${profile.name}` : null,
    profile.address ? `• Address: ${profile.address}` : null,
    "",
    "Please confirm current availability and how to complete payment.",
  ].filter(Boolean);

  return `https://wa.me/${window.JIBSON_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
};
