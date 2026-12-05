// "Complete the setup" shows this many accessories.
export const SUGGESTION_COUNT = 4;

/**
 * Accessories for the cart's "Complete the setup": in stock, one per category, none of a category
 * the cart already has, and only ones that fit the largest laptop in the cart (fitsScreen: the
 * largest screen a sleeve, backpack or cooling pad takes; null fits any).
 * Returns { suggestions, screen }; screen is that largest size, or null without laptops.
 */
export function accessorySuggestions(accessories, cartItems) {
  const inCart = new Set(cartItems.map((item) => item.productId));
  const cartCategories = new Set(
    accessories.filter(({ id }) => inCart.has(id)).map(({ category }) => category),
  );
  const screens = cartItems.map((item) => item.screen).filter(Boolean);
  const screen = screens.length > 0 ? Math.max(...screens) : null;

  const picked = new Set();
  const suggestions = accessories.filter((accessory) => {
    const fits = !screen || accessory.fitsScreen == null || accessory.fitsScreen >= screen;
    const wanted =
      accessory.stock > 0 &&
      fits &&
      !inCart.has(accessory.id) &&
      !cartCategories.has(accessory.category) &&
      !picked.has(accessory.category);
    if (wanted) picked.add(accessory.category);
    return wanted;
  });

  return { suggestions: suggestions.slice(0, SUGGESTION_COUNT), screen };
}
