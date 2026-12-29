const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "PulsePods Pro ANC",
    category: "Electronics",
    price: 2499,
    oldPrice: 4999,
    rating: 4.8,
    emoji: "🎧",
    bg: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    desc: "Active noise cancellation earbuds with 36-hour battery life and fast charging."
  },
  {
    id: 2,
    name: "ChronoFit Smart Watch",
    category: "Electronics",
    price: 3299,
    oldPrice: 5499,
    rating: 4.7,
    emoji: "⌚",
    bg: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
    desc: "AMOLED display, SpO2 tracking, Bluetooth calling, and IP68 water resistance."
  },
  {
    id: 3,
    name: "Jaipur Cotton Kurta Set",
    category: "Fashion",
    price: 1599,
    oldPrice: 2799,
    rating: 4.6,
    emoji: "👗",
    bg: "linear-gradient(135deg, #ffedd5, #fed7aa)",
    desc: "Breathable hand-block printed cotton kurta set tailored for festive and casual wear."
  },
  {
    id: 4,
    name: "Urban Runner Sneakers",
    category: "Fashion",
    price: 2199,
    oldPrice: 3999,
    rating: 4.5,
    emoji: "👟",
    bg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
    desc: "Lightweight knit sneakers with cushioned EVA sole for all-day city comfort."
  },
  {
    id: 5,
    name: "Brass Glow Table Lamp",
    category: "Home",
    price: 1849,
    oldPrice: 2999,
    rating: 4.9,
    emoji: "🪔",
    bg: "linear-gradient(135deg, #fef3c7, #fde68a)",
    desc: "Warm ambient minimalist lamp crafted with matte brass finish and linen shade."
  },
  {
    id: 6,
    name: "Ceramic Chai Pour Set",
    category: "Home",
    price: 949,
    oldPrice: 1499,
    rating: 4.7,
    emoji: "☕",
    bg: "linear-gradient(135deg, #f3e8ff, #e9d5ff)",
    desc: "Hand-glazed 4-piece stoneware chai cup and saucer set, microwave safe."
  },
  {
    id: 7,
    name: "Metro Commuter Backpack",
    category: "Accessories",
    price: 1399,
    oldPrice: 2499,
    rating: 4.6,
    emoji: "🎒",
    bg: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    desc: "Water-resistant 24L laptop backpack with padded 16-inch sleeve and USB port."
  },
  {
    id: 8,
    name: "Polarized Aviator Shades",
    category: "Accessories",
    price: 799,
    oldPrice: 1599,
    rating: 4.4,
    emoji: "🕶️",
    bg: "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
    desc: "UV400 polarized metal-frame sunglasses built for bright Indian summers."
  }
];


const DEFAULT_ORDERS = [
  {
    id: "BP-1042",
    customer: "Rohan Verma",
    items: "PulsePods Pro ANC (×1), Aviator Shades (×1)",
    total: 3298,
    date: "2026-12-28",
    status: "Delivered"
  },
  {
    id: "BP-1043",
    customer: "Ananya Iyer",
    items: "Jaipur Cotton Kurta Set (×2)",
    total: 3198,
    date: "2026-12-29",
    status: "Shipped"
  },
  {
    id: "BP-1044",
    customer: "Vikram Singh",
    items: "Brass Glow Table Lamp (×1)",
    total: 1849,
    date: "2026-12-29",
    status: "Pending"
  }
];


const DEFAULT_USERS = [
  { id: 1, name: "Rohan Verma", email: "rohan.verma@example.com", role: "Customer", active: true },
  { id: 2, name: "Ananya Iyer", email: "ananya.iyer@example.com", role: "Customer", active: true },
  { id: 3, name: "Vikram Singh", email: "vikram.singh@example.com", role: "Customer", active: true },
  { id: 4, name: "Priya Nair", email: "priya.admin@bazaarpulse.in", role: "Admin", active: true }
];


