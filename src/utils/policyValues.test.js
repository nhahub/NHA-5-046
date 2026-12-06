import { policyValues } from './policyValues';

it('formats the free delivery threshold, the fees and the cash on delivery limit', () => {
  expect(policyValues('en')).toEqual({
    threshold: '20,000 EGP',
    fee: '150 EGP',
    expressFee: '150 EGP',
    codMax: '50,000 EGP',
  });
});
