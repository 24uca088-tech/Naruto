"use strict";

const characters = [
  { id: "naruto-uzumaki", name: "Naruto Uzumaki", anime: "Naruto", series: "Naruto Shippuden", description: "The loud-hearted ninja who never gives up on his dream of becoming Hokage.", tone: "#b5442d", accent: "#ff914f", hair: "spikes", mark: "火", rank: "01" },
  { id: "sasuke-uchiha", name: "Sasuke Uchiha", anime: "Naruto", series: "Naruto Shippuden", description: "A prodigy driven by his past, chasing power on his own path to redemption.", tone: "#393c6d", accent: "#9b85ff", hair: "fringe", mark: "雷", rank: "02" },
  { id: "itachi-uchiha", name: "Itachi Uchiha", anime: "Naruto", series: "Naruto Shippuden", description: "A quiet genius whose greatest sacrifice was hidden behind an impossible choice.", tone: "#5b1d32", accent: "#f45a5e", hair: "long", mark: "月", rank: "03" },
  { id: "kakashi-hatake", name: "Kakashi Hatake", anime: "Naruto", series: "Naruto Shippuden", description: "The copy ninja: cool under pressure, sharp in battle, loyal to his team.", tone: "#384751", accent: "#72c4d2", hair: "spikes", mark: "忍", rank: "04" },
  { id: "pain", name: "Pain", anime: "Naruto", series: "Naruto Shippuden", description: "A formidable leader who sought to make the world understand the cost of war.", tone: "#522337", accent: "#f06757", hair: "spikes", mark: "輪", rank: "05" },
  { id: "madara-uchiha", name: "Madara Uchiha", anime: "Naruto", series: "Naruto Shippuden", description: "A legendary shinobi whose ambition changed the course of the ninja world.", tone: "#602e28", accent: "#ff784b", hair: "long", mark: "影", rank: "06" },
  { id: "goku", name: "Goku", anime: "Dragon Ball", series: "Dragon Ball Z", description: "A Saiyan warrior with an endless appetite for friendship, food, and a good fight.", tone: "#9a4324", accent: "#ffba4b", hair: "spikes", mark: "悟", rank: "07" },
  { id: "vegeta", name: "Vegeta", anime: "Dragon Ball", series: "Dragon Ball Z", description: "The proud Prince of all Saiyans, forever pushing beyond his own limits.", tone: "#27465e", accent: "#62d1e8", hair: "crown", mark: "王", rank: "08" },
  { id: "luffy", name: "Monkey D. Luffy", anime: "One Piece", series: "One Piece", description: "A fearless captain chasing the ultimate treasure with his crew by his side.", tone: "#87412a", accent: "#ffae62", hair: "messy", mark: "☠", rank: "09" },
  { id: "zoro", name: "Roronoa Zoro", anime: "One Piece", series: "One Piece", description: "A steadfast swordsman with an unshakable promise and a famously poor sense of direction.", tone: "#34503c", accent: "#81ca76", hair: "short", mark: "三", rank: "10" },
  { id: "gojo-satoru", name: "Gojo Satoru", anime: "Jujutsu Kaisen", series: "Jujutsu Kaisen", description: "The strongest sorcerer in the room, with a playful grin and limitless potential.", tone: "#354b80", accent: "#91baff", hair: "spikes", mark: "無", rank: "11" },
  { id: "sukuna", name: "Ryomen Sukuna", anime: "Jujutsu Kaisen", series: "Jujutsu Kaisen", description: "A fearsome ancient curse whose presence commands attention in every era.", tone: "#701f38", accent: "#ff637d", hair: "short", mark: "呪", rank: "12" },
  { id: "tanjiro", name: "Tanjiro Kamado", anime: "Other", series: "Demon Slayer", description: "A kind-hearted swordsman who fights with courage and an extraordinary sense of smell.", tone: "#244a4c", accent: "#72d3c4", hair: "messy", mark: "滅", rank: "13" },
  { id: "levi-ackerman", name: "Levi Ackerman", anime: "Other", series: "Attack on Titan", description: "Humanity's sharpest soldier: disciplined, relentless, and always ready for the fight.", tone: "#42414c", accent: "#c5bdd7", hair: "short", mark: "兵", rank: "14" }
];