const CARD_GRADIENTS = [
  "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
  "linear-gradient(135deg, #dcfce7, #bbf7d0)",
  "linear-gradient(135deg, #ffedd5, #fed7aa)",
  "linear-gradient(135deg, #fce7f3, #fbcfe8)",
  "linear-gradient(135deg, #fef3c7, #fde68a)",
  "linear-gradient(135deg, #e0f2fe, #bae6fd)"
];


const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;


function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}


const state = {
  search: "",
  category: "All",
  sort: "featured",
  adminOpen: false,
  activeAdminTab: "products",
  products: loadStorage("bazaarpulse_products", [...DEFAULT_PRODUCTS]),
  orders: loadStorage("bazaarpulse_orders", [...DEFAULT_ORDERS]),
  users: loadStorage("bazaarpulse_users", [...DEFAULT_USERS]),
  cart: loadStorage("bazaarpulse_cart", [])
};


const els = {
  storeView: document.getElementById("storeView"),
  adminView: document.getElementById("adminView"),
  adminToggleBtn: document.getElementById("adminToggleBtn"),
  backToStoreBtn: document.getElementById("backToStoreBtn"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  categoryFilters: document.getElementById("categoryFilters"),
  sortSelect: document.getElementById("sortSelect"),
  resultsCount: document.getElementById("resultsCount"),
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  cartToggleBtn: document.getElementById("cartToggleBtn"),
  cartCloseBtn: document.getElementById("cartCloseBtn"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartCount: document.getElementById("cartCount"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartItems: document.getElementById("cartItems"),
  cartEmpty: document.getElementById("cartEmpty"),
  cartFooter: document.getElementById("cartFooter"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartShipping: document.getElementById("cartShipping"),
  freeShippingHint: document.getElementById("freeShippingHint"),
  cartTotal: document.getElementById("cartTotal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  toast: document.getElementById("toast"),
  // Admin Elements
  kpiRevenue: document.getElementById("kpiRevenue"),
  kpiProducts: document.getElementById("kpiProducts"),
  kpiOrders: document.getElementById("kpiOrders"),
  kpiUsers: document.getElementById("kpiUsers"),
  adminTabs: document.querySelectorAll(".admin-tab"),
  adminTabProducts: document.getElementById("adminTabProducts"),
  adminTabOrders: document.getElementById("adminTabOrders"),
  adminTabUsers: document.getElementById("adminTabUsers"),
  productForm: document.getElementById("productForm"),
  productFormTitle: document.getElementById("productFormTitle"),
  cancelProductEditBtn: document.getElementById("cancelProductEditBtn"),
  saveProductBtn: document.getElementById("saveProductBtn"),
  prodId: document.getElementById("prodId"),
  prodName: document.getElementById("prodName"),
  prodCategory: document.getElementById("prodCategory"),
  prodPrice: document.getElementById("prodPrice"),
  prodOldPrice: document.getElementById("prodOldPrice"),
  prodRating: document.getElementById("prodRating"),
  prodEmoji: document.getElementById("prodEmoji"),
  prodDesc: document.getElementById("prodDesc"),
  adminProductCount: document.getElementById("adminProductCount"),
  adminProductsBody: document.getElementById("adminProductsBody"),
  adminOrderCount: document.getElementById("adminOrderCount"),
  adminOrdersBody: document.getElementById("adminOrdersBody"),
  userForm: document.getElementById("userForm"),
  userName: document.getElementById("userName"),
  userEmail: document.getElementById("userEmail"),
  userRole: document.getElementById("userRole"),
  adminUserCount: document.getElementById("adminUserCount"),
  adminUsersBody: document.getElementById("adminUsersBody")
};


let toastTimer;


function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}


function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}


function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
}


function saveCart() {
  localStorage.setItem("bazaarpulse_cart", JSON.stringify(state.cart));
}


function saveProducts() {
  localStorage.setItem("bazaarpulse_products", JSON.stringify(state.products));
}


function saveOrders() {
  localStorage.setItem("bazaarpulse_orders", JSON.stringify(state.orders));
}


function saveUsers() {
  localStorage.setItem("bazaarpulse_users", JSON.stringify(state.users));
}


function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  const filtered = state.products.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.desc.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });


  if (state.sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  return filtered;
}


