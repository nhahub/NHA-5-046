import { describe, expect, it } from 'vitest';

import { sortReviews, summarizeReviews } from './reviewsSummary';

const sampleReviews = [
  { id: 'r-1', rating: 5, date: '2026-09-10', helpful: 4 },
  { id: 'r-2', rating: 4, date: '2026-10-05', helpful: 15 },
  { id: 'r-3', rating: 5, date: '2026-11-01', helpful: 8 },
  { id: 'r-4', rating: 3, date: '2026-08-20', helpful: 2 },
];

describe('summarizeReviews & sortReviews', () => {
  it('calculates average rating and ensures distribution counts sum to total reviews', () => {
    const summary = summarizeReviews(sampleReviews);
    const distributionSum = summary.distribution.reduce((acc, row) => acc + row.count, 0);

    expect(summary.total).toBe(4);
    expect(summary.average).toBe(4.3);
    expect(summary.recommendPercent).toBe(75);
    expect(distributionSum).toBe(sampleReviews.length);
    expect(summary.distribution).toEqual([
      { stars: 5, count: 2, percent: 50 },
      { stars: 4, count: 1, percent: 25 },
      { stars: 3, count: 1, percent: 25 },
      { stars: 2, count: 0, percent: 0 },
      { stars: 1, count: 0, percent: 0 },
    ]);
  });

  it('handles an empty review list safely', () => {
    const summary = summarizeReviews([]);
    expect(summary.total).toBe(0);
    expect(summary.average).toBe(0);
    expect(summary.distribution.reduce((acc, row) => acc + row.count, 0)).toBe(0);
  });

  it('sorts reviews by newest, highest rating, and most helpful', () => {
    expect(sortReviews(sampleReviews, 'newest').map((r) => r.id)).toEqual([
      'r-3',
      'r-2',
      'r-1',
      'r-4',
    ]);
    expect(sortReviews(sampleReviews, 'rating').map((r) => r.id)).toEqual([
      'r-3',
      'r-1',
      'r-2',
      'r-4',
    ]);
    expect(sortReviews(sampleReviews, 'helpful').map((r) => r.id)).toEqual([
      'r-2',
      'r-3',
      'r-1',
      'r-4',
    ]);
  });
});
