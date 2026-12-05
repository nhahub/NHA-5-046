import { describe, expect, it } from 'vitest';

import { accessorySuggestions } from './accessorySuggestions';

const accessory = (id, category, fitsScreen = null, stock = 10) => ({
  id,
  category,
  fitsScreen,
  stock,
});
const ACCESSORIES = [
  accessory('acc-mouse-1', 'mouse'),
  accessory('acc-mouse-2', 'mouse'),
  accessory('acc-sleeve-16', 'sleeve', 16.1),
  accessory('acc-sleeve-14', 'sleeve', 14.2),
  accessory('acc-backpack', 'backpack', 17.3),
  accessory('acc-cooling', 'cooling', 17.3),
  accessory('acc-audio', 'audio'),
  accessory('acc-hub', 'hub', null, 0),
  accessory('acc-charger', 'charger'),
];
const laptop = (screen) => ({ productId: `laptop-${screen}`, kind: 'laptop', screen });
const ids = (result) => result.suggestions.map(({ id }) => id);

describe('accessorySuggestions', () => {
  it('picks one in-stock accessory per category that fits the largest laptop', () => {
    const result = accessorySuggestions(ACCESSORIES, [laptop(14), laptop(16)]);

    expect(result.screen).toBe(16);
    expect(ids(result)).toEqual(['acc-mouse-1', 'acc-sleeve-16', 'acc-backpack', 'acc-cooling']);
  });

  it('skips the categories the cart already has', () => {
    const cart = [laptop(16), { productId: 'acc-mouse-2' }, { productId: 'acc-sleeve-16' }];

    expect(ids(accessorySuggestions(ACCESSORIES, cart))).toEqual([
      'acc-backpack',
      'acc-cooling',
      'acc-audio',
      'acc-charger',
    ]);
  });

  it('does not filter by size when the cart has no laptop', () => {
    const result = accessorySuggestions(ACCESSORIES, [{ productId: 'acc-audio' }]);

    expect(result.screen).toBeNull();
    expect(ids(result)).toEqual(['acc-mouse-1', 'acc-sleeve-16', 'acc-backpack', 'acc-cooling']);
  });
});
