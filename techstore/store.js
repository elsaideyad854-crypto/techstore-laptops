(function () {
  "use strict";

  const PRODUCT_KEY = "techstore.products.v2";
  const ANALYTICS_KEY = "techstore.analytics.v2";
  const THEME_KEY = "techstore.theme";
  const LANG_KEY = "techstore.lang";
  const WA_NUMBER = "201065215561";
  const LOW_STOCK_LIMIT = 2;

  const categoryLabels = {
    ar: {
      business: "بزنس",
      gaming: "جيمنج",
      workstation: "وركستيشن"
    },
    en: {
      business: "Business",
      gaming: "Gaming",
      workstation: "Workstation"
    }
  };

  const i18n = {
    ar: {
      langCode: "ar",
      dir: "rtl",
      switchLabel: "EN",
      switchTitle: "English",
      currency: "جنيه",
      pieces: "قطع",
      piece: "قطعة",
      storeTitle: "TechStore | متجر اللابتوبات",
      adminTitle: "لوحة أدمن | TechStore",
      serviceLine: "لخدمات الكمبيوتر واللاب توب",
      navHome: "الرئيسية",
      navProducts: "الأجهزة",
      navWhy: "لماذا نحن",
      navAdmin: "لوحة الأدمن",
      navContact: "تواصل معنا",
      boot: [
        "جاري تشغيل كتالوج الأجهزة...",
        "المخزون متصل بلوحة الأدمن...",
        "تحليلات المشاهدة تعمل الآن...",
        "اختر جهازك وأكد الطلب."
      ],
      heroTitle: "لابتوبات أصلية ومجربة لكل مهمة: بزنس، جيمنج، ووركستيشن.",
      heroText: "اختر جهازك من كتالوج TechStore، راجع المخزون المتاح لحظياً، وأرسل طلبك مباشرة عبر واتساب.",
      browseProducts: "تصفح الأجهزة المتاحة",
      contactData: "بيانات التواصل",
      totalDevices: "إجمالي الأجهزة",
      availableStock: "المخزون المتاح",
      stockValue: "قيمة البضاعة",
      catalog: "// الكتالوج",
      chooseCategory: "اختر الفئة المناسبة لاستخدامك",
      filterAll: "الكل",
      whyEyebrow: "// لماذا TechStore",
      whyTitle: "خدمة فنية حقيقية، مش بيع بس",
      whyCheckTitle: "فحص كامل قبل البيع",
      whyCheckText: "كل جهاز يمر على فحص للبطارية، الشاشة، الأداء، والمنافذ قبل التسليم.",
      whySupportTitle: "صيانة ودعم بعد البيع",
      whySupportText: "متابعة فنية ومساعدة في التعريفات والبرامج بعد الاستلام.",
      whyPriceTitle: "أسعار واضحة",
      whyPriceText: "السعر المكتوب هو السعر النهائي، ويمكنك التواصل معنا لأي استفسار.",
      whyOrderTitle: "طلب سريع عبر واتساب",
      whyOrderText: "حدد الجهاز والكمية، ثم أرسل الطلب في ثوان.",
      footerText: "وجهتك الموثوقة لأجهزة اللاب توب الأصلية والمجرّبة، بأفضل الأسعار وضمان حقيقي.",
      footerContact: "تواصل معنا",
      whatsappDirect: "واتساب مباشر",
      addressTitle: "العنوان",
      addressText: "أدخل عنوان فرعك هنا",
      rights: "جميع الحقوق محفوظة",
      modalCategory: "// فئة",
      modalName: "اسم الجهاز",
      qty: "الكمية",
      totalPrice: "السعر الإجمالي",
      confirmWhatsapp: "تأكيد الطلب عبر واتساب",
      stockOut: "نفد من المخزون",
      stockLeft: "متبقي",
      detailsButton: "عرض التفاصيل والطلب",
      stockNow: "المخزون المتاح الآن",
      whatsappMessage: "مرحباً، أرغب في تأكيد طلب من TechStore:",
      laptop: "اللابتوب",
      category: "الفئة",
      specs: "المواصفات",
      total: "السعر الإجمالي",
      adminRestricted: "// Restricted",
      adminLoginTitle: "دخول لوحة التحكم",
      adminLoginText: "هذه الصفحة مخصصة لإدارة المتجر فقط. برجاء إدخال كلمة المرور للمتابعة.",
      passwordPlaceholder: "كلمة المرور",
      login: "دخول",
      wrongPassword: "كلمة المرور غير صحيحة",
      overview: "نظرة عامة",
      manageProducts: "إدارة المنتجات",
      visitorAnalytics: "تحليلات الزوار",
      viewStore: "عرض المتجر",
      dashboard: "// Dashboard",
      dashboardTitle: "لوحة تحكم المتجر",
      exportJson: "تصدير JSON",
      resetData: "استعادة البيانات الأساسية",
      totalProducts: "إجمالي المنتجات",
      totalStock: "إجمالي المخزون",
      availableValue: "قيمة البضاعة المتاحة",
      lowStockProducts: "منتجات قريبة من النفاد",
      addLaptop: "إضافة لابتوب جديد",
      editLaptop: "تعديل بيانات اللابتوب",
      clearForm: "تفريغ النموذج",
      deviceName: "اسم الجهاز",
      price: "السعر",
      stockCount: "عدد المخزون",
      images: "الصور",
      saveProduct: "حفظ المنتج",
      saveEdit: "حفظ التعديل",
      cancelEdit: "إلغاء التعديل",
      stockAlerts: "// Stock Alerts",
      stockAlertsTitle: "تنبيهات المخزون",
      noAlerts: "لا توجد تنبيهات حالياً",
      stockStable: "المخزون مستقر",
      inventory: "// Inventory",
      productList: "قائمة المنتجات",
      product: "المنتج",
      stock: "المخزون",
      inventoryValue: "قيمة المخزون",
      actions: "إجراءات",
      edit: "تعديل",
      delete: "حذف",
      analytics: "// Analytics",
      analyticsTitle: "أكثر اللابتوبات مشاهدة واهتماماً",
      mostViewed: "الأكثر مشاهدة",
      mostInterested: "الأكثر اهتماماً",
      topCategories: "أفضل الفئات",
      views: "مشاهدة",
      interest: "اهتمام",
      details: "تفاصيل",
      seconds: "ثانية",
      interactions: "تفاعل",
      noData: "لا توجد بيانات"
    },
    en: {
      langCode: "en",
      dir: "ltr",
      switchLabel: "AR",
      switchTitle: "العربية",
      currency: "EGP",
      pieces: "pcs",
      piece: "pc",
      storeTitle: "TechStore | Laptop Store",
      adminTitle: "Admin Dashboard | TechStore",
      serviceLine: "Computer and laptop services",
      navHome: "Home",
      navProducts: "Devices",
      navWhy: "Why us",
      navAdmin: "Admin",
      navContact: "Contact",
      boot: [
        "Starting device catalog...",
        "Stock is synced with admin...",
        "View analytics are running...",
        "Choose a device and confirm the order."
      ],
      heroTitle: "Original tested laptops for every job: business, gaming, and workstation.",
      heroText: "Choose your device from TechStore catalog, check live stock, and send your order directly on WhatsApp.",
      browseProducts: "Browse available devices",
      contactData: "Contact details",
      totalDevices: "Total devices",
      availableStock: "Available stock",
      stockValue: "Stock value",
      catalog: "// Catalog",
      chooseCategory: "Choose the right category for your use",
      filterAll: "All",
      whyEyebrow: "// Why TechStore",
      whyTitle: "Real technical service, not just selling",
      whyCheckTitle: "Full check before sale",
      whyCheckText: "Every device is checked for battery, screen, performance, and ports before delivery.",
      whySupportTitle: "Maintenance and after-sales support",
      whySupportText: "Technical follow-up and help with drivers and software after pickup.",
      whyPriceTitle: "Clear prices",
      whyPriceText: "The listed price is the final price, and you can contact us for any question.",
      whyOrderTitle: "Fast WhatsApp ordering",
      whyOrderText: "Select the device and quantity, then send the order in seconds.",
      footerText: "Your trusted destination for original, tested laptops at the best prices with real warranty.",
      footerContact: "Contact us",
      whatsappDirect: "Direct WhatsApp",
      addressTitle: "Address",
      addressText: "Enter your branch address here",
      rights: "All rights reserved",
      modalCategory: "// Category",
      modalName: "Device name",
      qty: "Quantity",
      totalPrice: "Total price",
      confirmWhatsapp: "Confirm order on WhatsApp",
      stockOut: "Out of stock",
      stockLeft: "Left",
      detailsButton: "View details and order",
      stockNow: "Available stock now",
      whatsappMessage: "Hello, I want to confirm an order from TechStore:",
      laptop: "Laptop",
      category: "Category",
      specs: "Specs",
      total: "Total price",
      adminRestricted: "// Restricted",
      adminLoginTitle: "Admin login",
      adminLoginText: "This page is only for managing the store. Please enter the password to continue.",
      passwordPlaceholder: "Password",
      login: "Login",
      wrongPassword: "Wrong password",
      overview: "Overview",
      manageProducts: "Manage products",
      visitorAnalytics: "Visitor analytics",
      viewStore: "View store",
      dashboard: "// Dashboard",
      dashboardTitle: "Store dashboard",
      exportJson: "Export JSON",
      resetData: "Restore default data",
      totalProducts: "Total products",
      totalStock: "Total stock",
      availableValue: "Available value",
      lowStockProducts: "Low-stock products",
      addLaptop: "Add new laptop",
      editLaptop: "Edit laptop details",
      clearForm: "Clear form",
      deviceName: "Device name",
      price: "Price",
      stockCount: "Stock count",
      images: "Images",
      saveProduct: "Save product",
      saveEdit: "Save changes",
      cancelEdit: "Cancel edit",
      stockAlerts: "// Stock Alerts",
      stockAlertsTitle: "Stock alerts",
      noAlerts: "No alerts now",
      stockStable: "Stock is stable",
      inventory: "// Inventory",
      productList: "Product list",
      product: "Product",
      stock: "Stock",
      inventoryValue: "Stock value",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      analytics: "// Analytics",
      analyticsTitle: "Most viewed and most interesting laptops",
      mostViewed: "Most viewed",
      mostInterested: "Most interesting",
      topCategories: "Top categories",
      views: "views",
      interest: "interest",
      details: "details",
      seconds: "seconds",
      interactions: "interactions",
      noData: "No data"
    }
  };

  const defaultProducts = [
    {
      id: "probook435",
      category: "business",
      name: "HP ProBook 435 G8 x360",
      price: 15000,
      stock: 3,
      images: ["images/hp435_1.jpg", "images/hp435_2.jpg"],
      specs: [
        { label: "المعالج", value: "Ryzen 7 Pro 5850U" },
        { label: "الذاكرة", value: "16 GB RAM" },
        { label: "التخزين", value: "256 GB SSD" },
        { label: "الشاشة", value: "IPS FHD Touch x360" }
      ]
    },
    {
      id: "victus15",
      category: "gaming",
      name: "HP Victus 15",
      price: 41000,
      stock: 2,
      images: ["images/victus15_1.jpg", "images/victus15_2.jpg"],
      specs: [
        { label: "المعالج", value: "Intel Core i5-13420H" },
        { label: "الذاكرة", value: "16 GB RAM" },
        { label: "التخزين", value: "512 GB SSD" },
        { label: "كارت الشاشة", value: "RTX 4050 6GB" },
        { label: "الشاشة", value: "144Hz IPS FHD" }
      ]
    },
    {
      id: "zbook15",
      category: "workstation",
      name: "HP ZBook Fury 15 G7",
      price: 25000,
      stock: 1,
      images: ["images/zbook15_1.jpg", "images/zbook15_2.jpg"],
      specs: [
        { label: "المعالج", value: "Intel Core i7-10850H" },
        { label: "الذاكرة", value: "16 GB RAM" },
        { label: "التخزين", value: "512 GB SSD" },
        { label: "كارت الشاشة", value: "Nvidia Quadro T1000 4GB" },
        { label: "الشاشة", value: "IPS FHD" }
      ]
    }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const fmt = (num) => Number(num || 0).toLocaleString("en-US");
  const page = document.body.dataset.page;
  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";

  const t = (key) => i18n[currentLang][key] || i18n.ar[key] || key;
  const categoryLabel = (category) => categoryLabels[currentLang][category] || category;
  const money = (num) => currentLang === "en" ? `${fmt(num)} ${t("currency")}` : `${fmt(num)} ${t("currency")}`;

  function initTheme() {
    const toggle = $("#themeToggle");
    const icon = $("#themeIcon");
    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";

    function applyTheme(theme) {
      const isLight = theme === "light";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(THEME_KEY, theme);

      if (icon) icon.textContent = isLight ? "\u{1F319}" : "\u2600\uFE0F";
      if (toggle) {
        toggle.setAttribute("aria-label", isLight ? "تفعيل الوضع الليلي" : "تفعيل الوضع النهاري");
        toggle.setAttribute("title", isLight ? "الوضع الليلي" : "الوضع النهاري");
      }
    }

    applyTheme(savedTheme);

    if (toggle) {
      toggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

  function setText(selector, value, root = document) {
    const node = $(selector, root);
    if (node) node.textContent = value;
  }

  function setAttr(selector, attr, value, root = document) {
    const node = $(selector, root);
    if (node) node.setAttribute(attr, value);
  }

  function applyLanguage() {
    document.documentElement.lang = t("langCode");
    document.documentElement.dir = t("dir");
    document.title = page === "admin" ? t("adminTitle") : t("storeTitle");

    const toggle = $("#langToggle");
    if (toggle) {
      toggle.textContent = t("switchLabel");
      toggle.setAttribute("aria-label", t("switchTitle"));
      toggle.setAttribute("title", t("switchTitle"));
    }

    $$(".logo-text span").forEach((node) => { node.textContent = t("serviceLine"); });

    if (page === "store") {
      const navItems = $$("#navLinks a");
      [t("navHome"), t("navProducts"), t("navWhy"), t("navAdmin"), t("navContact")].forEach((text, index) => {
        if (navItems[index]) navItems[index].textContent = text;
      });
      setText("#bootText", t("boot")[0]);
      setText(".hero h1", t("heroTitle"));
      setText(".hero p", t("heroText"));
      setText(".hero-actions .btn-primary", t("browseProducts"));
      setText(".hero-actions .btn-ghost", t("contactData"));
      const heroStats = $$(".hero-panel span");
      [t("totalDevices"), t("availableStock"), t("stockValue")].forEach((text, index) => {
        if (heroStats[index]) heroStats[index].textContent = text;
      });
      setText("#products .eyebrow", t("catalog"));
      setText("#products .section-head h2", t("chooseCategory"));
      setAttr("#filters", "aria-label", currentLang === "en" ? "Product filters" : "فلترة المنتجات");
      setText('[data-filter="all"]', t("filterAll"));
      setText('[data-filter="business"]', categoryLabel("business"));
      setText('[data-filter="gaming"]', categoryLabel("gaming"));
      setText('[data-filter="workstation"]', categoryLabel("workstation"));
      setText("#why .eyebrow", t("whyEyebrow"));
      setText("#why .section-head h2", t("whyTitle"));
      const whyItems = $$(".why-item");
      [
        [t("whyCheckTitle"), t("whyCheckText")],
        [t("whySupportTitle"), t("whySupportText")],
        [t("whyPriceTitle"), t("whyPriceText")],
        [t("whyOrderTitle"), t("whyOrderText")]
      ].forEach(([title, text], index) => {
        if (!whyItems[index]) return;
        setText("h3", title, whyItems[index]);
        setText("p", text, whyItems[index]);
      });
      setText(".footer p", t("footerText"));
      const footerBlocks = $$(".footer-grid > div");
      if (footerBlocks[1]) {
        setText("h3", t("footerContact"), footerBlocks[1]);
        const link = $("a", footerBlocks[1]);
        if (link) link.textContent = t("whatsappDirect");
      }
      if (footerBlocks[2]) {
        setText("h3", t("addressTitle"), footerBlocks[2]);
        setText("p", t("addressText"), footerBlocks[2]);
      }
      const footerBottom = $$(".footer-bottom span");
      if (footerBottom[1]) footerBottom[1].textContent = t("rights");
      setAttr("#modalClose", "aria-label", currentLang === "en" ? "Close" : "إغلاق");
      setAttr("#modalClose", "title", currentLang === "en" ? "Close" : "إغلاق");
      setAttr("#galPrev", "aria-label", currentLang === "en" ? "Previous image" : "الصورة السابقة");
      setAttr("#galNext", "aria-label", currentLang === "en" ? "Next image" : "الصورة التالية");
      setText("#modalCat", t("modalCategory"));
      setText("#modalName", t("modalName"));
      setText(".modal-qty-row > span", t("qty"));
      setText(".modal-total > span", t("totalPrice"));
      setText("#modalWhatsapp", t("confirmWhatsapp"));
    }

    if (page === "admin") {
      applyAdminLanguage();
    }
  }

  function initLanguage(onChange) {
    applyLanguage();
    const toggle = $("#langToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      localStorage.setItem(LANG_KEY, currentLang);
      applyLanguage();
      if (typeof onChange === "function") onChange();
    });
  }

  function applyAdminLanguage() {
    const lock = $("#adminLockForm");
    if (lock) {
      setText(".eyebrow", t("adminRestricted"), lock);
      setText("h1", t("adminLoginTitle"), lock);
      setText("p", t("adminLoginText"), lock);
      setAttr("#adminLockInput", "placeholder", t("passwordPlaceholder"));
      setText("button", t("login"), lock);
      if ($("#adminLockError")?.textContent) setText("#adminLockError", t("wrongPassword"));
    }

    const navItems = $$(".admin-nav a");
    [t("overview"), t("manageProducts"), t("visitorAnalytics"), t("viewStore")].forEach((text, index) => {
      if (navItems[index]) navItems[index].textContent = text;
    });
    setText(".admin-topbar .eyebrow", t("dashboard"));
    setText(".admin-topbar h1", t("dashboardTitle"));
    setText("#exportBtn", t("exportJson"));
    setText("#resetBtn", t("resetData"));

    const metrics = $$(".metric-card span");
    [t("totalProducts"), t("totalStock"), t("availableValue"), t("lowStockProducts")].forEach((text, index) => {
      if (metrics[index]) metrics[index].textContent = text;
    });

    setText("#productsAdmin .eyebrow", "// CRUD");
    setText("#clearFormBtn", "＋");
    setAttr("#clearFormBtn", "title", t("clearForm"));
    setAttr("#clearFormBtn", "aria-label", t("clearForm"));
    const labels = $$("#productForm label");
    [t("deviceName"), t("category"), t("price"), t("stockCount"), t("images"), t("specs")].forEach((text, index) => {
      if (labels[index]) labels[index].childNodes[0].textContent = `\n            ${text}\n            `;
    });
    setText('#productCategory option[value="business"]', categoryLabel("business"));
    setText('#productCategory option[value="gaming"]', categoryLabel("gaming"));
    setText('#productCategory option[value="workstation"]', categoryLabel("workstation"));
    setText("#cancelEditBtn", t("cancelEdit"));

    const panels = $$(".admin-panel");
    if (panels[1]) {
      setText(".eyebrow", t("stockAlerts"), panels[1]);
      setText("h2", t("stockAlertsTitle"), panels[1]);
    }
    if (panels[2]) {
      setText(".eyebrow", t("inventory"), panels[2]);
      setText("h2", t("productList"), panels[2]);
      const heads = $$("th", panels[2]);
      [t("product"), t("category"), t("price"), t("stock"), t("inventoryValue"), t("actions")].forEach((text, index) => {
        if (heads[index]) heads[index].textContent = text;
      });
    }
    if (panels[3]) {
      setText(".eyebrow", t("analytics"), panels[3]);
      setText("h2", t("analyticsTitle"), panels[3]);
      const titles = $$("h3", panels[3]);
      [t("mostViewed"), t("mostInterested"), t("topCategories")].forEach((text, index) => {
        if (titles[index]) titles[index].textContent = text;
      });
    }
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getProducts() {
    const products = readJSON(PRODUCT_KEY, null);
    if (!Array.isArray(products)) {
      writeJSON(PRODUCT_KEY, defaultProducts);
      return structuredClone(defaultProducts);
    }
    return products;
  }

  function saveProducts(products) {
    writeJSON(PRODUCT_KEY, products);
  }

  function getAnalytics() {
    return readJSON(ANALYTICS_KEY, {
      products: {},
      categories: {},
      orders: []
    });
  }

  function saveAnalytics(analytics) {
    writeJSON(ANALYTICS_KEY, analytics);
  }

  function ensureProductAnalytics(analytics, id) {
    analytics.products[id] = analytics.products[id] || { views: 0, details: 0, seconds: 0, orders: 0 };
    return analytics.products[id];
  }

  function trackProduct(id, field, amount = 1) {
    const analytics = getAnalytics();
    const item = ensureProductAnalytics(analytics, id);
    item[field] = Number(item[field] || 0) + amount;
    saveAnalytics(analytics);
  }

  function trackCategory(category) {
    if (!category || category === "all") return;
    const analytics = getAnalytics();
    analytics.categories[category] = Number(analytics.categories[category] || 0) + 1;
    saveAnalytics(analytics);
  }

  function stockBadge(product) {
    if (product.stock <= 0) return `<span class="badge stock-out">${t("stockOut")}</span>`;
    const unit = Number(product.stock) === 1 ? t("piece") : t("pieces");
    if (product.stock <= LOW_STOCK_LIMIT) return `<span class="badge stock-low">${t("stockLeft")} ${product.stock} ${unit}</span>`;
    return `<span class="badge stock-ok">${t("stockLeft")} ${product.stock} ${unit}</span>`;
  }

  function specsHTML(specs) {
    return specs.map((spec) => `
      <div class="spec-item">
        <span class="spec-label">${escapeHTML(spec.label)}</span>
        <span class="spec-value" dir="ltr">${escapeHTML(spec.value)}</span>
      </div>
    `).join("");
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function normalizeId(name) {
    const slug = String(name || "laptop")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${slug || "laptop"}-${Date.now().toString(36)}`;
  }

  function parseSpecs(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(":");
        if (parts.length === 1) return { label: "مواصفة", value: parts[0].trim() };
        return { label: parts.shift().trim(), value: parts.join(":").trim() };
      })
      .filter((spec) => spec.label && spec.value);
  }

  function specsToText(specs) {
    return specs.map((spec) => `${spec.label}: ${spec.value}`).join("\n");
  }

  function totals(products) {
    return {
      count: products.length,
      stock: products.reduce((sum, product) => sum + Number(product.stock || 0), 0),
      value: products.reduce((sum, product) => sum + (Number(product.stock || 0) * Number(product.price || 0)), 0),
      low: products.filter((product) => Number(product.stock || 0) <= LOW_STOCK_LIMIT).length
    };
  }

  function initStore() {
    let products = getProducts();
    const qtyState = {};
    let currentProductId = null;
    let currentImgIndex = 0;
    let modalOpenedAt = 0;

    function renderHeroStats() {
      const stats = totals(products);
      $("#heroProductCount").textContent = fmt(stats.count);
      $("#heroStockCount").textContent = fmt(stats.stock);
      $("#heroStockValue").textContent = money(stats.value);
    }

    function renderCards(filter = "all") {
      const grid = $("#productGrid");
      const visible = products.filter((product) => filter === "all" || product.category === filter);
      grid.innerHTML = visible.map((product) => {
        qtyState[product.id] = Math.min(qtyState[product.id] || 1, Math.max(product.stock, 1));
        const disabled = product.stock <= 0;
        return `
          <article class="product-card" data-product-id="${escapeHTML(product.id)}" data-category="${escapeHTML(product.category)}">
            <div class="card-media">
              <img src="${escapeHTML(product.images[0] || "")}" alt="${escapeHTML(product.name)}" loading="lazy">
              <div class="badge-row">
                <span class="badge">${categoryLabel(product.category)}</span>
                ${stockBadge(product)}
              </div>
            </div>
            <div class="card-body">
              <h3>${escapeHTML(product.name)}</h3>
              <div class="spec-list">${specsHTML(product.specs)}</div>
              <div class="card-footer">
                <div class="price">${fmt(product.price)} <small>${t("currency")}</small></div>
                <div class="qty-control">
                  <button class="qty-btn card-minus" data-id="${escapeHTML(product.id)}" ${disabled ? "disabled" : ""}>−</button>
                  <span class="qty-value" data-qty-for="${escapeHTML(product.id)}">${disabled ? 0 : qtyState[product.id]}</span>
                  <button class="qty-btn card-plus" data-id="${escapeHTML(product.id)}" ${disabled ? "disabled" : ""}>+</button>
                </div>
              </div>
              <button class="btn-primary ${disabled ? "btn-disabled" : ""} btn-detail" data-id="${escapeHTML(product.id)}" ${disabled ? "disabled" : ""}>
                ${disabled ? t("stockOut") : t("detailsButton")}
              </button>
            </div>
          </article>
        `;
      }).join("");

      observeCards();
    }

    function observeCards() {
      if (!("IntersectionObserver" in window)) return;
      const seen = new Set();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.productId;
          if (seen.has(id)) return;
          seen.add(id);
          trackProduct(id, "views");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.55 });
      $$(".product-card").forEach((card) => observer.observe(card));
    }

    function updateQty(id, delta) {
      const product = products.find((item) => item.id === id);
      if (!product || product.stock <= 0) return;
      qtyState[id] = Math.min(product.stock, Math.max(1, (qtyState[id] || 1) + delta));
      $$(`[data-qty-for="${CSS.escape(id)}"]`).forEach((node) => { node.textContent = qtyState[id]; });
      if (currentProductId === id) updateModalTotal();
    }

    function openModal(id) {
      const product = products.find((item) => item.id === id);
      if (!product || product.stock <= 0) return;
      currentProductId = id;
      currentImgIndex = 0;
      modalOpenedAt = Date.now();
      trackProduct(id, "details");

      $("#modalCat").textContent = `// ${categoryLabel(product.category)}`;
      $("#modalName").textContent = product.name;
      $("#modalStockLine").textContent = `${t("stockNow")}: ${product.stock} ${Number(product.stock) === 1 ? t("piece") : t("pieces")}`;
      $("#modalSpecs").innerHTML = product.specs.map((spec) => `
        <div class="spec-row"><b class="spec-label">${escapeHTML(spec.label)}</b><span class="spec-value" dir="ltr">${escapeHTML(spec.value)}</span></div>
      `).join("");
      $("#galleryTrack").innerHTML = product.images.map((src, index) => `
        <img src="${escapeHTML(src)}" alt="${escapeHTML(product.name)}" class="${index === 0 ? "active" : ""}">
      `).join("");
      $("#galDots").innerHTML = product.images.map((_, index) => `<span class="${index === 0 ? "active" : ""}"></span>`).join("");
      updateModalTotal();
      $("#modalOverlay").classList.add("open");
      $("#modalOverlay").setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      if (currentProductId && modalOpenedAt) {
        const seconds = Math.max(1, Math.round((Date.now() - modalOpenedAt) / 1000));
        trackProduct(currentProductId, "seconds", seconds);
      }
      $("#modalOverlay").classList.remove("open");
      $("#modalOverlay").setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      currentProductId = null;
      modalOpenedAt = 0;
    }

    function showGalleryImage(index) {
      const images = $$("#galleryTrack img");
      const dots = $$("#galDots span");
      if (!images.length) return;
      currentImgIndex = (index + images.length) % images.length;
      images.forEach((image, i) => image.classList.toggle("active", i === currentImgIndex));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === currentImgIndex));
    }

    function updateModalTotal() {
      const product = products.find((item) => item.id === currentProductId);
      if (!product) return;
      const qty = Math.min(qtyState[currentProductId] || 1, product.stock);
      qtyState[currentProductId] = qty;
      $("#modalQtyValue").textContent = qty;
      $("#modalTotal").textContent = money(product.price * qty);

      const specs = product.specs.map((spec) => `${spec.label}: ${spec.value}`).join(" | ");
      const message = `${t("whatsappMessage")}
${t("laptop")}: ${product.name}
${t("category")}: ${categoryLabel(product.category)}
${t("specs")}: ${specs}
${t("qty")}: ${qty}
${t("total")}: ${money(product.price * qty)}`;
      $("#modalWhatsapp").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    function refreshModalLanguage() {
      const product = products.find((item) => item.id === currentProductId);
      if (!product || !$("#modalOverlay").classList.contains("open")) return;
      $("#modalCat").textContent = `// ${categoryLabel(product.category)}`;
      $("#modalStockLine").textContent = `${t("stockNow")}: ${product.stock} ${Number(product.stock) === 1 ? t("piece") : t("pieces")}`;
      updateModalTotal();
    }

    function confirmOrder() {
      const product = products.find((item) => item.id === currentProductId);
      if (!product) return;
      const qty = Math.min(qtyState[currentProductId] || 1, product.stock);
      if (qty <= 0) return;
      product.stock = Math.max(0, Number(product.stock || 0) - qty);
      saveProducts(products);

      const analytics = getAnalytics();
      ensureProductAnalytics(analytics, product.id).orders += qty;
      analytics.orders.push({ productId: product.id, qty, total: product.price * qty, date: new Date().toISOString() });
      saveAnalytics(analytics);

      qtyState[product.id] = Math.min(1, Math.max(product.stock, 0));
      renderHeroStats();
      renderCards($(".filter-btn.active")?.dataset.filter || "all");
      closeModal();
    }

    $("#productGrid").addEventListener("click", (event) => {
      const minus = event.target.closest(".card-minus");
      const plus = event.target.closest(".card-plus");
      const detail = event.target.closest(".btn-detail");
      if (minus) updateQty(minus.dataset.id, -1);
      if (plus) updateQty(plus.dataset.id, 1);
      if (detail) openModal(detail.dataset.id);
    });

    $("#filters").addEventListener("click", (event) => {
      const button = event.target.closest(".filter-btn");
      if (!button) return;
      $$(".filter-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      trackCategory(button.dataset.filter);
      renderCards(button.dataset.filter);
    });

    $("#modalClose").addEventListener("click", closeModal);
    $("#modalOverlay").addEventListener("click", (event) => {
      if (event.target.id === "modalOverlay") closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && $("#modalOverlay").classList.contains("open")) closeModal();
    });
    $("#galPrev").addEventListener("click", () => showGalleryImage(currentImgIndex - 1));
    $("#galNext").addEventListener("click", () => showGalleryImage(currentImgIndex + 1));
    $("#modalMinus").addEventListener("click", () => updateQty(currentProductId, -1));
    $("#modalPlus").addEventListener("click", () => updateQty(currentProductId, 1));
    $("#modalWhatsapp").addEventListener("click", confirmOrder);

    $("#burgerBtn").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
    $$("#navLinks a").forEach((link) => link.addEventListener("click", () => $("#navLinks").classList.remove("open")));
    window.addEventListener("scroll", () => $("#siteHeader").classList.toggle("scrolled", window.scrollY > 10));

    initLanguage(() => {
      renderHeroStats();
      renderCards($(".filter-btn.active")?.dataset.filter || "all");
      refreshModalLanguage();
    });

    let bootIndex = 0;
    setInterval(() => {
      const bootMessages = t("boot");
      bootIndex = (bootIndex + 1) % bootMessages.length;
      $("#bootText").textContent = bootMessages[bootIndex];
    }, 3200);

    renderHeroStats();
    renderCards();
  }

  function initAdmin() {
    let products = getProducts();

    function renderAll() {
      products = getProducts();
      renderMetrics();
      renderLowStock();
      renderTable();
      renderAnalytics();
    }

    function renderMetrics() {
      const stats = totals(products);
      $("#metricProducts").textContent = fmt(stats.count);
      $("#metricStock").textContent = fmt(stats.stock);
      $("#metricValue").textContent = money(stats.value);
      $("#metricLowStock").textContent = fmt(stats.low);
    }

    function renderLowStock() {
      const low = products.filter((product) => Number(product.stock || 0) <= LOW_STOCK_LIMIT);
      $("#lowStockList").innerHTML = low.length ? low.map((product) => `
        <div class="alert-item">
          <div>
            <strong>${escapeHTML(product.name)}</strong>
            <span>${categoryLabel(product.category)}</span>
          </div>
          ${stockBadge(product)}
        </div>
      `).join("") : `<div class="alert-item"><strong>${t("noAlerts")}</strong><span>${t("stockStable")}</span></div>`;
    }

    function renderTable() {
      $("#productsTable").innerHTML = products.map((product) => `
        <tr>
          <td>
            <div class="table-product">
              <img src="${escapeHTML(product.images[0] || "")}" alt="${escapeHTML(product.name)}">
              <strong>${escapeHTML(product.name)}</strong>
            </div>
          </td>
          <td>${categoryLabel(product.category)}</td>
          <td>${money(product.price)}</td>
          <td>${stockBadge(product)}</td>
          <td>${money(Number(product.price || 0) * Number(product.stock || 0))}</td>
          <td>
            <div class="row-actions">
              <button class="small-btn edit" data-id="${escapeHTML(product.id)}">${t("edit")}</button>
              <button class="small-btn delete" data-id="${escapeHTML(product.id)}">${t("delete")}</button>
            </div>
          </td>
        </tr>
      `).join("");
    }

    function scoreProduct(data) {
      return Number(data.views || 0) + (Number(data.details || 0) * 3) + Math.round(Number(data.seconds || 0) / 5) + (Number(data.orders || 0) * 5);
    }

    function renderAnalytics() {
      const analytics = getAnalytics();
      const productRows = products.map((product) => ({
        product,
        data: analytics.products[product.id] || { views: 0, details: 0, seconds: 0, orders: 0 }
      }));

      $("#viewRank").innerHTML = productRows
        .sort((a, b) => Number(b.data.views || 0) - Number(a.data.views || 0))
        .map(({ product, data }) => rankItem(product.name, `${fmt(data.views || 0)} ${t("views")}`))
        .join("") || rankItem(t("noData"), "0");

      $("#interestRank").innerHTML = productRows
        .sort((a, b) => scoreProduct(b.data) - scoreProduct(a.data))
        .map(({ product, data }) => rankItem(product.name, `${t("interest")} ${fmt(scoreProduct(data))} | ${t("details")} ${fmt(data.details || 0)} | ${fmt(data.seconds || 0)} ${t("seconds")}`))
        .join("") || rankItem(t("noData"), "0");

      const categories = Object.entries(analytics.categories || {})
        .sort((a, b) => Number(b[1]) - Number(a[1]));
      $("#categoryRank").innerHTML = categories.length
        ? categories.map(([category, count]) => rankItem(categoryLabel(category), `${fmt(count)} ${t("interactions")}`)).join("")
        : rankItem(t("noData"), "0");
    }

    function rankItem(title, value) {
      return `
        <div class="rank-item">
          <div>
            <strong>${escapeHTML(title)}</strong>
            <span>${escapeHTML(value)}</span>
          </div>
        </div>
      `;
    }

    function clearForm() {
      $("#productId").value = "";
      $("#productForm").reset();
      $("#productCategory").value = "business";
      $("#formTitle").textContent = t("addLaptop");
      $("#saveProductBtn").textContent = t("saveProduct");
    }

    function fillForm(id) {
      const product = products.find((item) => item.id === id);
      if (!product) return;
      $("#productId").value = product.id;
      $("#productName").value = product.name;
      $("#productCategory").value = product.category;
      $("#productPrice").value = product.price;
      $("#productStock").value = product.stock;
      $("#productImages").value = product.images.join(", ");
      $("#productSpecs").value = specsToText(product.specs);
      $("#formTitle").textContent = t("editLaptop");
      $("#saveProductBtn").textContent = t("saveEdit");
      $("#productsAdmin").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function deleteProduct(id) {
      const product = products.find((item) => item.id === id);
      if (!product) return;
      if (!confirm(`حذف ${product.name} من المتجر؟`)) return;
      products = products.filter((item) => item.id !== id);
      saveProducts(products);
      clearForm();
      renderAll();
    }

    $("#productForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const id = $("#productId").value || normalizeId($("#productName").value);
      const payload = {
        id,
        name: $("#productName").value.trim(),
        category: $("#productCategory").value,
        price: Number($("#productPrice").value || 0),
        stock: Number($("#productStock").value || 0),
        images: $("#productImages").value.split(",").map((item) => item.trim()).filter(Boolean),
        specs: parseSpecs($("#productSpecs").value)
      };
      if (!payload.images.length) payload.images = ["images/hp435_1.jpg"];
      if (!payload.specs.length) payload.specs = [{ label: "المواصفات", value: "غير محدد" }];

      const index = products.findIndex((item) => item.id === id);
      if (index >= 0) products[index] = payload;
      else products.unshift(payload);
      saveProducts(products);
      clearForm();
      renderAll();
    });

    $("#productsTable").addEventListener("click", (event) => {
      const edit = event.target.closest(".edit");
      const del = event.target.closest(".delete");
      if (edit) fillForm(edit.dataset.id);
      if (del) deleteProduct(del.dataset.id);
    });

    $("#clearFormBtn").addEventListener("click", clearForm);
    $("#cancelEditBtn").addEventListener("click", clearForm);
    $("#resetBtn").addEventListener("click", () => {
      if (!confirm("استعادة المنتجات الأساسية ستحذف تعديلات المنتجات الحالية. هل تريد المتابعة؟")) return;
      saveProducts(structuredClone(defaultProducts));
      clearForm();
      renderAll();
    });
    $("#exportBtn").addEventListener("click", () => {
      const payload = JSON.stringify({ products, analytics: getAnalytics() }, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "el-moustafa-dashboard-data.json";
      link.click();
      URL.revokeObjectURL(url);
    });

    renderAll();
  }

  initTheme();
  if (page === "store") initStore();
  if (page === "admin") initAdmin();
})();
