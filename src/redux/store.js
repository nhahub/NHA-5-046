import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import cartReducer from './cartSlice';
import compareReducer from './compareSlice';
import { loadPersistedState, persistStore } from './persistence';
import wishlistReducer from './wishlistSlice';

const reducers = {
  cart: cartReducer,
  wishlist: wishlistReducer,
  compare: compareReducer,
  auth: authReducer,
};

export const store = configureStore({
  reducer: reducers,
  // The cart, wishlist, compare list and accounts saved in localStorage last time.
  preloadedState: loadPersistedState(reducers),
});

persistStore(store);
