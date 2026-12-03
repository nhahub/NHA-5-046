import i18n from 'i18next';
import { describe, expect, it } from 'vitest';

import { compareRows, COMPARE_ROW_COUNT } from './compareRows';

const t = i18n.getFixedT('en', ['compare', 'catalog']);

const laptop = (id, price, specs, valueScore = 80) => ({
  id,
  price,
  valueScore,
  options: { warranty: [{ label: '1 year', delta: 0 }] },
  specs: {
    cpu: 'Intel Core i7',
    cores: 8,
    threads: 16,
    gpu: 'Intel Arc',
    gpuVram: null,
    gpuTgp: null,
    ram: 16,
    storage: 512,
    screen: 14,
    resolution: '1920x1200 IPS',
    refreshRate: 60,
    panel: 'IPS',
    weight: 1.5,
    battery: '50 Wh',
    thickness: 18,
    thunderbolt: 'No',
    videoOut: 'HDMI 2.0',
    wifi: 'Wi-Fi 6',
    ...specs,
  },
});

const rowOf = (groups, id) => groups.flatMap((group) => group.rows).find((row) => row.id === id);

describe('compareRows', () => {
  const a = laptop('a', 45990, { gpu: 'RTX 4060', gpuVram: 8, gpuTgp: 140, storage: 1024 }, 87);
  const b = laptop('b', 41990, { weight: 1.2, thunderbolt: 'Thunderbolt 4' }, 85);
  const groups = compareRows([a, b], t, 'en');

  it('has the 19 rows of the Figma table in 6 groups', () => {
    expect(groups.map((group) => group.id)).toEqual([
      'priceValue',
      'performance',
      'display',
      'build',
      'connectivity',
      'warranty',
    ]);
    expect(COMPARE_ROW_COUNT).toBe(19);
  });

  it('formats each value with its unit', () => {
    expect(rowOf(groups, 'price').cells.map((cell) => cell.text)).toEqual([
      '45,990 EGP',
      '41,990 EGP',
    ]);
    expect(rowOf(groups, 'graphics').cells[0].text).toBe('RTX 4060 · 8 GB · 140 W');
    expect(rowOf(groups, 'storage').cells[0].text).toBe('1 TB');
    expect(rowOf(groups, 'resolution').cells[0].text).toBe('1920 × 1200');
    expect(rowOf(groups, 'cores').cells[0].text).toBe('8 cores · 16 threads');
    expect(rowOf(groups, 'thunderbolt').cells.map((cell) => cell.text)).toEqual([
      'No',
      'Thunderbolt 4',
    ]);
  });

  it('marks the stronger value: lower price and weight, higher value score, ties included', () => {
    const strong = (id) => rowOf(groups, id).cells.map((cell) => cell.strong);
    expect(strong('price')).toEqual([false, true]);
    expect(strong('weight')).toEqual([false, true]);
    expect(strong('valueScore')).toEqual([true, false]);
    expect(strong('memory')).toEqual([true, true]);
    expect(strong('panel')).toEqual([false, false]);
  });

  it('marks the rows where both laptops show the same text', () => {
    expect(rowOf(groups, 'memory').same).toBe(true);
    expect(rowOf(groups, 'price').same).toBe(false);
  });

  it('highlights nothing for a single laptop or a best of zero', () => {
    expect(rowOf(compareRows([a], t, 'en'), 'price').cells[0].strong).toBe(false);
    const both = compareRows([a, laptop('c', 1)], t, 'en');
    expect(rowOf(both, 'thunderbolt').cells.map((cell) => cell.strong)).toEqual([false, false]);
  });
});