function renderProducts() {
  const list = getFilteredProducts();
  els.resultsCount.textContent = `Showing ${list.length} product${list.length === 1 ? "" : "s"}`;
  els.productGrid.innerHTML = "";


  if (list.length === 0) {
    els.emptyState.classList.remove("hidden");
    return;
  }
  els.emptyState.classList.add("hidden");


  list.forEach((product) => {
    const discount = Math.max(0, Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100));
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-media" style="background: ${product.bg}">
        <span class="discount-badge">${discount}% OFF</span>
        <span class="rating-badge">★ ${product.rating}</span>
        <span aria-hidden="true">${escapeHtml(product.emoji)}</span>
      </div>
      <div class="product-body">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <h3 class="product-title">${escapeHtml(product.name)}</h3>
        <p class="product-desc">${escapeHtml(product.desc)}</p>
        <div class="price-row">
          <span class="price-current">${formatINR(product.price)}</span>
          <span class="price-old">${formatINR(product.oldPrice)}</span>
        </div>
        <button class="btn-primary btn-block" data-add-id="${product.id}">Add to Cart</button>
      </div>
    `;
    els.productGrid.appendChild(card);
  });
}


function addToCart(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;


  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added "${product.name}" to cart`);
}


function updateQty(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;


  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }
  saveCart();
  renderCart();
}


function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}


