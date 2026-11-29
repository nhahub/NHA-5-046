import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import cartReducer from './cartSlice';
import compareReducer from './compareSlice';
import { loadPersistedState, persistStore } from './persistence';
import wishlistReducer from './wishlistSlice';
import { baseApi } from '../api/baseApi';

const sliceReducers = {
  cart: cartReducer,
  wishlist: wishlistReducer,
  compare: compareReducer,
  auth: authReducer,
};

export const store = configureStore({
  reducer: { [baseApi.reducerPath]: baseApi.reducer, ...sliceReducers },
  preloadedState: loadPersistedState(sliceReducers),
  middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});

persistStore(store);
