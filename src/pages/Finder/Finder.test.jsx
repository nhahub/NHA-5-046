import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';

import Finder from './Finder';
import cartReducer from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

// jsdom has no scrolling; each new question scrolls to the top.
beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

const laptop = (id, name, price, specs) => ({
  id,
  name,
  brand: 'ASUS',
  price,
  stock: 4,
  valueScore: 85,
  images: [],
  specs: {
    cpu: 'Intel Core i7-13650HX',
    gpu: 'NVIDIA GeForce RTX 4060',
    gpuTgp: 140,
    ram: 16,
    storage: 1024,
    cores: 14,
    refreshRate: 165,
    weight: 2.4,
    screen: 16,
    battery: '90 Wh',
    ...specs,
  },
});

const products = [
  laptop('strix', 'ROG Strix G16', 75000),
  laptop('tuf', 'TUF A15', 62000, { refreshRate: 144, gpuTgp: 95 }),
  laptop('zenbook', 'Zenbook 14', 48000, { gpu: 'Intel Arc', gpuTgp: null, weight: 1.2 }),
];

async function renderFinder() {
  api.get.mockResolvedValue({ data: products });
  const view = renderWithProviders(
    <Routes>
      <Route path="/finder" element={<Finder />} />
      <Route path="/compare" element={<p>Compare page</p>} />
    </Routes>,
    { route: '/finder', reducer: { compare: compareReducer, cart: cartReducer } },
  );
  await waitForData();
  return view;
}

it('asks one question at a time and ranks the laptops that fit', async () => {
  const user = userEvent.setup();
  await renderFinder();

  expect(screen.getByText('Question 1 / 4')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next →' })).toBeDisabled();

  await user.click(screen.getByRole('radio', { name: /Gaming/ }));
  await user.click(screen.getByRole('button', { name: 'Next →' }));
  expect(screen.getByRole('heading', { name: 'How much do you want to spend?' })).toHaveFocus();

  await user.click(screen.getByRole('radio', { name: /60,000–90,000 EGP/ }));
  await user.click(screen.getByRole('button', { name: 'Next →' }));
  await user.click(screen.getByRole('radio', { name: /Mostly at home/ }));
  await user.click(screen.getByRole('button', { name: 'Next →' }));
  await user.click(screen.getByRole('radio', { name: /15–16 inch/ }));
  await user.click(screen.getByRole('button', { name: 'Show my short list →' }));

  expect(screen.getByText('Your short list · 2 of 3 laptops match')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '2 laptops fit your answers.' })).toBeInTheDocument();
  const [first] = screen.getAllByRole('article');
  expect(first).toHaveTextContent('ROG Strix G16');
  expect(first).toHaveTextContent('Best match');
  expect(first).toHaveTextContent('100% match');
  expect(first).toHaveTextContent('NVIDIA GeForce RTX 4060 graphics for recent games');
});

it('keeps the answers in the side panel and goes back to a question from it', async () => {
  const user = userEvent.setup();
  await renderFinder();

  expect(screen.getAllByText('Not answered')).toHaveLength(4);
  await user.click(screen.getByRole('radio', { name: /Study/ }));
  await user.click(screen.getByRole('button', { name: 'Next →' }));

  expect(screen.getAllByText('Not answered')).toHaveLength(3);
  expect(screen.getByRole('complementary')).toHaveTextContent('Study');
  await user.click(screen.getByRole('button', { name: 'Edit Usage' }));
  expect(screen.getByRole('radio', { name: /Study/ })).toBeChecked();
});

it('shows the example result and sends the short list to Compare', async () => {
  const user = userEvent.setup();
  const { store } = await renderFinder();

  await user.click(screen.getByRole('button', { name: 'See an example result' }));
  await user.click(screen.getByRole('button', { name: 'Compare these 2 →' }));

  expect(store.getState().compare.items).toEqual(['strix', 'tuf']);
  expect(screen.getByText('Compare page')).toBeInTheDocument();
});

it('offers a bigger budget when nothing fits', async () => {
  const user = userEvent.setup();
  await renderFinder();

  for (const answer of [/Gaming/, /Under 25,000 EGP/, /Mostly at home/, /15–16 inch/]) {
    await user.click(screen.getByRole('radio', { name: answer }));
    await user.click(screen.getByRole('button', { name: /Next →|Show my short list/ }));
  }

  expect(screen.getByRole('heading', { name: 'No laptop fits every answer' })).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Widen my budget' }));
  expect(screen.getByRole('button', { name: '25,000–35,000 EGP' })).toBeInTheDocument();
});