const products = [
  { id: "shinobi-figure", name: "Shinobi Legends Collectible Figure", type: "Figures", anime: "Naruto", price: 2499, original: 3299, rating: "4.9", reviews: 128, discount: "24% OFF", art: "figure", tone: "#54252a", glow: "#de6544", tag: "BEST SELLER" },
  { id: "cursed-oversized-tee", name: "Cursed Energy Oversized Tee", type: "Apparel", anime: "Jujutsu Kaisen", price: 1199, original: 1599, rating: "4.8", reviews: 94, discount: "25% OFF", art: "tee", tone: "#2c1e39", glow: "#8b5ed3", tag: "FAN FAVORITE" },
  { id: "pirate-crew-poster", name: "Grand Line Crew Art Print", type: "Art & Decor", anime: "One Piece", price: 799, original: 1099, rating: "4.7", reviews: 61, discount: "27% OFF", art: "poster", tone: "#213b36", glow: "#51b896", tag: "LIMITED PRINT" },
  { id: "super-saiyan-figure", name: "Saiyan Ascension Figure", type: "Figures", anime: "Dragon Ball", price: 2899, original: 3699, rating: "4.9", reviews: 107, discount: "22% OFF", art: "figure", tone: "#55351e", glow: "#ffb83c", tag: "BEST SELLER" },
  { id: "moonlit-hoodie", name: "Moonlit Shinobi Fleece Hoodie", type: "Apparel", anime: "Naruto", price: 2199, original: 2799, rating: "4.8", reviews: 76, discount: "21% OFF", art: "hoodie", tone: "#281c32", glow: "#a253ad", tag: "NEW DROP" },
  { id: "domain-mousepad", name: "Domain Expansion Desk Mat", type: "Accessories", anime: "Jujutsu Kaisen", price: 999, original: 1299, rating: "4.6", reviews: 48, discount: "23% OFF", art: "mat", tone: "#26213b", glow: "#745edd", tag: "NEW DROP" },
  { id: "captain-straw-hat", name: "Captain's Keepsake Keychain", type: "Accessories", anime: "One Piece", price: 449, original: 599, rating: "4.7", reviews: 82, discount: "25% OFF", art: "keychain", tone: "#483327", glow: "#e09443", tag: "FAN FAVORITE" },
  { id: "dreamscape-wallpaper", name: "Neon Dreamscape Digital Art", type: "Art & Decor", anime: "Anime World", price: 299, original: 499, rating: "4.8", reviews: 39, discount: "40% OFF", art: "wallpaper", tone: "#282042", glow: "#b14eaa", tag: "DIGITAL DROP" }
];

const storageKeys = {
  cart: "anime-world-cart",
  wishlist: "anime-world-wishlist",
  collection: "anime-world-characters"
};

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(value)) throw new TypeError("Expected a list in local storage.");
    return value;
  } catch (error) {
    console.error(`Could not read ${key} from local storage.`, error);
    return [];
  }
}

let cart = readStoredArray(storageKeys.cart).filter(item => item && typeof item.id === "string" && Number.isInteger(item.quantity) && item.quantity > 0);
let wishlist = readStoredArray(storageKeys.wishlist).filter(id => typeof id === "string");
let collection = readStoredArray(storageKeys.collection).filter(id => typeof id === "string");
let activeCharacterFilter = "All";
let activeProductFilter = "All";
let searchTerm = "";
let drawerMode = "cart";
let modalCharacterId = null;
let toastTimer = 0;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const characterGrid = $("#character-grid");
const productGrid = $("#product-grid");
const arrivalGrid = $("#new-arrivals-grid");
const cartDrawer = $("#cart-drawer");
const drawerBackdrop = $("#drawer-backdrop");
const modal = $("#character-modal");
const modalBackdrop = $("#modal-backdrop");
const toastRegion = $("#toast-region");

function escapeXml(value) {
  return String(value).replace(/[<>&'"]/g, character => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;"
  })[character]);
}

