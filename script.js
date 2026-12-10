const products = [
  { id: "naruto", name: "Naruto Uzumaki", anime: "Naruto", price: 1899, rating: 4.9, accent: "#ff963f", dark: "#3b201b", glow: "rgba(255,140,52,.28)", symbol: "火", tag: "FAN FAVOURITE" },
  { id: "sasuke", name: "Sasuke Uchiha", anime: "Naruto", price: 2099, rating: 4.8, accent: "#8c78ff", dark: "#1c1c3e", glow: "rgba(104,104,255,.28)", symbol: "⚡", tag: "LIMITED DROP" },
  { id: "itachi", name: "Itachi Uchiha", anime: "Naruto", price: 2299, rating: 5.0, accent: "#e44c63", dark: "#351820", glow: "rgba(226,62,92,.28)", symbol: "朱", tag: "TOP RATED" },
  { id: "kakashi", name: "Kakashi Hatake", anime: "Naruto", price: 1999, rating: 4.9, accent: "#65c8e4", dark: "#132e3a", glow: "rgba(72,187,223,.27)", symbol: "雷", tag: "FAN FAVOURITE" },
  { id: "goku", name: "Goku", anime: "Dragon Ball", price: 2499, rating: 4.9, accent: "#ff8c43", dark: "#40241a", glow: "rgba(255,132,54,.31)", symbol: "龍", tag: "BEST SELLER" },
  { id: "vegeta", name: "Vegeta", anime: "Dragon Ball", price: 2399, rating: 4.8, accent: "#68a7ff", dark: "#172640", glow: "rgba(73,134,242,.3)", symbol: "王", tag: "FAN FAVOURITE" },
  { id: "luffy", name: "Monkey D. Luffy", anime: "One Piece", price: 1799, rating: 4.9, accent: "#ff5d70", dark: "#3e1a2b", glow: "rgba(255,69,106,.29)", symbol: "☠", tag: "BEST SELLER" },
  { id: "zoro", name: "Roronoa Zoro", anime: "One Piece", price: 1999, rating: 4.8, accent: "#68d396", dark: "#183524", glow: "rgba(69,205,127,.29)", symbol: "三", tag: "FAN FAVOURITE" },
  { id: "gojo", name: "Satoru Gojo", anime: "Jujutsu Kaisen", price: 2699, rating: 5.0, accent: "#77d9fa", dark: "#153146", glow: "rgba(82,195,245,.31)", symbol: "無", tag: "LIMITED DROP" },
  { id: "sukuna", name: "Ryomen Sukuna", anime: "Jujutsu Kaisen", price: 2599, rating: 4.9, accent: "#ed627e", dark: "#401a2a", glow: "rgba(234,67,108,.3)", symbol: "呪", tag: "TOP RATED" },
  { id: "tanjiro", name: "Tanjiro Kamado", anime: "Demon Slayer", price: 2199, rating: 4.9, accent: "#55d3bb", dark: "#153631", glow: "rgba(58,207,181,.28)", symbol: "水", tag: "FAN FAVOURITE" },
  { id: "levi", name: "Levi Ackerman", anime: "Attack on Titan", price: 2499, rating: 4.9, accent: "#b1a0d8", dark: "#292337", glow: "rgba(161,135,205,.27)", symbol: "兵", tag: "TOP RATED" }
];

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const resultsSummary = document.querySelector("#resultsSummary");
const emptyState = document.querySelector("#emptyState");
const clearFilters = document.querySelector("#clearFilters");
const cartDrawer = document.querySelector("#cartDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartSummary = document.querySelector("#cartSummary");
const toastRegion = document.querySelector("#toastRegion");
const wishlistToggle = document.querySelector("#wishlistToggle");
const categoryButtons = [...document.querySelectorAll(".filter-chip")];

let activeCategory = "All";
let wishlistOnly = false;
let cart = loadSaved("anime-world-cart", {});
let wishlist = new Set(loadSaved("anime-world-wishlist", []));

function loadSaved(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.warn(`Could not load ${key} from local storage.`, error);
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage.`, error);
    showToast("Your browser could not save this change.");
  }
}

function productArtwork(product, className = "") {
  return `<div class="product-art ${className}" style="--art-accent:${product.accent};--art-dark:${product.dark};--art-glow:${product.glow}" role="img" aria-label="Stylized collectible artwork for ${product.name}">
    <span class="product-tag">${product.tag}</span>
    <span class="art-glyph" aria-hidden="true">${product.symbol}</span>
    <span class="art-orbit" aria-hidden="true"></span>
    <span class="art-figure" aria-hidden="true"><span class="figure-hair"></span><span class="figure-face"></span><span class="figure-body"></span></span>
  </div>`;
}

function filteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.anime === activeCategory;
    const matchesSearch = `${product.name} ${product.anime}`.toLowerCase().includes(query);
    const matchesWishlist = !wishlistOnly || wishlist.has(product.id);
    return matchesCategory && matchesSearch && matchesWishlist;
  });

  if (sortSelect.value === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") visible = visible.sort((a, b) => b.rating - a.rating);
  return visible;
}

function renderProducts() {
  const visible = filteredProducts();
  productGrid.innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay:${Math.min(index * 35, 245)}ms">
      ${productArtwork(product)}
      <button class="product-wish ${wishlist.has(product.id) ? "is-active" : ""}" data-wishlist="${product.id}" aria-label="${wishlist.has(product.id) ? "Remove" : "Add"} ${product.name} ${wishlist.has(product.id) ? "from" : "to"} wishlist" aria-pressed="${wishlist.has(product.id)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
      </button>
      <div class="product-info">
        <p class="product-series">${product.anime}</p>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-rating">★ ${product.rating} <span>(38)</span></span></div>
        <p class="product-price">${money.format(product.price)} <small>INCL. GST</small></p>
        <div class="product-actions"><button class="add-cart" data-add="${product.id}">ADD TO CART</button><button class="buy-now" data-buy="${product.id}">BUY NOW ↗</button></div>
      </div>
    </article>`).join("");

  productGrid.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  const filterActive = activeCategory !== "All" || searchInput.value.trim() || wishlistOnly;
  resultsSummary.textContent = wishlistOnly
    ? `Showing ${visible.length} wishlist ${visible.length === 1 ? "favourite" : "favourites"}`
    : filterActive
      ? `Showing ${visible.length} ${visible.length === 1 ? "find" : "finds"}`
      : "Showing all fan favourites";
  clearFilters.hidden = !filterActive;
  wishlistToggle.classList.toggle("is-active", wishlistOnly);
  wishlistToggle.setAttribute("aria-pressed", String(wishlistOnly));
  updateWishlistCount();
}

