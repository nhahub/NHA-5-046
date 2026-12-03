import { describe, expect, it } from 'vitest';

import { scoreLaptops } from './scoreLaptops';

const laptop = (id, price, specs, valueScore = 80) => ({
  id,
  price,
  valueScore,
  specs: {
    gpuTgp: null,
    refreshRate: 60,
    ram: 16,
    storage: 512,
    cores: 8,
    panel: 'IPS',
    resolution: '1920x1080',
    battery: '50 Wh',
    weight: 1.5,
    screen: 15.6,
    thunderbolt: 'No',
    ...specs,
  },
});

const gaming = laptop('gaming', 75000, { gpuTgp: 140, refreshRate: 165, weight: 2.4, screen: 16 });
const midGaming = laptop('mid', 52000, { gpuTgp: 60, refreshRate: 144, weight: 2.2 }, 88);
const ultrabook = laptop('ultra', 48000, { weight: 1.2, screen: 14, battery: '75 Wh' }, 90);
const pricey = laptop('pricey', 120000, { gpuTgp: 175, refreshRate: 240, screen: 16 });
const products = [ultrabook, gaming, midGaming, pricey];

describe('scoreLaptops', () => {
  it('ranks gaming laptops inside the budget, with their reasons', () => {
    const results = scoreLaptops(products, {
      usage: 'gaming',
      budget: '60to90',
      portability: 'home',
      screen: '15',
    });

    expect(results.map((result) => result.product.id)).toEqual(['gaming', 'mid']);
    expect(results[0]).toMatchObject({ match: 100, reasons: ['gpu', 'gpuPower', 'refresh'] });
    // RTX at 60 W (no "high power" points) and under the 60,000 floor of the range.
    expect(results[1].match).toBe(85);
  });

  it('leaves out laptops over the budget', () => {
    const results = scoreLaptops(products, {
      usage: 'gaming',
      budget: '45to60',
      portability: 'home',
      screen: 'any',
    });

    expect(results.map((result) => result.product.id)).toEqual(['mid']);
  });

  it('rewards light laptops for carrying every day and the screen size asked for', () => {
    const [best] = scoreLaptops(products, {
      usage: 'study',
      budget: 'any',
      portability: 'daily',
      screen: '13',
    });

    expect(best.product.id).toBe('ultra');
    expect(best.match).toBe(100);
    expect(best.reasons).toEqual(['battery', 'light', 'value']);
  });

  it('returns nothing below the match threshold or without products', () => {
    expect(
      scoreLaptops([pricey], { usage: 'study', budget: 'any', portability: 'daily', screen: '13' }),
    ).toEqual([]);
    expect(scoreLaptops(undefined, {})).toEqual([]);
  });
});
