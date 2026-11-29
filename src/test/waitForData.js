import { act } from '@testing-library/react';

/**
 * Pages load their data in useEffect with api.get. In tests api.get is mocked;
 * this lets its answer arrive and the page show the data before the test checks it.
 */
export async function waitForData() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}
