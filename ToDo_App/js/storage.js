/**
 * storage.js — Storage adapters for ToDo_App
 * Feature: arch-tech-web-dev
 *
 * Exports the localStorageAdapter, httpAdapter (stub), setAdapter, and
 * isAvailable helpers. model.js calls only adapter.save() and adapter.load()
 * — it has no knowledge of which adapter is active (Strategy pattern).
 *
 * Requirements: 16.1, 16.2, 16.3
 */

const STORAGE_KEY = 'todoapp_tasks';

// ---------------------------------------------------------------------------
// Schema validation
// ---------------------------------------------------------------------------

/**
 * Returns true if the value looks like a valid Task object.
 * Malformed entries are discarded on load.
 * @param {*} task
 * @returns {boolean}
 */
const VALID_STATUSES = ['pending', 'in-progress', 'completed'];

function isValidTask(task) {
  if (task === null || typeof task !== 'object') return false;
  if (typeof task.id !== 'string' || task.id.length === 0) return false;
  if (typeof task.title !== 'string' || task.title.length === 0) return false;
  if (typeof task.createdAt !== 'number') return false;
  if (typeof task.updatedAt !== 'number') return false;
  // Accept both old format (completed: bool) and new format (status: string)
  const hasStatus    = VALID_STATUSES.includes(task.status);
  const hasCompleted = typeof task.completed === 'boolean';
  return hasStatus || hasCompleted;
}

// ---------------------------------------------------------------------------
// localStorage availability check
// ---------------------------------------------------------------------------

/**
 * Returns true if localStorage is available and writable.
 * @returns {boolean}
 */
export function isAvailable() {
  try {
    const testKey = '__todoapp_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// LocalStorage adapter
// ---------------------------------------------------------------------------

export const localStorageAdapter = {
  /**
   * Serialises and saves the task list to localStorage.
   * @param {Task[]} tasks
   */
  save(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },

  /**
   * Loads, validates and returns the saved task list.
   * Malformed entries are discarded with a console warning.
   * Returns [] on any parse failure.
   * @returns {Task[]}
   */
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        console.warn('[ToDo_App] localStorage data is not an array — discarding.');
        return [];
      }
      const valid = parsed.filter(t => {
        if (isValidTask(t)) return true;
        console.warn('[ToDo_App] Discarding malformed task entry:', t);
        return false;
      });
      return valid;
    } catch (err) {
      console.warn('[ToDo_App] Failed to parse localStorage data:', err);
      return [];
    }
  },
};

// ---------------------------------------------------------------------------
// HTTP adapter stub (optional, for future backend integration)
// ---------------------------------------------------------------------------

export const httpAdapter = {
  /** @returns {Promise<void>} */
  save(_tasks) {
    return Promise.reject(new Error('httpAdapter: Not configured.'));
  },
  /** @returns {Promise<Task[]>} */
  load() {
    return Promise.reject(new Error('httpAdapter: Not configured.'));
  },
};

// ---------------------------------------------------------------------------
// Active adapter — defaults to localStorageAdapter
// ---------------------------------------------------------------------------

/** @type {{ save: function, load: function }} */
let _activeAdapter = localStorageAdapter;

/**
 * Switches the active storage adapter.
 * Call from main.js before the app boots if you want to use the HTTP adapter.
 * @param {{ save: function, load: function }} adapter
 */
export function setAdapter(adapter) {
  _activeAdapter = adapter;
}

/**
 * Returns the currently active adapter.
 * model.js uses this via the default export from main.js — not accessed directly.
 */
export function getAdapter() {
  return _activeAdapter;
}
