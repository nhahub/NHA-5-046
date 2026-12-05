import { configureStore } from '@reduxjs/toolkit';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ProductDetails from './ProductDetails';
import ToastProvider from '../../components/ui/ToastProvider';
import cartReducer, { selectCartItems } from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import wishlistReducer from '../../redux/wishlistSlice';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const review = {
  id: 'r-001',
  userName: 'Ahmed M.',
  city: 'Nasr City',
  rating: 5,
  title: 'Great screen',
  body: 'The OLED screen is amazing.',
  config: '16GB · 512GB',
  date: '2026-09-14',
  helpful: 12,
  verified: true,
};

const similarLaptop = {
  id: 'msi-prestige-13',
  brand: 'MSI',
  name: 'MSI Prestige 13 AI Evo',
  price: 75000,
  oldPrice: null,
  images: [],
  rating: 4.5,
  reviewsCount: 4,
  stock: 8,
  valueScore: 84,
  tags: ['ultrabook'],
  specs: { cpu: 'Intel Core Ultra 7 155H', ram: 16, storage: 512, gpu: 'Intel Arc' },
};

// GET /products/:id answers the laptop (or 404), GET /reviews its reviews,
// GET /products the list for Similar laptops.
function answer(product) {
  api.get.mockImplementation((url) => {
    if (url === '/reviews') return Promise.resolve({ data: [review] });
    if (url === '/products')
      return Promise.resolve({ data: [product, similarLaptop].filter(Boolean) });
    if (product) return Promise.resolve({ data: product });
    return Promise.reject(Object.assign(new Error('Not found'), { response: { status: 404 } }));
  });
}

// The laptop's own button; the Similar laptops cards below it have one each too.
const addToCart = () => screen.getAllByRole('button', { name: 'Add to cart' })[0];

const sampleLaptop = {
  id: 'asus-zenbook-14',
  brand: 'ASUS',
  name: 'Zenbook 14 OLED',
  price: 76999,
  oldPrice: null,
  currency: 'EGP',
  images: [],
  rating: 4.4,
  reviewsCount: 5,
  stock: 10,
  valueScore: 86,
  tags: ['ultrabook', 'oled'],
  specs: {
    cpu: 'Intel Core Ultra 7 255H',
    ram: 16,
    storage: 512,
    gpu: 'Intel Arc',
    gpuVram: null,
    weight: 1.2,
  },
  inTheBox: ['Zenbook 14 OLED', '65 W power adapter'],
  options: {
    memory: [
      { label: '16 GB', delta: 0 },
      { label: '32 GB', delta: 5500 },
    ],
    storage: [
      { label: '512 GB', delta: 0 },
      { label: '1 TB', delta: 4000 },
    ],
    warranty: [
      { label: '1 year', delta: 0 },
      { label: '2 years', delta: 3100 },
    ],
  },
};

function LocationProbe() {
  const location = useLocation();
  return (
    <output data-testid="location">
      {location.pathname}
      {location.search}
    </output>
  );
}

async function renderProductRoute(initialEntry = '/products/asus-zenbook-14') {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      compare: compareReducer,
      wishlist: wishlistReducer,
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <ToastProvider>
          <Routes>
            <Route
              path="/products/:id"
              element={
                <>
                  <ProductDetails />
                  <LocationProbe />
                </>
              }
            />
            <Route path="/checkout" element={<LocationProbe />} />
          </Routes>
        </ToastProvider>
      </MemoryRouter>
    </Provider>,
  );

  await waitForData();
  return { store };
}

