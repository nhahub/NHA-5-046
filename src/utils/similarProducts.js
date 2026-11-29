export function getSimilarProducts(currentProduct, products = [], limit = 4) {
  if (!currentProduct) return [];

  const currentTags = new Set(currentProduct.tags ?? []);
  const candidates = products.filter((item) => item.id !== currentProduct.id);

  const byClosestPrice = (a, b) =>
    Math.abs(a.price - currentProduct.price) - Math.abs(b.price - currentProduct.price);

  const sameCategory = candidates
    .filter((item) => (item.tags ?? []).some((tag) => currentTags.has(tag)))
    .sort(byClosestPrice);

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const pickedIds = new Set(sameCategory.map((item) => item.id));
  const fallback = candidates.filter((item) => !pickedIds.has(item.id)).sort(byClosestPrice);

  return [...sameCategory, ...fallback].slice(0, limit);
}
