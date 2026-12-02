export function summarizeReviews(reviews = []) {
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const total = reviews.length;

  if (total === 0) {
    return {
      average: 0,
      total: 0,
      recommendPercent: 0,
      distribution: [5, 4, 3, 2, 1].map((stars) => ({ stars, count: 0, percent: 0 })),
    };
  }

  let sum = 0;
  let recommended = 0;

  for (const review of reviews) {
    const rating = Number(review.rating) || 0;
    sum += rating;
    if (rating >= 4) recommended += 1;

    const bucket = Math.min(5, Math.max(1, Math.round(rating)));
    counts[bucket] += 1;
  }

  return {
    average: Number((sum / total).toFixed(1)),
    total,
    recommendPercent: Math.round((recommended / total) * 100),
    distribution: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: counts[stars],
      percent: Math.round((counts[stars] / total) * 100),
    })),
  };
}

export function sortReviews(reviews = [], sortBy = 'newest', helpfulIds = new Set()) {
  const list = [...reviews];

  if (sortBy === 'rating') {
    return list.sort((a, b) => b.rating - a.rating || b.date.localeCompare(a.date));
  }

  if (sortBy === 'helpful') {
    return list.sort((a, b) => {
      const aHelpful = (a.helpful ?? 0) + (helpfulIds.has(a.id) ? 1 : 0);
      const bHelpful = (b.helpful ?? 0) + (helpfulIds.has(b.id) ? 1 : 0);
      return bHelpful - aHelpful || b.date.localeCompare(a.date);
    });
  }

  return list.sort((a, b) => b.date.localeCompare(a.date));
}