describe('ProductDetails page', () => {
  beforeEach(() => {
    api.get.mockReset();
    answer(sampleLaptop);
  });

  it('shows EmptyState when the product is not found (404)', async () => {
    answer(null);

    await renderProductRoute('/products/missing-laptop');

    expect(screen.getByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
    expect(document.title).toBe('Laptop details · WorkTech');
  });

  it('names the browser tab after the laptop', async () => {
    await renderProductRoute();

    expect(document.title).toBe('Zenbook 14 OLED · WorkTech');
  });

  it('updates price, installment, URL params, and creates separate cart lines for different options', async () => {
    const { store } = await renderProductRoute('/products/asus-zenbook-14');

    // Add default 16 GB configuration
    await userEvent.click(addToCart());

    // Select 32 GB (+5,500 EGP -> 82,499 EGP)
    await userEvent.click(screen.getByRole('radio', { name: /32 GB/ }));

    expect(screen.getAllByText('82,499 EGP').length).toBeGreaterThan(0);
    expect(screen.getByTestId('location').textContent).toContain('memory=32+GB');

    // Add 32 GB configuration -> creates a second line in cart
    await userEvent.click(addToCart());

    const cartItems = selectCartItems(store.getState());
    expect(cartItems).toHaveLength(2);
    expect(cartItems[0].options.memory).toBe('16 GB');
    expect(cartItems[1].options.memory).toBe('32 GB');
  });

  it('opens a shared link with its options and keeps them when another one changes', async () => {
    const { store } = await renderProductRoute(
      '/products/asus-zenbook-14?memory=32%20GB&warranty=2%20years',
    );

    expect(screen.getByRole('radio', { name: /32 GB/ })).toBeChecked();
    expect(screen.getByRole('radio', { name: /2 years/ })).toBeChecked();
    expect(screen.getByText('85,599 EGP')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: /1 TB/ }));
    await userEvent.click(addToCart());

    expect(selectCartItems(store.getState())[0]).toMatchObject({
      options: { memory: '32 GB', storage: '1 TB', warranty: '2 years' },
      price: 89599,
      warrantyDelta: 3100,
    });
  });

  it('follows the chosen options and plan in the monthly price', async () => {
    await renderProductRoute('/products/asus-zenbook-14?memory=32%20GB');
    expect(screen.getByRole('button', { name: /^24/, pressed: true })).toHaveTextContent(
      '3,437 EGP',
    );

    await userEvent.click(screen.getByRole('button', { name: /^12/ }));

    expect(screen.getByRole('button', { name: /^12/, pressed: true })).toHaveTextContent(
      '6,875 EGP',
    );
    expect(screen.getAllByText('6,875 EGP')).toHaveLength(2);
  });

  it('switches between the specifications, the box and the reviews', async () => {
    await renderProductRoute('/products/asus-zenbook-14');
    expect(screen.getByText('1.2 kg')).toBeInTheDocument();
    expect(screen.queryByText('GPU VRAM')).not.toBeInTheDocument();
    // Only the Customer reviews section has asked for the reviews so far; the tab loads them when opened.
    expect(api.get.mock.calls.filter(([url]) => url === '/reviews')).toHaveLength(1);

    await userEvent.click(screen.getByRole('tab', { name: 'In the box' }));
    expect(screen.getByText('65 W power adapter')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('tab', { name: 'Reviews (5)' }));
    await waitForData();
    expect(within(screen.getByRole('tabpanel')).getByText('Great screen')).toBeInTheDocument();
  });

  it('renders customer reviews, increments Helpful once per visitor, and shows similar laptops', async () => {
    await renderProductRoute('/products/asus-zenbook-14');

    expect(screen.getByRole('heading', { name: 'Customer reviews' })).toBeInTheDocument();
    expect(screen.getByText('Verified purchase')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Helpful (12)' }));
    expect(screen.getByRole('button', { name: 'Helpful (13)' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Helpful (13)' }));
    expect(screen.getByRole('button', { name: 'Helpful (13)' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Similar laptops' })).toBeInTheDocument();
    expect(screen.getByText('MSI Prestige 13 AI Evo')).toBeInTheDocument();
  });

  it('adds configured item and navigates to checkout on Buy now', async () => {
    const { store } = await renderProductRoute('/products/asus-zenbook-14?memory=32%20GB');

    await userEvent.click(screen.getByRole('button', { name: 'Buy now' }));

    expect(selectCartItems(store.getState())).toHaveLength(1);
    expect(screen.getByTestId('location').textContent).toBe('/checkout');
  });
});
