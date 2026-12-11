import test from "node:test";
import assert from "node:assert/strict";
import { filterProducts, sortProducts, formatPrice } from "../src/catalog.js";

const products = [
  { id: 1, name: "Fone Bluetooth", category: "Tecnologia", price: 90 },
  { id: 2, name: "Luminária", category: "Casa", price: 60 },
  { id: 3, name: "Fone com fio", category: "Tecnologia", price: 30 }
];

test("filtra produtos pelo nome sem diferenciar maiúsculas", () => {
  assert.deepEqual(filterProducts(products, { query: "FONE" }).map(p => p.id), [1, 3]);
});
test("filtra produtos por categoria", () => {
  assert.deepEqual(filterProducts(products, { category: "Casa" }).map(p => p.id), [2]);
});
test("retorna somente favoritos quando solicitado", () => {
  assert.deepEqual(filterProducts(products, { favoritesOnly: true, favoriteIds: [2] }).map(p => p.id), [2]);
});
test("ordena produtos pelo menor preço", () => {
  assert.deepEqual(sortProducts(products, "price-asc").map(p => p.id), [3, 2, 1]);
});
test("ordena produtos pelo maior preço", () => {
  assert.deepEqual(sortProducts(products, "price-desc").map(p => p.id), [1, 2, 3]);
});
test("formata valores em reais", () => {
  assert.match(formatPrice(10), /10,00/);
});
