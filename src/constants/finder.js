// The 4 Laptop Finder questions in order, with their answers (Figma and the design system).
// Texts live in finder.json: questions.<id>.options.<answer>.
export const FINDER_QUESTIONS = [
  { id: 'usage', answers: ['study', 'office', 'gaming', 'design', 'programming', 'everything'] },
  { id: 'budget', answers: ['under25', '25to35', '35to45', '45to60', '60to90', 'any'] },
  { id: 'portability', answers: ['daily', 'weekly', 'home'] },
  { id: 'screen', answers: ['13', '15', '17', 'any'] },
];

// Budget answers as [lowest, highest] price in EGP.
export const BUDGET_RANGES = {
  under25: [0, 25000],
  '25to35': [25000, 35000],
  '35to45': [35000, 45000],
  '45to60': [45000, 60000],
  '60to90': [60000, 90000],
  any: [0, Infinity],
};

// A laptop "matches" from this score (out of 100); the short list shows the best few.
// 70 keeps out a laptop that fits budget, size and weight but not the use.
export const FINDER_MATCH_FROM = 70;
export const FINDER_RESULTS = 3;

// "See an example result" answers, like the Figma example (a gaming laptop for home).
export const FINDER_EXAMPLE = {
  usage: 'gaming',
  budget: '60to90',
  portability: 'home',
  screen: '15',
};
