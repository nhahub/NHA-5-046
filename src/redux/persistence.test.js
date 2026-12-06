import { configureStore, createSlice } from '@reduxjs/toolkit';

import { loadPersistedState, persistStore } from './persistence';

const cart = createSlice({
  name: 'cart',
  initialState: { items: [], promoCode: null },
  reducers: { add: (state, action) => void state.items.push(action.payload) },
});
const reducers = {
  cart: cart.reducer,
  wishlist: (state = { items: [] }) => state,
  compare: (state = { items: [] }) => state,
  auth: (state = { user: null }) => state,
};

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
});

it('fills fields missing from an older save with their defaults', () => {
  window.localStorage.setItem('worktech:cart', JSON.stringify({ items: ['a'] }));
  expect(loadPersistedState(reducers)).toEqual({ cart: { items: ['a'], promoCode: null } });
});

it('ignores broken saves', () => {
  window.localStorage.setItem('worktech:cart', '{not json');
  expect(loadPersistedState(reducers)).toEqual({});
});

it('saves a slice when it changes', () => {
  const store = configureStore({ reducer: reducers });
  const stop = persistStore(store);
  store.dispatch(cart.actions.add('x'));
  expect(JSON.parse(window.localStorage.getItem('worktech:cart')).items).toEqual(['x']);
  stop();
});

it('keeps a sign-in without "Keep me signed in" until the browser is closed', () => {
  const auth = createSlice({
    name: 'auth',
    initialState: { userId: null, accounts: [], remember: true },
    reducers: { set: (state, { payload }) => ({ ...state, ...payload }) },
  });
  const withAuth = { ...reducers, auth: auth.reducer };
  const store = configureStore({ reducer: withAuth });
  const stop = persistStore(store);
  store.dispatch(auth.actions.set({ userId: 'user-1', remember: false }));
  stop();

  expect(JSON.parse(window.localStorage.getItem('worktech:auth')).userId).toBeNull();
  expect(loadPersistedState(withAuth).auth.userId).toBe('user-1');

  window.sessionStorage.clear(); // The browser was closed.
  expect(loadPersistedState(withAuth).auth.userId).toBeNull();
});
