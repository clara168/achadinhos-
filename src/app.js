import products from "./products.json" with { type: "json" };
import { filterProducts, sortProducts, formatPrice } from "./catalog.js";

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const favoriteCount = document.querySelector("#favorite-count");
const dialog = document.querySelector("#product-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");

let selectedCategory = "Todos";
let favoritesOnly = false;
let favoriteIds = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("achadinhos-favorites") || "[]");
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem("achadinhos-favorites", JSON.stringify(favoriteIds));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

function updateFavoriteCount() {
  favoriteCount.textContent = String(favoriteIds.length);
}

function productCard(product) {
  const isFavorite = favoriteIds.includes(product.id);
  return `
    <article class="product-card">
      <button class="favorite-button ${isFavorite ? "is-favorite" : ""}" data-favorite="${product.id}" type="button" aria-label="${isFavorite ? "Remover dos" : "Adicionar aos"} favoritos" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
      <button class="product-image-button" data-details="${product.id}" type="button" aria-label="Ver detalhes de ${product.name}">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/600x450/f0edff/6d4aff?text=Achadinho'">
        <span class="discount-badge">${product.badge}</span>
      </button>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="price-line"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.oldPrice)}</del></div>
        <button class="details-button" data-details="${product.id}" type="button">Ver detalhes <span>→</span></button>
      </div>
    </article>`;
}

function renderProducts() {
  const filtered = filterProducts(products, {
    query: searchInput.value,
    category: selectedCategory,
    favoritesOnly,
    favoriteIds
  });
  const sorted = sortProducts(filtered, sortSelect.value);
  grid.innerHTML = sorted.map(productCard).join("");
  resultCount.textContent = `${sorted.length} ${sorted.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
  emptyState.classList.toggle("hidden", sorted.length > 0);
  grid.classList.toggle("hidden", sorted.length === 0);
  updateFavoriteCount();
}

function toggleFavorite(id) {
  favoriteIds = favoriteIds.includes(id)
    ? favoriteIds.filter((favoriteId) => favoriteId !== id)
    : [...favoriteIds, id];
  saveFavorites();
  renderProducts();
  showToast(favoriteIds.includes(id) ? "Produto salvo nos favoritos!" : "Produto removido dos favoritos.");
}

function openDetails(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/600x450/f0edff/6d4aff?text=Achadinho'">
      <div class="dialog-info"><span class="product-category">${product.category}</span><h2 id="dialog-title">${product.name}</h2><p>${product.description}</p><span class="discount-badge dialog-badge">${product.badge} de desconto</span><div class="dialog-price">${formatPrice(product.price)} <del>${formatPrice(product.oldPrice)}</del></div><button class="primary-button dialog-favorite" id="dialog-favorite" type="button">${favoriteIds.includes(id) ? "♥ Salvo nos favoritos" : "♡ Salvar nos favoritos"}</button><small class="disclaimer">Preço e oferta ilustrativos para fins acadêmicos.</small></div>
    </div>`;
  dialog.showModal();
  document.querySelector("#dialog-favorite").addEventListener("click", () => {
    toggleFavorite(id);
    openDetails(id);
  });
}

grid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  if (favoriteButton) toggleFavorite(Number(favoriteButton.dataset.favorite));
  if (detailsButton) openDetails(Number(detailsButton.dataset.details));
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelectorAll(".category-chip").forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    favoritesOnly = false;
    document.querySelector("#show-favorites").classList.remove("selected");
    renderProducts();
  });
});


document.querySelector("#show-favorites").addEventListener("click", (event) => {
  favoritesOnly = !favoritesOnly;
  selectedCategory = "Todos";

  searchInput.value = "";

  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === "Todos");
  });

  event.currentTarget.classList.toggle("selected", favoritesOnly);
  event.currentTarget.setAttribute("aria-pressed", String(favoritesOnly));


  renderProducts();

  document.querySelector("#catalogo").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  selectedCategory = "Todos";
  favoritesOnly = false;
  sortSelect.value = "featured";
  document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "Todos"));
  document.querySelector("#show-favorites").classList.remove("selected");
  renderProducts();
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderProducts();
    searchInput.blur();
  }
});

renderProducts();
