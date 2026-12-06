import { loadSessionState, loadState, saveSessionState, saveState } from '../utils/storage';

// Slices kept between visits. Server data is never persisted.
export const PERSISTED_SLICES = ['cart', 'wishlist', 'compare', 'auth'];

// "Keep me signed in" off: the signed-in user is kept in sessionStorage only, so the sign-in
// ends when the browser is closed. The accounts themselves are always kept.
const SESSION_USER = 'sessionUser';

function saveAuth(auth) {
  const remembered = auth.remember !== false;
  saveState('auth', remembered ? auth : { ...auth, userId: null });
  saveSessionState(SESSION_USER, remembered ? null : auth.userId);
}

/**
 * Reads the saved slices and lays them over each slice's initial state,
 * so a field added later still has its default for people with an older save.
 */
export function loadPersistedState(reducers) {
  const state = PERSISTED_SLICES.reduce((loaded, key) => {
    const saved = loadState(key, undefined);
    if (saved === undefined || saved === null || typeof saved !== 'object') return loaded;
    const initial = reducers[key](undefined, { type: '@@worktech/init' });
    return { ...loaded, [key]: { ...initial, ...saved } };
  }, {});

  const sessionUser = loadSessionState(SESSION_USER, null);
  if (state.auth && !state.auth.userId && sessionUser) {
    state.auth = { ...state.auth, userId: sessionUser };
  }
  return state;
}

/** Saves a persisted slice only when it changed. Returns the unsubscribe function. */
export function persistStore(store) {
  let previous = store.getState();
  return store.subscribe(() => {
    const current = store.getState();
    PERSISTED_SLICES.forEach((key) => {
      if (current[key] === previous[key]) return;
      if (key === 'auth') saveAuth(current.auth);
      else saveState(key, current[key]);
    });
    previous = current;
  });
}
