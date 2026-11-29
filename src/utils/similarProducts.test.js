import { describe, expect, it } from 'vitest';

import { getSimilarProducts } from './similarProducts';

const current = { id: 'p-1', price: 80000, tags: ['gaming'] };

const catalog = [
  current,
  { id: 'p-2', price: 82000, tags: ['gaming'] },
  { id: 'p-3', price: 79000, tags: ['business'] },
  { id: 'p-4', price: 65000, tags: ['gaming'] },
  { id: 'p-5', price: 95000, tags: ['gaming', 'oled'] },
  { id: 'p-6', price: 81000, tags: ['gaming'] },
  { id: 'p-7', price: 120000, tags: ['gaming'] },
];

describe('getSimilarProducts', () => {
  it('returns 4 products in the same category sorted by closest price', () => {
    const similar = getSimilarProducts(current, catalog, 4);

    expect(similar).toHaveLength(4);
    expect(similar.map((p) => p.id)).toEqual(['p-6', 'p-2', 'p-4', 'p-5']);
  });
});