function renderCart() {
  state.cart = state.cart.filter((entry) => state.products.some((p) => p.id === entry.id));
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCount.textContent = totalItems;
  els.cartDrawerCount.textContent = `(${totalItems})`;
  els.cartItems.innerHTML = "";


  if (state.cart.length === 0) {
    els.cartEmpty.classList.remove("hidden");
    els.cartFooter.classList.add("hidden");
    return;
  }


  els.cartEmpty.classList.add("hidden");
  els.cartFooter.classList.remove("hidden");


  let subtotal = 0;
  state.cart.forEach((entry) => {
    const product = state.products.find((p) => p.id === entry.id);
    if (!product) return;
    subtotal += product.price * entry.qty;


    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-thumb" style="background: ${product.bg}">${escapeHtml(product.emoji)}</div>
      <div class="cart-item-info">
        <div class="cart-item-title">${escapeHtml(product.name)}</div>
        <div class="cart-item-price">${formatINR(product.price)} × ${entry.qty}</div>
        <div class="qty-controls">
          <button data-qty-id="${product.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span>${entry.qty}</span>
          <button data-qty-id="${product.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item-btn" data-remove-id="${product.id}" aria-label="Remove item">Remove</button>
    `;
    els.cartItems.appendChild(row);
  });


  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  els.cartSubtotal.textContent = formatINR(subtotal);
  els.cartShipping.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
  els.freeShippingHint.textContent =
    shipping === 0
      ? "You unlocked FREE delivery!"
      : `Add ${formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for FREE delivery`;
  els.cartTotal.textContent = formatINR(subtotal + shipping);
}


function toggleCart(open) {
  els.cartDrawer.classList.toggle("open", open);
  els.cartDrawer.setAttribute("aria-hidden", String(!open));
  els.cartBackdrop.classList.toggle("hidden", !open);
}


/* ==================== ADMIN PANEL ==================== */


function toggleAdminView(open) {
  state.adminOpen = open;
  els.storeView.classList.toggle("hidden", open);
  els.adminView.classList.toggle("hidden", !open);
  els.adminToggleBtn.classList.toggle("active", open);
  if (open) {
    toggleCart(false);
    renderAdmin();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}


function switchAdminTab(tabName) {
  state.activeAdminTab = tabName;
  els.adminTabs.forEach((btn) => {
    const active = btn.dataset.adminTab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  els.adminTabProducts.classList.toggle("hidden", tabName !== "products");
  els.adminTabOrders.classList.toggle("hidden", tabName !== "orders");
  els.adminTabUsers.classList.toggle("hidden", tabName !== "users");
}


function renderAdminKpis() {
  const revenue = state.orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + Number(o.total), 0);
  els.kpiRevenue.textContent = formatINR(revenue);
  els.kpiProducts.textContent = state.products.length;
  els.kpiOrders.textContent = state.orders.length;
  els.kpiUsers.textContent = state.users.length;
}


function renderAdminProducts() {
  els.adminProductCount.textContent = `${state.products.length} item${state.products.length === 1 ? "" : "s"}`;
  els.adminProductsBody.innerHTML = state.products
    .map(
      (p) => `
      <tr>
        <td>
          <div class="table-product">
            <span class="table-emoji" style="background: ${p.bg}">${escapeHtml(p.emoji)}</span>
            <strong>${escapeHtml(p.name)}</strong>
          </div>
        </td>
        <td>${escapeHtml(p.category)}</td>
        <td><strong>${formatINR(p.price)}</strong> <span class="muted-text">${formatINR(p.oldPrice)}</span></td>
        <td>★ ${p.rating}</td>
        <td>
          <div class="row-actions">
            <button class="btn-secondary btn-sm" data-edit-product="${p.id}">Edit</button>
            <button class="btn-danger" data-delete-product="${p.id}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}


function renderAdminOrders() {
  els.adminOrderCount.textContent = `${state.orders.length} order${state.orders.length === 1 ? "" : "s"}`;
  const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
  els.adminOrdersBody.innerHTML = state.orders
    .map(
      (o) => `
      <tr>
        <td><strong>${escapeHtml(o.id)}</strong></td>
        <td>${escapeHtml(o.customer)}</td>
        <td>${escapeHtml(o.items)}</td>
        <td><strong>${formatINR(o.total)}</strong></td>
        <td>${escapeHtml(o.date)}</td>
        <td>
          <select class="status-select" data-order-status="${escapeHtml(o.id)}" aria-label="Order status for ${escapeHtml(o.id)}">
            ${statuses.map((s) => `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </td>
        <td>
          <button class="btn-danger" data-delete-order="${escapeHtml(o.id)}">Delete</button>
        </td>
      </tr>
    `
    )
    .join("");
}


function renderAdminUsers() {
  els.adminUserCount.textContent = `${state.users.length} user${state.users.length === 1 ? "" : "s"}`;
  els.adminUsersBody.innerHTML = state.users
    .map(
      (u) => `
      <tr>
        <td><strong>${escapeHtml(u.name)}</strong></td>
        <td>${escapeHtml(u.email)}</td>
        <td>
          <select class="status-select" data-user-role="${u.id}" aria-label="Role for ${escapeHtml(u.name)}">
            <option value="Customer" ${u.role === "Customer" ? "selected" : ""}>Customer</option>
            <option value="Admin" ${u.role === "Admin" ? "selected" : ""}>Admin</option>
          </select>
        </td>
        <td>
          <span class="status-badge ${u.active ? "status-active" : "status-blocked"}">
            ${u.active ? "Active" : "Blocked"}
          </span>
        </td>
        <td>
          <div class="row-actions">
            <button class="btn-secondary btn-sm" data-toggle-user="${u.id}">${u.active ? "Block" : "Unblock"}</button>
            <button class="btn-danger" data-delete-user="${u.id}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}


function renderAdmin() {
  renderAdminKpis();
  renderAdminProducts();
  renderAdminOrders();
  renderAdminUsers();
}


function resetProductForm() {
  els.productForm.reset();
  els.prodId.value = "";
  els.prodRating.value = "4.5";
  els.prodEmoji.value = "📦";
  els.productFormTitle.textContent = "Add New Product";
  els.saveProductBtn.textContent = "Add Product";
  els.cancelProductEditBtn.classList.add("hidden");
}


// Storefront Event Listeners
els.searchInput.addEventListener("input", (e) => {
  if (state.adminOpen) toggleAdminView(false);
  state.search = e.target.value;
  els.clearSearchBtn.classList.toggle("hidden", !state.search);
  renderProducts();
});


els.clearSearchBtn.addEventListener("click", () => {
  state.search = "";
  els.searchInput.value = "";
  els.clearSearchBtn.classList.add("hidden");
  renderProducts();
  els.searchInput.focus();
});


els.categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  state.category = btn.dataset.category;
  els.categoryFilters.querySelectorAll(".pill").forEach((pill) => {
    const active = pill === btn;
    pill.classList.toggle("active", active);
    pill.setAttribute("aria-selected", String(active));
  });
  renderProducts();
});


els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});


els.resetFiltersBtn.addEventListener("click", () => {
  state.search = "";
  state.category = "All";
  state.sort = "featured";
  els.searchInput.value = "";
  els.clearSearchBtn.classList.add("hidden");
  els.sortSelect.value = "featured";
  els.categoryFilters.querySelectorAll(".pill").forEach((pill) => {
    const active = pill.dataset.category === "All";
    pill.classList.toggle("active", active);
    pill.setAttribute("aria-selected", String(active));
  });
  renderProducts();
});


els.productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add-id]");
  if (!btn) return;
  addToCart(Number(btn.dataset.addId));
});