function updateWishlistCount() {
  const count = document.querySelector("#wishlistCount");
  count.textContent = wishlist.size;
  count.hidden = wishlist.size === 0;
}

function toggleWishlist(id) {
  const product = products.find((item) => item.id === id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast(`${product.name} removed from your wishlist.`);
  } else {
    wishlist.add(id);
    showToast(`${product.name} saved to your wishlist.`);
  }
  saveState("anime-world-wishlist", [...wishlist]);
  renderProducts();
}

function addToCart(id, quantity = 1) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  cart[id] = (cart[id] || 0) + quantity;
  saveState("anime-world-cart", cart);
  renderCart();
  showToast(`${product.name} added to your cart.`);
}

function setQuantity(id, quantity) {
  if (quantity <= 0) delete cart[id];
  else cart[id] = quantity;
  saveState("anime-world-cart", cart);
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart).filter(([id, quantity]) => products.some((product) => product.id === id) && quantity > 0);
  cart = Object.fromEntries(entries);
  const totalQuantity = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [id, quantity]) => sum + products.find((product) => product.id === id).price * quantity, 0);
  document.querySelector("#cartCount").textContent = totalQuantity;
  document.querySelector("#drawerCount").textContent = `(${totalQuantity})`;
  document.querySelector("#cartTotal").textContent = money.format(subtotal);
  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `<article class="cart-row">
      <div class="cart-thumb" style="--art-accent:${product.accent};--art-dark:${product.dark};--art-glow:${product.glow}" aria-hidden="true">${product.symbol}</div>
      <div class="cart-product-info"><h3>${product.name}</h3><p>${product.anime} · ${money.format(product.price)}</p><div class="quantity-control" aria-label="${product.name} quantity">
        <button data-quantity="${id}" data-change="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${quantity}</span><button data-quantity="${id}" data-change="1" aria-label="Increase ${product.name} quantity">+</button>
      </div></div>
      <div class="cart-row-end"><span class="cart-row-price">${money.format(product.price * quantity)}</span><button class="remove-item" data-remove="${id}">Remove</button></div>
    </article>`;
  }).join("");
  const isEmpty = entries.length === 0;
  cartEmpty.classList.toggle("is-visible", isEmpty);
  cartSummary.hidden = isEmpty;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<span class="toast-mark" aria-hidden="true">✓</span><span></span>`;
  toast.querySelector("span:last-child").textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.hidden = false;
  document.body.classList.add("drawer-open");
  requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
  document.querySelector("#closeCart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("is-visible");
  document.body.classList.remove("drawer-open");
  window.setTimeout(() => { if (!cartDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 250);
}

function resetFilters() {
  activeCategory = "All";
  wishlistOnly = false;
  searchInput.value = "";
  sortSelect.value = "featured";
  categoryButtons.forEach((button) => {
    const isActive = button.dataset.category === "All";
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
}

categoryButtons.forEach((button) => button.addEventListener("click", () => {
  activeCategory = button.dataset.category;
  wishlistOnly = false;
  categoryButtons.forEach((chip) => {
    const isActive = chip === button;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
}));

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
clearFilters.addEventListener("click", resetFilters);
document.querySelector("#emptyReset").addEventListener("click", resetFilters);
wishlistToggle.addEventListener("click", () => {
  wishlistOnly = !wishlistOnly;
  renderProducts();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});
productGrid.addEventListener("click", (event) => {
  const wishButton = event.target.closest("[data-wishlist]");
  const addButton = event.target.closest("[data-add]");
  const buyButton = event.target.closest("[data-buy]");
  if (wishButton) toggleWishlist(wishButton.dataset.wishlist);
  if (addButton) addToCart(addButton.dataset.add);
  if (buyButton) {
    addToCart(buyButton.dataset.buy);
    openCart();
  }
});
cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) setQuantity(quantityButton.dataset.quantity, (cart[quantityButton.dataset.quantity] || 0) + Number(quantityButton.dataset.change));
  if (removeButton) {
    const product = products.find((item) => item.id === removeButton.dataset.remove);
    setQuantity(removeButton.dataset.remove, 0);
    showToast(`${product.name} removed from your cart.`);
  }
});
document.querySelector("#openCart").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector("#continueShopping").addEventListener("click", () => {
  closeCart();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#checkoutButton").addEventListener("click", () => {
  const total = document.querySelector("#cartTotal").textContent;
  cart = {};
  saveState("anime-world-cart", cart);
  renderCart();
  closeCart();
  showToast(`Order placed! Your anime finds are on their way. Total: ${total}`);
});
document.querySelector("#menuToggle").addEventListener("click", (event) => {
  const menu = document.querySelector(".main-nav");
  const isOpen = menu.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  document.querySelector("#menuToggle").setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
});

renderProducts();
renderCart();
