import { BUDGET_RANGES, FINDER_MATCH_FROM } from '../constants/finder';

const gpuPower = (p) => p.specs.gpuTgp ?? 0;
const batteryWh = (p) => Number.parseFloat(p.specs.battery) || 0;
const pixels = (p) => {
  const match = String(p.specs.resolution ?? '').match(/(\d+)\s*[x×]\s*(\d+)/);
  return match ? Number(match[1]) * Number(match[2]) : 0;
};
const hasThunderbolt = (p) => Boolean(p.specs.thunderbolt) && p.specs.thunderbolt !== 'No';

/*
 * What each use needs, worth 40 of the 100 points. A rule that fits gives its points and its
 * reason (a key of finder:reasons, filled with the laptop's specs).
 */
const USAGE_RULES = {
  gaming: [
    { id: 'gpu', points: 20, test: (p) => gpuPower(p) > 0 },
    { id: 'gpuPower', points: 10, test: (p) => gpuPower(p) >= 100 },
    { id: 'refresh', points: 10, test: (p) => (p.specs.refreshRate ?? 0) >= 144 },
  ],
  design: [
    {
      id: 'display',
      points: 12,
      test: (p) => p.specs.panel === 'OLED' || pixels(p) >= 2560 * 1600,
    },
    { id: 'ram', points: 10, test: (p) => p.specs.ram >= 16 },
    { id: 'gpu', points: 10, test: (p) => gpuPower(p) > 0 },
    { id: 'storage', points: 8, test: (p) => p.specs.storage >= 1024 },
  ],
  programming: [
    { id: 'ram', points: 15, test: (p) => p.specs.ram >= 16 },
    { id: 'cores', points: 15, test: (p) => p.specs.cores >= 12 },
    { id: 'storage', points: 10, test: (p) => p.specs.storage >= 1024 },
  ],
  office: [
    { id: 'battery', points: 12, test: (p) => batteryWh(p) >= 50 },
    { id: 'light', points: 10, test: (p) => p.specs.weight <= 1.6 },
    { id: 'ram', points: 10, test: (p) => p.specs.ram >= 16 },
    { id: 'thunderbolt', points: 8, test: hasThunderbolt },
  ],
  study: [
    { id: 'battery', points: 15, test: (p) => batteryWh(p) >= 50 },
    { id: 'light', points: 15, test: (p) => p.specs.weight <= 1.6 },
    { id: 'value', points: 10, test: (p) => p.valueScore >= 85 },
  ],
  everything: [
    { id: 'ram', points: 15, test: (p) => p.specs.ram >= 16 },
    { id: 'value', points: 15, test: (p) => p.valueScore >= 85 },
    { id: 'storage', points: 10, test: (p) => p.specs.storage >= 512 },
  ],
};

// Carrying it often: lighter is better. 20 points.
const PORTABILITY = {
  daily: (weight) => (weight <= 1.4 ? 20 : weight <= 1.7 ? 12 : 0),
  weekly: (weight) => (weight <= 1.8 ? 20 : weight <= 2.2 ? 12 : 4),
  home: () => 20,
};

// The screen size asked for gets 20 points, a neighbour size 10.
const SCREEN = {
  13: (inches) => (inches < 15 ? 20 : inches < 16 ? 10 : 0),
  15: (inches) => (inches >= 15 && inches < 17 ? 20 : 10),
  17: (inches) => (inches >= 17 ? 20 : inches >= 16 ? 10 : 0),
  any: () => 20,
};

/** One laptop against the answers: { match (0–100), reasons (keys, best first) }. */
function scoreOne(product, answers) {
  const reasons = [];
  let points = 0;

  for (const rule of USAGE_RULES[answers.usage] ?? []) {
    if (rule.test(product)) {
      points += rule.points;
      reasons.push(rule.id);
    }
  }

  const portability = PORTABILITY[answers.portability]?.(product.specs.weight) ?? 20;
  points += portability;
  if (answers.portability !== 'home' && portability === 20) reasons.push('light');

  // Over the budget is filtered out before; under it is fine, a bit less than inside the range.
  if (answers.budget === 'any') points += 20;
  else {
    points += product.price >= BUDGET_RANGES[answers.budget][0] ? 20 : 15;
    reasons.push('budget');
  }

  const screen = SCREEN[answers.screen]?.(product.specs.screen) ?? 20;
  points += screen;
  if (answers.screen !== 'any' && screen === 20) reasons.push('screen');

  return { match: points, reasons: [...new Set(reasons)].slice(0, 3) };
}

/**
 * Laptop Finder scoring: every laptop inside the budget, scored out of 100 on use, portability,
 * budget and screen. Returns the matches (score from FINDER_MATCH_FROM) best first:
 * [{ product, match, reasons }]. Ties go to the higher value score.
 */
export function scoreLaptops(products, answers) {
  if (!Array.isArray(products)) return [];
  const [, highest] = BUDGET_RANGES[answers?.budget] ?? BUDGET_RANGES.any;

  return products
    .filter((product) => product.price <= highest)
    .map((product) => ({ product, ...scoreOne(product, answers) }))
    .filter((result) => result.match >= FINDER_MATCH_FROM)
    .sort((a, b) => b.match - a.match || b.product.valueScore - a.product.valueScore);
}

export default scoreLaptops;