els.cartItems.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-qty-id]");
  if (qtyBtn) {
    updateQty(Number(qtyBtn.dataset.qtyId), Number(qtyBtn.dataset.delta));
    return;
  }
  const removeBtn = e.target.closest("[data-remove-id]");
  if (removeBtn) {
    removeFromCart(Number(removeBtn.dataset.removeId));
  }
});


els.cartToggleBtn.addEventListener("click", () => toggleCart(true));
els.cartCloseBtn.addEventListener("click", () => toggleCart(false));
els.cartBackdrop.addEventListener("click", () => toggleCart(false));


els.clearCartBtn.addEventListener("click", () => {
  state.cart = [];
  saveCart();
  renderCart();
  showToast("Cart cleared");
});


els.checkoutBtn.addEventListener("click", () => {
  if (state.cart.length === 0) return;


  let subtotal = 0;
  const itemSummary = state.cart
    .map((entry) => {
      const product = state.products.find((p) => p.id === entry.id);
      if (!product) return null;
      subtotal += product.price * entry.qty;
      return `${product.name} (×${entry.qty})`;
    })
    .filter(Boolean)
    .join(", ");


  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const newOrder = {
    id: "BP-" + Math.floor(1050 + Math.random() * 8900),
    customer: "Guest Shopper",
    items: itemSummary,
    total,
    date: new Date().toISOString().slice(0, 10),
    status: "Pending"
  };


  state.orders.unshift(newOrder);
  saveOrders();
  state.cart = [];
  saveCart();
  renderCart();
  if (state.adminOpen) renderAdmin();
  toggleCart(false);
  showToast(`Order ${newOrder.id} placed! Total: ${formatINR(total)}`);
});


// Admin Event Listeners
els.adminToggleBtn.addEventListener("click", () => toggleAdminView(!state.adminOpen));
els.backToStoreBtn.addEventListener("click", () => toggleAdminView(false));


els.adminTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchAdminTab(btn.dataset.adminTab));
});


els.cancelProductEditBtn.addEventListener("click", resetProductForm);


