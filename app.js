/* ============================================================
   LA GARZA FRESH — Lógica de Aplicación (app.js)
   Productos, carrusel, carrito, filtros, búsqueda, toast, checkout
   ============================================================ */

(() => {
  "use strict";

  // ============================================================
  // 1. HELPER — Formato Peso Chileno (CLP)
  // ============================================================
  const CLP = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  function formatCLP(amount) {
    return CLP.format(amount);
  }

  // ============================================================
  // 2. DATOS DE PRODUCTOS — 12 Productos
  // ============================================================
  const PRODUCTS = [
    {
      id: 1,
      name: "Paltas Orgánicas",
      category: "organic",
      pricePerKg: 6900,
      pricePerUnit: 2300,
      unit: "kg",
      origin: "Fundo Local, Rancagua",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 45,
      maxStock: 100,
      expiryDays: 5,
      image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d80f67?w=600&q=80",
    },
    {
      id: 2,
      name: "Tomates Cherry",
      category: "vegetables",
      pricePerKg: 4500,
      pricePerUnit: 1800,
      unit: "kg",
      origin: "Valle del Maipo",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 80,
      maxStock: 100,
      expiryDays: 7,
      image:
        "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=600&q=80",
    },
    {
      id: 3,
      name: "Naranjas de Ombligo",
      category: "fruits",
      pricePerKg: 3200,
      pricePerUnit: 800,
      unit: "kg",
      origin: "Citrus Grove, Limache",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 120,
      maxStock: 150,
      expiryDays: 14,
      image:
        "https://images.unsplash.com/photo-1547514701-42782101795e?w=600&q=80",
    },
    {
      id: 4,
      name: "Espinaca Baby",
      category: "organic",
      pricePerKg: 8000,
      pricePerUnit: 3500,
      unit: "kg",
      origin: "Cooperativa Orgánica, Olmué",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 12,
      maxStock: 60,
      expiryDays: 3,
      image:
        "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80",
    },
    {
      id: 5,
      name: "Pimentones Rojos",
      category: "vegetables",
      pricePerKg: 5400,
      pricePerUnit: 1600,
      unit: "kg",
      origin: "Invernadero, La Serena",
      freshness: "week",
      freshnessLabel: "Cosechado Esta Semana",
      stock: 55,
      maxStock: 80,
      expiryDays: 10,
      image:
        "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&q=80",
    },
    {
      id: 6,
      name: "Frutillas Premium",
      category: "fruits",
      pricePerKg: 9800,
      pricePerUnit: 4900,
      unit: "kg",
      origin: "Campos de Berries, Rancagua",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 8,
      maxStock: 50,
      expiryDays: 2,
      image:
        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80",
    },
    {
      id: 7,
      name: "Papas Russet",
      category: "vegetables",
      pricePerKg: 1800,
      pricePerUnit: 450,
      unit: "kg",
      origin: "Fundo Tierras Altas, Chiloé",
      freshness: "week",
      freshnessLabel: "Cosechado Esta Semana",
      stock: 200,
      maxStock: 250,
      expiryDays: 30,
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82ber3157?w=600&q=80",
    },
    {
      id: 8,
      name: "Plátanos Orgánicos",
      category: "organic",
      pricePerKg: 3600,
      pricePerUnit: 600,
      unit: "kg",
      origin: "Comercio Justo, Ecuador",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 90,
      maxStock: 120,
      expiryDays: 6,
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80",
    },
    {
      id: 9,
      name: "Brócoli Fresco",
      category: "vegetables",
      pricePerKg: 4200,
      pricePerUnit: 2100,
      unit: "kg",
      origin: "Campos del Valle, Quillota",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 35,
      maxStock: 70,
      expiryDays: 5,
      image:
        "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80",
    },
    {
      id: 10,
      name: "Arándanos",
      category: "fruits",
      pricePerKg: 12500,
      pricePerUnit: 5000,
      unit: "kg",
      origin: "Berry Patch, Bío-Bío",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 15,
      maxStock: 40,
      expiryDays: 4,
      image:
        "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&q=80",
    },
    {
      id: 11,
      name: "Pack Verduras de Verano",
      category: "seasonal",
      pricePerKg: 15000,
      pricePerUnit: 15000,
      unit: "unit",
      origin: "Selección Curada",
      freshness: "today",
      freshnessLabel: "Cosechado Hoy",
      stock: 20,
      maxStock: 30,
      expiryDays: 4,
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
    },
    {
      id: 12,
      name: "Caja Frutas Tropicales",
      category: "seasonal",
      pricePerKg: 22000,
      pricePerUnit: 22000,
      unit: "unit",
      origin: "Selección Exótica Importada",
      freshness: "week",
      freshnessLabel: "Selección de Esta Semana",
      stock: 10,
      maxStock: 25,
      expiryDays: 3,
      image:
        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80",
    },
  ];

  // ============================================================
  // 3. ESTADO
  // ============================================================
  let cart = loadCartFromStorage();
  let activeCategory = "all";
  let currentView = "storefront"; // 'storefront' | 'dashboard'
  let unitModes = {}; // productId → 'kg' | 'unit'

  // Inicializar modos de unidad
  PRODUCTS.forEach((p) => {
    unitModes[p.id] = "kg";
  });

  // ============================================================
  // 4. REFERENCIAS DOM
  // ============================================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const productGrid = $("#productGrid");
  const productCount = $("#productCount");
  const storefrontView = $("#storefrontView");
  const dashboardView = $("#dashboardView");
  const viewSwitchBtn = $("#viewSwitchBtn");
  const viewSwitchLabel = $("#viewSwitchLabel");
  const cartBtn = $("#cartBtn");
  const cartBadge = $("#cartBadge");
  const cartDrawer = $("#cartDrawer");
  const cartOverlay = $("#cartOverlay");
  const cartClose = $("#cartClose");
  const cartItems = $("#cartItems");
  const cartEmpty = $("#cartEmpty");
  const cartFooter = $("#cartFooter");
  const cartSubtotal = $("#cartSubtotal");
  const cartTotal = $("#cartTotal");
  const searchInput = $("#searchInput");
  const sidebar = $("#sidebar");
  const sidebarOverlay = $("#sidebarOverlay");
  const mobileToggle = $("#mobileToggle");
  const toastContainer = $("#toastContainer");

  // ============================================================
  // 5. TOAST NOTIFICATIONS
  // ============================================================
  function showToast(message, type = "success", duration = 3000) {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${type === "success" ? "✅" : type === "error" ? "❌" : "ℹ️"}</span>
      <span class="toast__message">${message}</span>
    `;
    toastContainer.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add("toast--visible");
    });

    setTimeout(() => {
      toast.classList.remove("toast--visible");
      toast.addEventListener("transitionend", () => toast.remove());
    }, duration);
  }

  // ============================================================
  // 6. LOCALSTORAGE — Persistencia del carrito
  // ============================================================
  function saveCartToStorage() {
    try {
      localStorage.setItem("lagarza_cart", JSON.stringify(cart));
    } catch (e) {
      // localStorage no disponible
    }
  }

  function loadCartFromStorage() {
    try {
      const saved = localStorage.getItem("lagarza_cart");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  // ============================================================
  // 7. CARRUSEL
  // ============================================================
  const carouselTrack = $("#carouselTrack");
  const carouselDots = $("#carouselDots");
  const carouselPrev = $("#carouselPrev");
  const carouselNext = $("#carouselNext");
  const slides = carouselTrack.children;
  let currentSlide = 0;
  let carouselTimer = null;

  function initCarousel() {
    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement("button");
      dot.className = `hero-carousel__dot${i === 0 ? " active" : ""}`;
      dot.setAttribute("aria-label", `Ir al slide ${i + 1}`);
      dot.setAttribute("role", "tab");
      dot.addEventListener("click", () => goToSlide(i));
      carouselDots.appendChild(dot);
    }
    startAutoPlay();
  }

  function goToSlide(index) {
    currentSlide = index;
    carouselTrack.style.transform = `translateX(-${index * 100}%)`;
    carouselDots.querySelectorAll(".hero-carousel__dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    resetAutoPlay();
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startAutoPlay() {
    carouselTimer = setInterval(nextSlide, 5000);
  }

  function resetAutoPlay() {
    clearInterval(carouselTimer);
    startAutoPlay();
  }

  carouselNext.addEventListener("click", nextSlide);
  carouselPrev.addEventListener("click", prevSlide);

  // Botones CTA del carrusel
  $$(".hero-carousel__slide-cta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.category;
      filterByCategory(cat);
    });
  });

  // ============================================================
  // 8. RENDERIZADO DE PRODUCTOS
  // ============================================================
  function getPrice(product) {
    const mode = unitModes[product.id];
    return mode === "kg" ? product.pricePerKg : product.pricePerUnit;
  }

  function getUnitLabel(product) {
    const mode = unitModes[product.id];
    return mode === "kg" ? "/Kg" : "/Unid.";
  }

  function getCategoryLabel(category) {
    const labels = {
      fruits: "Frutas",
      vegetables: "Verduras",
      organic: "Orgánicos",
      seasonal: "Temporada",
    };
    return labels[category] || category;
  }

  function renderProducts(filter = "all", searchQuery = "") {
    const filtered = PRODUCTS.filter((p) => {
      const matchCategory = filter === "all" || p.category === filter;
      const matchSearch =
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getCategoryLabel(p.category).toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    productCount.textContent = `${filtered.length} producto${filtered.length !== 1 ? "s" : ""}`;

    productGrid.innerHTML = filtered
      .map((product, index) => {
        const mode = unitModes[product.id];
        const price = getPrice(product);
        const inCart = cart.find((c) => c.id === product.id);
        const stockRatio = product.stock / product.maxStock;
        const lowStockBadge = stockRatio < 0.25
          ? `<span class="product-card__low-stock-badge">⚠️ ¡Últimas unidades!</span>`
          : "";

        return `
        <article class="product-card animate-fade-in-up" role="listitem"
                 style="animation-delay: ${index * 60}ms">
          <div class="product-card__image-wrap">
            <img class="product-card__image"
                 src="${product.image}"
                 alt="${product.name}"
                 loading="lazy"
                 onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80'" />
            <span class="product-card__freshness product-card__freshness--${product.freshness}">
              ${product.freshness === "today" ? "🌱" : "📅"} ${product.freshnessLabel}
            </span>
            <span class="product-card__category-tag">${getCategoryLabel(product.category)}</span>
            ${lowStockBadge}
          </div>
          <div class="product-card__body">
            <h3 class="product-card__name">${product.name}</h3>
            <p class="product-card__origin">${product.origin}</p>
            <div class="product-card__pricing">
              <span class="product-card__price" id="price-${product.id}">${formatCLP(price)}${getUnitLabel(product)}</span>
              <div class="product-card__unit-toggle">
                <button class="product-card__unit-btn ${mode === "kg" ? "active" : ""}"
                        onclick="window.LaGarza.toggleUnit(${product.id}, 'kg')"
                        aria-label="Precio por kilogramo">Kg</button>
                <button class="product-card__unit-btn ${mode === "unit" ? "active" : ""}"
                        onclick="window.LaGarza.toggleUnit(${product.id}, 'unit')"
                        aria-label="Precio por unidad">Unid.</button>
              </div>
            </div>
          </div>
          <div class="product-card__actions">
            <button class="product-card__add-btn ${inCart ? "added" : ""}"
                    onclick="window.LaGarza.addToCart(${product.id})"
                    aria-label="Agregar ${product.name} al carrito">
              ${inCart ? "✓ En Carrito" : "＋ Agregar al Carrito"}
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // ============================================================
  // 9. CAMBIO DE UNIDAD
  // ============================================================
  function toggleUnit(productId, mode) {
    unitModes[productId] = mode;
    renderProducts(activeCategory, searchInput.value);
  }

  // ============================================================
  // 10. GESTIÓN DEL CARRITO
  // ============================================================
  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += 1;
      showToast(`${product.name} — cantidad actualizada (${existing.qty})`, "success");
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: getPrice(product),
        unitLabel: getUnitLabel(product),
        qty: 1,
      });
      showToast(`✓ ${product.name} agregado al carrito`, "success");
    }

    saveCartToStorage();
    updateCartUI();
    renderProducts(activeCategory, searchInput.value);
    bumpCartBadge();
  }

  function removeFromCart(productId) {
    const item = cart.find((c) => c.id === productId);
    if (item) {
      showToast(`${item.name} eliminado del carrito`, "info");
    }
    cart = cart.filter((c) => c.id !== productId);
    saveCartToStorage();
    updateCartUI();
    renderProducts(activeCategory, searchInput.value);
  }

  function updateQty(productId, delta) {
    const item = cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCartToStorage();
    updateCartUI();
  }

  function updateCartUI() {
    const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
    const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

    cartBadge.textContent = totalItems;

    if (cart.length === 0) {
      cartEmpty.style.display = "block";
      cartFooter.style.display = "none";
      const rendered = cartItems.querySelectorAll(".cart-item");
      rendered.forEach((el) => el.remove());
    } else {
      cartEmpty.style.display = "none";
      cartFooter.style.display = "block";

      const itemsHtml = cart
        .map(
          (item) => `
        <div class="cart-item animate-slide-in-right">
          <img class="cart-item__image" src="${item.image}" alt="${item.name}"
               onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80'" />
          <div class="cart-item__info">
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__price">${formatCLP(item.price * item.qty)} (${item.qty}×${formatCLP(item.price)}${item.unitLabel})</div>
            <div class="cart-item__controls">
              <button class="cart-item__qty-btn" onclick="window.LaGarza.updateQty(${item.id}, -1)" aria-label="Disminuir cantidad">−</button>
              <span class="cart-item__qty">${item.qty}</span>
              <button class="cart-item__qty-btn" onclick="window.LaGarza.updateQty(${item.id}, 1)" aria-label="Aumentar cantidad">+</button>
            </div>
          </div>
          <button class="cart-item__remove" onclick="window.LaGarza.removeFromCart(${item.id})" aria-label="Eliminar ${item.name}">🗑</button>
        </div>
      `,
        )
        .join("");

      const oldItems = cartItems.querySelectorAll(".cart-item");
      oldItems.forEach((el) => el.remove());
      cartItems.insertAdjacentHTML("beforeend", itemsHtml);

      cartSubtotal.textContent = formatCLP(subtotal);
      cartTotal.textContent = formatCLP(subtotal);
    }
  }

  function bumpCartBadge() {
    cartBadge.classList.remove("bump");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("bump");
  }

  // ============================================================
  // 11. CART DRAWER
  // ============================================================
  function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // ============================================================
  // 12. CHECKOUT SIMULADO
  // ============================================================
  const checkoutBtn = $("#checkoutBtn");
  const checkoutOverlay = $("#checkoutOverlay");
  const checkoutModal = $("#checkoutModal");
  const checkoutClose = $("#checkoutClose");
  const checkoutDone = $("#checkoutDone");
  const checkoutSummary = $("#checkoutSummary");

  function processCheckout() {
    if (cart.length === 0) return;

    const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
    const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

    // Registrar venta en historial
    const sale = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: [...cart],
      total: total,
      itemCount: totalItems,
    };

    const salesHistory = JSON.parse(localStorage.getItem("lagarza_sales") || "[]");
    salesHistory.push(sale);
    localStorage.setItem("lagarza_sales", JSON.stringify(salesHistory));

    // Mostrar resumen
    checkoutSummary.innerHTML = `
      <div class="checkout-detail">
        <span>📦 Productos:</span>
        <strong>${totalItems}</strong>
      </div>
      <div class="checkout-detail">
        <span>🧾 Total pagado:</span>
        <strong>${formatCLP(total)}</strong>
      </div>
      <div class="checkout-detail">
        <span>📅 Fecha:</span>
        <strong>${new Date().toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}</strong>
      </div>
      <div class="checkout-detail">
        <span>🚚 Envío:</span>
        <strong style="color: var(--forest-green);">Gratis</strong>
      </div>
    `;

    // Limpiar carrito
    cart = [];
    saveCartToStorage();
    updateCartUI();
    renderProducts(activeCategory, searchInput.value);
    closeCart();

    // Mostrar modal
    checkoutOverlay.classList.add("visible");

    showToast("🎉 ¡Compra realizada con éxito!", "success", 4000);
  }

  function closeCheckout() {
    checkoutOverlay.classList.remove("visible");
  }

  if (checkoutBtn) checkoutBtn.addEventListener("click", processCheckout);
  if (checkoutClose) checkoutClose.addEventListener("click", closeCheckout);
  if (checkoutDone) checkoutDone.addEventListener("click", closeCheckout);
  if (checkoutOverlay) {
    checkoutOverlay.addEventListener("click", (e) => {
      if (e.target === checkoutOverlay) closeCheckout();
    });
  }

  // ============================================================
  // 13. FILTRADO POR CATEGORÍA
  // ============================================================
  function filterByCategory(category) {
    activeCategory = category;

    $$(".sidebar__link[data-category]").forEach((link) => {
      link.classList.toggle("active", link.dataset.category === category);
    });

    $$(".filter-chip[data-filter]").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === category);
    });

    renderProducts(category, searchInput.value);
  }

  // Clicks sidebar
  $$(".sidebar__link[data-category]").forEach((link) => {
    link.addEventListener("click", () => {
      filterByCategory(link.dataset.category);
      closeMobileSidebar();
    });
  });

  // Clicks filter chips
  $$(".filter-chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      filterByCategory(chip.dataset.filter);
    });
  });

  // Badges del sidebar
  function updateSidebarBadges() {
    const counts = { fruits: 0, vegetables: 0, organic: 0, seasonal: 0 };
    PRODUCTS.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category]++;
    });
    Object.entries(counts).forEach(([cat, count]) => {
      const badge = $(`#badge-${cat}`);
      if (badge) badge.textContent = count;
    });
  }

  // ============================================================
  // 14. BÚSQUEDA
  // ============================================================
  let searchTimeout;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      renderProducts(activeCategory, searchInput.value);
    }, 200);
  });

  // ============================================================
  // 15. CAMBIO DE VISTA
  // ============================================================
  function switchView(view) {
    currentView = view;
    if (view === "dashboard") {
      storefrontView.classList.add("hidden");
      dashboardView.classList.add("visible");
      viewSwitchLabel.textContent = "Tienda";
      if (window.LaGarzaDashboard) {
        window.LaGarzaDashboard.init(PRODUCTS);
      }
    } else {
      storefrontView.classList.remove("hidden");
      dashboardView.classList.remove("visible");
      viewSwitchLabel.textContent = "Panel Admin";
    }
  }

  viewSwitchBtn.addEventListener("click", () => {
    switchView(currentView === "storefront" ? "dashboard" : "storefront");
  });

  $("#nav-dashboard")?.addEventListener("click", () => {
    switchView("dashboard");
    closeMobileSidebar();
  });

  $("#nav-inventory")?.addEventListener("click", () => {
    switchView("dashboard");
    closeMobileSidebar();
  });

  // ============================================================
  // 16. SIDEBAR MÓVIL
  // ============================================================
  function openMobileSidebar() {
    sidebar.classList.add("mobile-open");
    sidebarOverlay.classList.add("visible");
    document.body.style.overflow = "hidden";
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("mobile-open");
    sidebarOverlay.classList.remove("visible");
    document.body.style.overflow = "";
  }

  mobileToggle.addEventListener("click", openMobileSidebar);
  sidebarOverlay.addEventListener("click", closeMobileSidebar);

  // ============================================================
  // 17. SALUDO DINÁMICO
  // ============================================================
  function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = "Buenas noches";
    if (hour < 12) greeting = "Buenos días";
    else if (hour < 18) greeting = "Buenas tardes";
    const el = $(".header__greeting");
    if (el) el.innerHTML = `${greeting}, <strong>Admin</strong>`;
  }

  // ============================================================
  // 18. API PÚBLICA E INICIALIZACIÓN
  // ============================================================
  window.LaGarza = {
    addToCart,
    removeFromCart,
    updateQty,
    toggleUnit,
    filterByCategory,
    getProducts: () => PRODUCTS,
    formatCLP,
    showToast,
  };

  function init() {
    updateGreeting();
    updateSidebarBadges();
    initCarousel();
    renderProducts();
    updateCartUI(); // Restaurar carrito desde localStorage
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