function portraitSvg(person, compact = false) {
  const accent = person.accent;
  const mark = escapeXml(person.mark);
  const name = escapeXml(person.name.toUpperCase());
  const fringe = person.hair === "long"
    ? '<path d="M183 242 166 410l28 52 15-174m187-39 17 161-25 51-16-166" fill="#111018"/>'
    : person.hair === "crown"
      ? '<path d="m177 227 24-105 36 68 45-92 26 90 48-84 17 104-31 50H199z" fill="#101018"/>'
      : person.hair === "short"
        ? '<path d="m178 242 16-87 30 47 23-63 25 48 32-50 24 61 39-48 21 93-36 37H205z" fill="#111018"/>'
        : '<path d="m174 247 22-111 35 67 34-103 28 90 43-74 17 94 48-68-10 115-42 38H198z" fill="#111018"/>';
  const collar = person.id === "pain" || person.id === "itachi-uchiha" || person.id === "madara-uchiha"
    ? `<path d="M178 382 125 431l-30 248h410l-30-248-57-49-33 86H210z" fill="#151118" stroke="${accent}" stroke-opacity=".4" stroke-width="2"/><path d="m208 410 54 74 51-74 24 112-73 26-75-26z" fill="#311923"/>`
    : `<path d="m183 395-67 58-43 226h414l-43-226-67-58-38 86h-118z" fill="#15161d" stroke="${accent}" stroke-opacity=".55" stroke-width="2"/><path d="m221 414 42 57 43-57 30 265H188z" fill="#25252d"/>`;
  const faceMarks = person.id === "itachi-uchiha" || person.id === "pain" || person.id === "sukuna"
    ? `<path d="m210 319 17 12-15 18m128-30-17 12 15 18m-128 36 14 9m105-9-14 9" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>`
    : `<path d="m216 330 20 2m99-2-20 2" stroke="#1b1721" stroke-width="4" stroke-linecap="round"/>`;
  const ornaments = Array.from({ length: 10 }, (_, index) => {
    const x = 35 + (index * 71) % 530;
    const y = 55 + (index * 107) % 410;
    return `<circle cx="${x}" cy="${y}" r="${index % 3 === 0 ? 2 : 1}" fill="${accent}" opacity=".72"><animate attributeName="opacity" values=".25;.8;.25" dur="${2 + index % 3}s" repeatCount="indefinite"/></circle>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700" role="img" aria-label="${name}">
    <defs><linearGradient id="bg" x1="20" y1="0" x2="540" y2="700" gradientUnits="userSpaceOnUse"><stop stop-color="${person.tone}"/><stop offset="1" stop-color="#111116"/></linearGradient><radialGradient id="glow"><stop stop-color="${accent}" stop-opacity=".45"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient><linearGradient id="face" x1="240" y1="210" x2="350" y2="430" gradientUnits="userSpaceOnUse"><stop stop-color="#edc3aa"/><stop offset="1" stop-color="#9b6b64"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="30"/></filter></defs>
    <path fill="url(#bg)" d="M0 0h600v700H0z"/><ellipse cx="314" cy="298" rx="206" ry="230" fill="url(#glow)"/>
    <circle cx="300" cy="300" r="205" fill="none" stroke="#fff" stroke-opacity=".11"/><circle cx="300" cy="300" r="170" fill="none" stroke="${accent}" stroke-opacity=".23"/>
    <path d="m0 524 110-145 66 81 72-132 93 118 79-93 180 173v174H0z" fill="#111116" opacity=".76"/>
    ${ornaments}
    <path d="M204 205c12-72 66-112 139-95 61 14 93 65 84 150l-16 95c-8 64-49 111-110 112-66 1-112-54-116-125l-8-137z" fill="url(#face)"/>
    ${fringe}
    <path d="M217 316c20-18 44-21 62-8m80 0c18-13 42-10 62 8" stroke="#211922" stroke-width="7" stroke-linecap="round"/>
    <path d="m236 341 25 2m123-2-25 2" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
    <path d="M291 356 280 390l24 5m-38 27c22 9 44 9 67 0" stroke="#573943" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${faceMarks}${collar}
    <path d="M134 700c18-127 64-195 119-225l45 44 43-44c65 39 106 108 126 225z" fill="none" stroke="${accent}" stroke-opacity=".42" stroke-width="2"/>
    <path d="M25 25h34v2H27v32h-2zm550 0h-34v2h32v32h2zM25 675h34v-2H27v-32h-2zm550 0h-34v-2h32v-32h2z" fill="${accent}" opacity=".76"/>
    <text x="35" y="648" fill="#fff" fill-opacity=".08" font-family="Arial,sans-serif" font-size="112" font-weight="800">${mark}</text>
    ${compact ? "" : `<text x="300" y="674" text-anchor="middle" fill="#fff" fill-opacity=".7" font-family="Arial,sans-serif" font-size="10" letter-spacing="3">${name}</text>`}
  </svg>`;
}

function productSvg(product) {
  const title = escapeXml(product.name.toUpperCase());
  const symbol = product.anime === "Jujutsu Kaisen" ? "呪" : product.anime === "One Piece" ? "☠" : product.anime === "Dragon Ball" ? "龍" : "火";
  let object;
  if (product.art === "tee" || product.art === "hoodie") {
    object = `<path d="m206 201 59-35 35 22 35-22 60 35 58 76-56 39-32-37v198H236V279l-32 37-56-39 58-76Z" fill="#17161e" stroke="${product.glow}" stroke-opacity=".77" stroke-width="3"/><path d="m272 170 28 18 28-18-8 47h-40z" fill="#25222c"/><path d="M259 300h82v82h-82z" fill="none" stroke="${product.glow}" stroke-opacity=".7"/><text x="300" y="356" text-anchor="middle" fill="${product.glow}" font-family="Arial,sans-serif" font-size="46">${symbol}</text>`;
  } else if (product.art === "poster" || product.art === "wallpaper") {
    object = `<path d="M175 114h250v420H175z" fill="#15141c" stroke="${product.glow}" stroke-width="3"/><path d="M195 134h210v380H195z" fill="url(#poster)"/><circle cx="300" cy="300" r="84" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="2"/><path d="M213 412 266 315l40 56 48-87 54 128z" fill="#100f15" opacity=".9"/><text x="300" y="268" text-anchor="middle" fill="#fff" fill-opacity=".78" font-family="Arial,sans-serif" font-size="75">${symbol}</text><text x="300" y="481" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="12" letter-spacing="3">ANIME WORLD</text>`;
  } else if (product.art === "mat") {
    object = `<path d="M103 220h394v270H103z" rx="15" fill="#17151d" stroke="${product.glow}" stroke-width="3"/><path d="M118 235h364v240H118z" fill="url(#poster)"/><circle cx="300" cy="354" r="83" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><text x="300" y="382" text-anchor="middle" fill="${product.glow}" font-family="Arial,sans-serif" font-size="86">${symbol}</text><path d="M103 490c40 15 345 15 394 0" stroke="#fff" stroke-opacity=".18" stroke-width="4"/>`;
  } else if (product.art === "keychain") {
    object = `<circle cx="300" cy="160" r="46" fill="none" stroke="#d7c6a6" stroke-width="12"/><path d="M300 206v50" stroke="#d7c6a6" stroke-width="10"/><path d="M241 250c0-23 27-40 59-40s59 17 59 40v150c0 39-26 66-59 66s-59-27-59-66z" fill="#17151b" stroke="${product.glow}" stroke-width="4"/><circle cx="300" cy="321" r="43" fill="none" stroke="${product.glow}" stroke-opacity=".6" stroke-width="3"/><text x="300" y="346" text-anchor="middle" fill="${product.glow}" font-family="Arial,sans-serif" font-size="50">${symbol}</text>`;
  } else {
    object = `<ellipse cx="300" cy="538" rx="139" ry="21" fill="#050508" opacity=".5"/><path d="M250 408h100v129H250z" fill="#25212a" stroke="${product.glow}" stroke-width="3"/><path d="M222 193c8-61 40-96 78-96s70 35 78 96l-15 150-21 83h-84l-21-83z" fill="#17151d" stroke="${product.glow}" stroke-width="4"/><path d="m234 188 42-22 24 26 24-26 42 22-23 70-43 14-43-14z" fill="#26212b"/><circle cx="278" cy="236" r="6" fill="${product.glow}"/><circle cx="322" cy="236" r="6" fill="${product.glow}"/><path d="M280 267h40" stroke="#fff" stroke-opacity=".6" stroke-width="4"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" aria-hidden="true"><defs><linearGradient id="surface" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse"><stop stop-color="${product.tone}"/><stop offset="1" stop-color="#14131a"/></linearGradient><radialGradient id="shine"><stop stop-color="${product.glow}" stop-opacity=".4"/><stop offset="1" stop-color="${product.glow}" stop-opacity="0"/></radialGradient><linearGradient id="poster" x1="200" y1="130" x2="400" y2="500" gradientUnits="userSpaceOnUse"><stop stop-color="${product.tone}"/><stop offset="1" stop-color="#13121a"/></linearGradient></defs><path fill="url(#surface)" d="M0 0h600v600H0z"/><ellipse cx="300" cy="285" rx="255" ry="230" fill="url(#shine)"/><circle cx="300" cy="295" r="215" fill="none" stroke="#fff" stroke-opacity=".1"/><circle cx="300" cy="295" r="178" fill="none" stroke="${product.glow}" stroke-opacity=".2"/>${object}<path d="M18 18h27v2H20v25h-2zm564 0h-27v2h25v25h2zM18 582h27v-2H20v-25h-2zm564 0h-27v-2h25v-25h2z" fill="${product.glow}" opacity=".72"/><text x="300" y="570" text-anchor="middle" fill="#fff" fill-opacity=".47" font-family="Arial,sans-serif" font-size="9" letter-spacing="3">${title}</text></svg>`;
}

function svgData(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function matchingCharacters() {
  const query = searchTerm.toLowerCase();
  return characters.filter(person => {
    const categoryMatch = activeCharacterFilter === "All"
      || (activeCharacterFilter === "Other" ? person.anime === "Other" : person.anime === activeCharacterFilter);
    const textMatch = !query || `${person.name} ${person.series} ${person.description} ${person.anime}`.toLowerCase().includes(query);
    return categoryMatch && textMatch;
  });
}

function renderCharacters() {
  const visible = matchingCharacters();
  $("#character-result-count").textContent = `${visible.length} ${visible.length === 1 ? "legend" : "legends"}`;
  if (!visible.length) {
    characterGrid.innerHTML = '<div class="character-empty">No characters found. Try another name or anime.</div>';
    return;
  }
  characterGrid.innerHTML = visible.map(person => `
    <article class="character-card" data-character="${person.id}" style="--tone:${person.tone};--glow:${person.accent};animation-delay:${(Number(person.rank) % 7) * 35}ms">
      <div class="character-art">${portraitSvg(person)}</div>
      <span class="character-number">AW / ${person.rank}</span>
      <span class="character-universe">${person.series.toUpperCase()}</span>
      <div class="character-card-content">
        <span class="series-name">${person.anime}</span>
        <h3>${person.name}</h3>
        <p>${person.description}</p>
        <div class="character-card-actions">
          <button class="character-details" data-character-action="details" data-id="${person.id}">VIEW DETAILS ↗</button>
          <button class="character-collect ${collection.includes(person.id) ? "is-collected" : ""}" data-character-action="collect" data-id="${person.id}">${collection.includes(person.id) ? "✓ COLLECTED" : "＋ COLLECT"}</button>
        </div>
      </div>
    </article>`).join("");
}

function productMarkup(product, index) {
  const saved = wishlist.includes(product.id);
  return `<article class="product-card" data-product="${product.id}" style="--product-tone:${product.tone};--product-glow:${product.glow};animation-delay:${index * 40}ms">
    <div class="product-visual">
      ${productSvg(product)}
      <span class="product-discount">${product.discount}</span>
      <button class="wishlist-button ${saved ? "is-saved" : ""}" data-product-action="wishlist" data-id="${product.id}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${saved ? "♥" : "♡"}</button>
      <button class="product-quick-add" data-product-action="cart" data-id="${product.id}">ADD TO CART</button>
    </div>
    <div class="product-info">
      <span class="product-category">${product.type} · ${product.tag}</span>
      <h3>${product.name}</h3>
      <div class="product-rating"><span aria-label="${product.rating} out of 5 stars">★★★★★</span><small>${product.rating} (${product.reviews})</small></div>
      <div class="product-price-row"><span class="product-price">${formatRupees(product.price)} <s>${formatRupees(product.original)}</s></span><button class="buy-now" data-product-action="buy" data-id="${product.id}">BUY NOW ↗</button></div>
    </div>
  </article>`;
}

function matchingProducts() {
  const query = searchTerm.toLowerCase();
  let visible = products.filter(product => {
    const typeMatch = activeProductFilter === "All" || product.type === activeProductFilter;
    const textMatch = !query || `${product.name} ${product.type} ${product.anime} ${product.tag}`.toLowerCase().includes(query);
    return typeMatch && textMatch;
  });
  const sort = $("#sort-products").value;
  if (sort === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sort === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  return visible;
}

function renderProducts() {
  const visible = matchingProducts();
  productGrid.innerHTML = visible.length
    ? visible.map(productMarkup).join("")
    : '<div class="product-empty">No merchandise matched your search. Try another title or category.</div>';
  const arrivals = products.filter(product => product.tag === "NEW DROP");
  arrivalGrid.innerHTML = arrivals.map(productMarkup).join("");
}

function formatRupees(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} to local storage.`, error);
    showToast("Your browser couldn't save this change.");
    return false;
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 220);
  }, 2700);
}

function updateCounts() {
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  $("#cart-count").textContent = quantity > 99 ? "99+" : String(quantity);
  $("#wishlist-count").textContent = wishlist.length > 99 ? "99+" : String(wishlist.length);
  $("#drawer-item-count").textContent = `(${quantity})`;
  $("#cart-total").textContent = formatRupees(cart.reduce((total, item) => {
    const product = products.find(candidate => candidate.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0));
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

function addToCart(id, quantity = 1) {
  const product = getProduct(id);
  if (!product) {
    console.error(`Cannot add unknown product "${id}" to cart.`);
    showToast("That item is unavailable right now.");
    return;
  }
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, quantity });
  persist(storageKeys.cart, cart);
  renderCart();
  showToast(`${product.name} added to your cart.`);
}

function buyNow(id) {
  const product = getProduct(id);
  if (!product) {
    console.error(`Cannot purchase unknown product "${id}".`);
    showToast("That item is unavailable right now.");
    return;
  }
  const confirmed = window.confirm(`Confirm your purchase of ${product.name} for ${formatRupees(product.price)}?`);
  if (confirmed) showToast(`Purchase confirmed for ${product.name}. Thank you!`);
}

function renderCart() {
  updateCounts();
  const items = $("#cart-items");
  const empty = $("#cart-empty");
  const summary = $("#cart-summary");
  if (drawerMode === "wishlist") {
    const wishlisted = wishlist.map(getProduct).filter(Boolean);
    $("#drawer-item-count").textContent = `(${wishlisted.length})`;
    $("#cart-total").textContent = "";
    $("#cart-items").innerHTML = wishlisted.map(product => `<div class="cart-line" data-product="${product.id}">
      <div class="cart-line-art">${productSvg(product)}</div>
      <div class="cart-line-info"><strong>${product.name}</strong><span>${formatRupees(product.price)}</span><button class="character-details" data-product-action="cart" data-id="${product.id}">ADD TO CART +</button></div>
      <div class="cart-line-end"><button class="remove-item" data-product-action="wishlist" data-id="${product.id}">REMOVE</button></div>
    </div>`).join("");
    $("#drawer-item-count").textContent = `(${wishlisted.length})`;
    $("#cart-empty").querySelector("h3").textContent = "YOUR WISHLIST IS EMPTY";
    $("#cart-empty").querySelector("p").textContent = "Save something you love for later.";
    empty.classList.toggle("is-visible", wishlisted.length === 0);
    summary.classList.add("is-hidden");
    $("#drawer-header-title");
    return;
  }
  $("#drawer-item-count").textContent = `(${cart.reduce((sum, item) => sum + item.quantity, 0)})`;
  $("#cart-empty").querySelector("h3").textContent = "NOTHING IN ORBIT. YET.";
  $("#cart-empty").querySelector("p").textContent = "Your next favorite is waiting to be found.";
  items.innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";
    return `<div class="cart-line" data-product="${item.id}">
      <div class="cart-line-art">${productSvg(product)}</div>
      <div class="cart-line-info"><strong>${product.name}</strong><span>${formatRupees(product.price)}</span>
        <div class="quantity-control"><button data-cart-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-cart-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button></div>
      </div>
      <div class="cart-line-end"><strong>${formatRupees(product.price * item.quantity)}</strong><button class="remove-item" data-cart-action="remove" data-id="${item.id}">REMOVE</button></div>
    </div>`;
  }).join("");
  empty.classList.toggle("is-visible", cart.length === 0);
  summary.classList.toggle("is-hidden", cart.length === 0);
  updateCounts();
}

function changeCart(id, action) {
  const itemIndex = cart.findIndex(candidate => candidate.id === id);
  if (itemIndex < 0) return;
  if (action === "remove" || (action === "decrease" && cart[itemIndex].quantity === 1)) cart.splice(itemIndex, 1);
  else if (action === "decrease") cart[itemIndex].quantity -= 1;
  else if (action === "increase") cart[itemIndex].quantity += 1;
  persist(storageKeys.cart, cart);
  renderCart();
}

function toggleWishlist(id) {
  const product = getProduct(id);
  if (!product) return;
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast(`${product.name} removed from your wishlist.`);
  } else {
    wishlist.push(id);
    showToast(`${product.name} saved to your wishlist.`);
  }
  persist(storageKeys.wishlist, wishlist);
  renderProducts();
  if (drawerMode === "wishlist" && cartDrawer.classList.contains("is-open")) renderCart();
  else updateCounts();
}

function openDrawer(mode = "cart") {
  drawerMode = mode;
  const title = $("#cart-drawer .drawer-header h2");
  const kicker = $("#cart-drawer .drawer-kicker");
  title.innerHTML = mode === "wishlist" ? 'WISHLIST <span id="drawer-item-count">(0)</span>' : 'THE CART <span id="drawer-item-count">(0)</span>';
  kicker.textContent = mode === "wishlist" ? "YOUR SAVED COLLECTION" : "YOUR UNIVERSE, YOUR PICKS";
  renderCart();
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.classList.add("is-open");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("is-open");
  document.body.classList.remove("drawer-open");
}

function openCharacter(id) {
  const person = characters.find(item => item.id === id);
  if (!person) return;
  modalCharacterId = id;
  $("#modal-art").innerHTML = portraitSvg(person);
  $("#modal-series").innerHTML = `<span class="eyebrow-line"></span> ${person.series.toUpperCase()} · ${person.anime.toUpperCase()}`;
  $("#modal-character-name").textContent = person.name;
  $("#modal-description").textContent = person.description;
  const collectButton = $("#modal-collect");
  const collected = collection.includes(id);
  collectButton.innerHTML = collected ? "✓ IN YOUR COLLECTION" : "ADD TO COLLECTION <span>↗</span>";
  collectButton.classList.toggle("is-collected", collected);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modalBackdrop.classList.add("is-open");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalBackdrop.classList.remove("is-open");
  document.body.classList.remove("modal-open");
}

function toggleCollection(id) {
  const person = characters.find(character => character.id === id);
  if (!person) return;
  if (collection.includes(id)) {
    collection = collection.filter(item => item !== id);
    showToast(`${person.name} removed from your collection.`);
  } else {
    collection.push(id);
    showToast(`${person.name} added to your collection.`);
  }
  persist(storageKeys.collection, collection);
  renderCharacters();
  if (modalCharacterId === id && modal.classList.contains("is-open")) openCharacter(id);
}

function applySearch(value, shouldScroll = false) {
  searchTerm = value.trim();
  renderCharacters();
  renderProducts();
  if (shouldScroll) {
    const characterMatches = matchingCharacters().length > 0;
    document.querySelector(characterMatches ? "#characters" : "#shop").scrollIntoView({ behavior: "smooth" });
    $("#search-panel").classList.remove("is-open");
  }
}

function setCharacterFilter(filter) {
  activeCharacterFilter = filter;
  $$("#character-filters .filter-chip").forEach(button => button.classList.toggle("is-active", button.dataset.filter === filter));
  renderCharacters();
}

function setProductFilter(filter) {
  activeProductFilter = filter;
  $$("#product-filters .shop-tab").forEach(button => button.classList.toggle("is-active", button.dataset.filter === filter));
  renderProducts();
}

function initParticles() {
  const container = $("#hero-particles");
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 38; index += 1) {
    const particle = document.createElement("i");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${8 + Math.random() * 12}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 18}s`);
    particle.style.setProperty("--drift", `${Math.round(Math.random() * 90 - 45)}px`);
    fragment.append(particle);
  }
  container.append(fragment);
}

function initHeroAsset() {
  const candidate = new Image();
  candidate.onload = () => { $("#hero-art").src = "assets/pain-hero.webp"; };
  candidate.onerror = () => { $("#hero-art").src = "assets/pain-hero.svg"; };
  candidate.src = "assets/pain-hero.webp";
}

function initReveal() {
  const targets = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(target => target.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  targets.forEach(target => observer.observe(target));
}

function initialize() {
  renderCharacters();
  renderProducts();
  renderCart();
  initParticles();
  initHeroAsset();

  window.setTimeout(() => $("#page-loader").classList.add("is-done"), 650);
  window.addEventListener("load", () => $("#page-loader").classList.add("is-done"), { once: true });

  $("#character-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (button) setCharacterFilter(button.dataset.filter);
  });
  $("#product-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (button) setProductFilter(button.dataset.filter);
  });
  $("#sort-products").addEventListener("change", renderProducts);

  characterGrid.addEventListener("click", event => {
    const action = event.target.closest("[data-character-action]");
    if (action) {
      if (action.dataset.characterAction === "details") openCharacter(action.dataset.id);
      if (action.dataset.characterAction === "collect") toggleCollection(action.dataset.id);
      return;
    }
    const card = event.target.closest("[data-character]");
    if (card) openCharacter(card.dataset.character);
  });
  $("#popular-image").innerHTML = portraitSvg(characters.find(person => person.id === "itachi-uchiha"));
  $("#popular-image").closest(".popular-feature").addEventListener("click", event => {
    const button = event.target.closest("[data-character]");
    if (button) openCharacter(button.dataset.character);
  });
  $("#modal-close").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  $("#modal-collect").addEventListener("click", () => {
    if (modalCharacterId) toggleCollection(modalCharacterId);
  });

  [productGrid, arrivalGrid].forEach(grid => grid.addEventListener("click", event => {
    const button = event.target.closest("[data-product-action]");
    if (!button) return;
    const { id, productAction } = button.dataset;
    if (productAction === "cart") addToCart(id);
    if (productAction === "wishlist") toggleWishlist(id);
    if (productAction === "buy") buyNow(id);
  }));
  $("#cart-items").addEventListener("click", event => {
    const cartAction = event.target.closest("[data-cart-action]");
    if (cartAction) {
      changeCart(cartAction.dataset.id, cartAction.dataset.cartAction);
      return;
    }
    const productAction = event.target.closest("[data-product-action]");
    if (productAction?.dataset.productAction === "cart") addToCart(productAction.dataset.id);
    if (productAction?.dataset.productAction === "wishlist") toggleWishlist(productAction.dataset.id);
  });
  $("#cart-open").addEventListener("click", () => openDrawer("cart"));
  $("#wishlist-open").addEventListener("click", () => openDrawer("wishlist"));
  $("#cart-drawer").addEventListener("click", event => {
    if (event.target.closest("[data-close-drawer]")) closeDrawer();
  });
  drawerBackdrop.addEventListener("click", closeDrawer);
  $(".drawer-close").addEventListener("click", closeDrawer);
  $("#checkout-button").addEventListener("click", () => {
    if (!cart.length) return;
    const total = cart.reduce((sum, item) => sum + getProduct(item.id).price * item.quantity, 0);
    if (window.confirm(`Confirm your order for ${formatRupees(total)}?`)) {
      cart = [];
      persist(storageKeys.cart, cart);
      renderCart();
      closeDrawer();
      showToast("Order confirmed. Thanks for being part of our universe!");
    }
  });

  const searchPanel = $("#search-panel");
  $("#search-toggle").addEventListener("click", () => {
    const open = searchPanel.classList.toggle("is-open");
    if (open) $("#site-search").focus();
  });
  searchPanel.addEventListener("submit", event => {
    event.preventDefault();
    applySearch($("#site-search").value, true);
  });
  $("#site-search").addEventListener("input", event => applySearch(event.target.value));
  $("#mobile-menu-toggle").addEventListener("click", event => {
    const isOpen = $("#main-nav").classList.toggle("is-open");
    event.currentTarget.setAttribute("aria-expanded", String(isOpen));
    event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  $$("#main-nav a").forEach(link => link.addEventListener("click", () => {
    $("#main-nav").classList.remove("is-open");
    $("#mobile-menu-toggle").setAttribute("aria-expanded", "false");
  }));
  $$(".collection-card").forEach(card => card.addEventListener("click", () => {
    const anime = card.dataset.collection;
    $("#site-search").value = anime;
    searchTerm = anime.toLowerCase();
    activeProductFilter = "All";
    $$("#product-filters .shop-tab").forEach(button => button.classList.toggle("is-active", button.dataset.filter === "All"));
    renderProducts();
  }));
  $$(".trend-card").forEach(card => card.addEventListener("click", () => {
    setCharacterFilter(card.dataset.trend);
    $("#characters").scrollIntoView({ behavior: "smooth" });
  }));
  $("#contact-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    event.currentTarget.reset();
    showToast("Message received! Thanks for reaching out to the Anime World team.");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeDrawer();
      closeModal();
      searchPanel.classList.remove("is-open");
      $("#main-nav").classList.remove("is-open");
    }
  });

  if ("IntersectionObserver" in window) {
    const sections = $$("main section[id]");
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
  initReveal();
}

initialize();
