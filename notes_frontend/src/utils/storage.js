const defaultState = {
  notes: [],
  selectedId: null,
};

export const versionKey = 'version';

/**
 * Safe parse localStorage JSON with fallback.
 */
function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/**
 * PUBLIC_INTERFACE
 * Load notes state from localStorage under provided key.
 * Performs simple version guard and fallback to default.
 */
export function loadNotes(key) {
  const raw = window.localStorage.getItem(key);
  const data = parseJson(raw);
  if (!data || !Array.isArray(data.notes)) {
    return { ...defaultState, [versionKey]: 1 };
  }
  return { selectedId: data.selectedId ?? null, notes: data.notes ?? [], [versionKey]: 1 };
}

/**
 * PUBLIC_INTERFACE
 * Save notes state to localStorage under provided key.
 */
export function saveNotes(key, state) {
  const payload = JSON.stringify({ ...state, [versionKey]: 1 });
  window.localStorage.setItem(key, payload);
}

/**
 * PUBLIC_INTERFACE
 * Simple UID generator.
 */
export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/**
 * PUBLIC_INTERFACE
 * Format distance to now, rough and localized.
 */
export function formatDistanceToNow(ts) {
  const diff = Date.now() - ts;
  const sec = Math.round(diff / 1000);
  if (sec < 60) return `${sec}s ago`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const d = Math.round(hr / 24);
  return `${d}d ago`;
}
