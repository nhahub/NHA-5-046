// Safe browser storage access: private mode, full storage or bad JSON never break the app.
// localStorage keeps a value between visits; sessionStorage until the browser is closed.
const PREFIX = 'worktech:';

function read(area, key, fallback) {
  try {
    const raw = window[area].getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(area, key, value) {
  try {
    window[area].setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Storage is unavailable or full: the app keeps working without persistence.
  }
}

export const loadState = (key, fallback) => read('localStorage', key, fallback);
export const saveState = (key, value) => write('localStorage', key, value);
export const loadSessionState = (key, fallback) => read('sessionStorage', key, fallback);
export const saveSessionState = (key, value) => write('sessionStorage', key, value);
