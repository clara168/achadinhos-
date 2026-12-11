export function filterProducts(products, { query = "", category = "Todos", favoritesOnly = false, favoriteIds = [] } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  return products.filter((product) => {
    const matchesQuery = !normalizedQuery
      || product.name.toLocaleLowerCase("pt-BR").includes(normalizedQuery)
      || product.category.toLocaleLowerCase("pt-BR").includes(normalizedQuery);
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesFavorite = !favoritesOnly || favoriteIds.includes(product.id);
    return matchesQuery && matchesCategory && matchesFavorite;
  });
}

export function sortProducts(products, sortBy = "featured") {
  const result = [...products];
  if (sortBy === "price-asc") return result.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") return result.sort((a, b) => b.price - a.price);
  if (sortBy === "name") return result.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  return result;
}

export function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}