els.productForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const idVal = els.prodId.value;
  const payload = {
    name: els.prodName.value.trim(),
    category: els.prodCategory.value,
    price: Number(els.prodPrice.value),
    oldPrice: Number(els.prodOldPrice.value),
    rating: Number(els.prodRating.value),
    emoji: els.prodEmoji.value.trim() || "📦",
    desc: els.prodDesc.value.trim()
  };


  if (idVal) {
    const idx = state.products.findIndex((p) => p.id === Number(idVal));
    if (idx !== -1) {
      state.products[idx] = { ...state.products[idx], ...payload };
      showToast(`Updated "${payload.name}"`);
    }
  } else {
    const nextId = state.products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const bg = CARD_GRADIENTS[nextId % CARD_GRADIENTS.length];
    state.products.unshift({ id: nextId, bg, ...payload });
    showToast(`Added "${payload.name}"`);
  }


  saveProducts();
  resetProductForm();
  renderProducts();
  renderCart();
  renderAdmin();
});


els.adminProductsBody.addEventListener("click", (e) => {
  const editBtn = e.target.closest("[data-edit-product]");
  if (editBtn) {
    const product = state.products.find((p) => p.id === Number(editBtn.dataset.editProduct));
    if (!product) return;
    els.prodId.value = product.id;
    els.prodName.value = product.name;
    els.prodCategory.value = product.category;
    els.prodPrice.value = product.price;
    els.prodOldPrice.value = product.oldPrice;
    els.prodRating.value = product.rating;
    els.prodEmoji.value = product.emoji;
    els.prodDesc.value = product.desc;
    els.productFormTitle.textContent = `Edit Product: ${product.name}`;
    els.saveProductBtn.textContent = "Save Changes";
    els.cancelProductEditBtn.classList.remove("hidden");
    els.productForm.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }


  const deleteBtn = e.target.closest("[data-delete-product]");
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.deleteProduct);
    state.products = state.products.filter((p) => p.id !== id);
    saveProducts();
    renderProducts();
    renderCart();
    renderAdmin();
    showToast("Product removed");
  }
});


els.adminOrdersBody.addEventListener("change", (e) => {
  const select = e.target.closest("[data-order-status]");
  if (!select) return;
  const order = state.orders.find((o) => o.id === select.dataset.orderStatus);
  if (!order) return;
  order.status = select.value;
  saveOrders();
  renderAdminKpis();
  showToast(`Order ${order.id} marked as ${order.status}`);
});


els.adminOrdersBody.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest("[data-delete-order]");
  if (!deleteBtn) return;
  const id = deleteBtn.dataset.deleteOrder;
  state.orders = state.orders.filter((o) => o.id !== id);
  saveOrders();
  renderAdmin();
  showToast(`Order ${id} deleted`);
});


els.userForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nextId = state.users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
  const newUser = {
    id: nextId,
    name: els.userName.value.trim(),
    email: els.userEmail.value.trim(),
    role: els.userRole.value,
    active: true
  };
  state.users.unshift(newUser);
  saveUsers();
  els.userForm.reset();
  renderAdmin();
  showToast(`User "${newUser.name}" added`);
});


els.adminUsersBody.addEventListener("change", (e) => {
  const select = e.target.closest("[data-user-role]");
  if (!select) return;
  const user = state.users.find((u) => u.id === Number(select.dataset.userRole));
  if (!user) return;
  user.role = select.value;
  saveUsers();
  showToast(`${user.name} role updated to ${user.role}`);
});


els.adminUsersBody.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest("[data-toggle-user]");
  if (toggleBtn) {
    const user = state.users.find((u) => u.id === Number(toggleBtn.dataset.toggleUser));
    if (!user) return;
    user.active = !user.active;
    saveUsers();
    renderAdminUsers();
    showToast(`${user.name} ${user.active ? "unblocked" : "blocked"}`);
    return;
  }


  const deleteBtn = e.target.closest("[data-delete-user]");
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.deleteUser);
    state.users = state.users.filter((u) => u.id !== id);
    saveUsers();
    renderAdmin();
    showToast("User deleted");
  }
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleCart(false);
});


// Initial render
renderProducts();
renderCart();
renderAdmin();
