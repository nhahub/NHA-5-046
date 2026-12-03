import { formatPrice } from './formatPrice';
import { monthlyInstallment } from './pricing';

const MONTHS = 24;
const unit = (t, name, value) => t(`catalog:specs.units.${name}`, { value });
const storage = (t, gb) => (gb >= 1024 ? unit(t, 'tb', gb / 1024) : unit(t, 'gb', gb));
const number = (value) =>
  Number.isFinite(Number.parseFloat(value)) ? Number.parseFloat(value) : null;

/** "2880x1800 OLED" → [2880, 1800], or null. */
function resolution(value) {
  const match = String(value ?? '').match(/(\d+)\s*[x×]\s*(\d+)/);
  return match ? [Number(match[1]), Number(match[2])] : null;
}

const hasPort = (value) => Boolean(value) && value !== 'No';

/*
 * The rows of the Compare page, in Figma's groups (19 rows). For each row:
 * - show(product, t, lang): the text of a cell ('–' when there is nothing to show)
 * - score(product): a number to find the stronger laptop; `lower` when less is better.
 *   Rows without a score (screen size, panel, ports) are never highlighted.
 */
const GROUPS = [
  {
    id: 'priceValue',
    rows: [
      {
        id: 'price',
        show: (p, t, lang) => formatPrice(p.price, lang),
        score: (p) => p.price,
        lower: true,
      },
      {
        id: 'monthly',
        show: (p, t, lang) => formatPrice(monthlyInstallment(p.price, MONTHS), lang),
        score: (p) => p.price,
        lower: true,
      },
      { id: 'valueScore', show: (p) => (p.valueScore / 10).toFixed(1), score: (p) => p.valueScore },
    ],
  },
  {
    id: 'performance',
    rows: [
      { id: 'processor', show: (p) => p.specs.cpu },
      {
        id: 'cores',
        show: (p, t) => t('values.cores', { cores: p.specs.cores, threads: p.specs.threads }),
        score: (p) => p.specs.cores,
      },
      {
        id: 'graphics',
        show: (p, t) =>
          [
            p.specs.gpu,
            p.specs.gpuVram && unit(t, 'gb', p.specs.gpuVram),
            p.specs.gpuTgp && unit(t, 'watt', p.specs.gpuTgp),
          ]
            .filter(Boolean)
            .join(' · '),
        score: (p) => p.specs.gpuTgp ?? 0,
      },
      { id: 'memory', show: (p, t) => unit(t, 'gb', p.specs.ram), score: (p) => p.specs.ram },
      { id: 'storage', show: (p, t) => storage(t, p.specs.storage), score: (p) => p.specs.storage },
    ],
  },
  {
    id: 'display',
    rows: [
      { id: 'size', show: (p, t) => unit(t, 'inch', p.specs.screen) },
      {
        id: 'resolution',
        show: (p) => resolution(p.specs.resolution)?.join(' × '),
        score: (p) => resolution(p.specs.resolution)?.reduce((a, b) => a * b),
      },
      {
        id: 'refreshRate',
        show: (p, t) => p.specs.refreshRate && unit(t, 'hz', p.specs.refreshRate),
        score: (p) => p.specs.refreshRate,
      },
      { id: 'panel', show: (p) => p.specs.panel },
    ],
  },
  {
    id: 'build',
    rows: [
      {
        id: 'weight',
        show: (p, t) => unit(t, 'kg', p.specs.weight),
        score: (p) => p.specs.weight,
        lower: true,
      },
      { id: 'battery', show: (p) => p.specs.battery, score: (p) => number(p.specs.battery) },
      {
        id: 'thickness',
        show: (p, t) => p.specs.thickness && unit(t, 'mm', p.specs.thickness),
        score: (p) => p.specs.thickness,
        lower: true,
      },
    ],
  },
  {
    id: 'connectivity',
    rows: [
      {
        id: 'thunderbolt',
        show: (p, t) => (hasPort(p.specs.thunderbolt) ? p.specs.thunderbolt : t('values.no')),
        score: (p) => (hasPort(p.specs.thunderbolt) ? 1 : 0),
      },
      { id: 'videoOut', show: (p) => p.specs.videoOut },
      { id: 'wireless', show: (p) => p.specs.wifi },
    ],
  },
  {
    id: 'warranty',
    rows: [{ id: 'standard', show: (p) => p.options?.warranty?.[0]?.label }],
  },
];

/** Which cells of a row are the stronger value: the best score, ties included, once 2+ laptops. */
function strongCells(products, row) {
  if (!row.score || products.length < 2) return products.map(() => false);
  const scores = products.map((product) => number(row.score(product)));
  const known = scores.filter((score) => score !== null);
  if (known.length < 2) return products.map(() => false);
  const best = row.lower ? Math.min(...known) : Math.max(...known);
  // "Higher is better" with a best of 0 (no Thunderbolt, integrated graphics) is nothing to show.
  if (!row.lower && best <= 0) return products.map(() => false);
  return scores.map((score) => score === best);
}

/**
 * The Compare table for these products: groups → rows → cells { text, strong }.
 * `same` marks a row where every laptop shows the same text ("Show differences only" hides it).
 * t must reach the compare and catalog namespaces.
 */
export function compareRows(products, t, lang) {
  return GROUPS.map((group) => ({
    id: group.id,
    rows: group.rows.map((row) => {
      const strong = strongCells(products, row);
      const cells = products.map((product, index) => ({
        text: row.show(product, t, lang) || '–',
        strong: strong[index],
      }));
      return { id: row.id, cells, same: cells.every((cell) => cell.text === cells[0].text) };
    }),
  }));
}

export const COMPARE_ROW_COUNT = GROUPS.reduce((sum, group) => sum + group.rows.length, 0);
