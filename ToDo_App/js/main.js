/**
 * main.js — Bootstrap for ToDo_App (status-board version)
 */

import * as model from './model.js';
import * as render from './render.js';
import { isAvailable, localStorageAdapter } from './storage.js';
import { attachEvents, attachAddEvent, updateStats } from './events.js';

// ── Migrate / clear any stale data that used old schema ──────────────────
function migrateStorage() {
  const STORE_KEY = 'todoapp_tasks';
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) { localStorage.removeItem(STORE_KEY); return; }
    // Migrate old entries that have completed:bool but no status
    const migrated = parsed.map(t => ({
      ...t,
      status: t.status || (t.completed ? 'completed' : 'pending'),
    }));
    localStorage.setItem(STORE_KEY, JSON.stringify(migrated));
  } catch {
    localStorage.removeItem(STORE_KEY);
  }
}

// ── Seed sample data on first visit ────────────────────────────────────────
function seedIfEmpty() {
  const SEED_KEY = 'todoapp_seeded_v2';
  const STORE_KEY = 'todoapp_tasks';
  if (localStorage.getItem(SEED_KEY)) return;
  if (!localStorage.getItem(STORE_KEY)) {
    const now = Date.now();
    const seed = [
      { id: 's1', title: 'Read Chapter 3 of Clean Code',         status: 'completed',   createdAt: now-432000000, updatedAt: now-259200000 },
      { id: 's2', title: 'Complete React crash course',           status: 'completed',   createdAt: now-345600000, updatedAt: now-172800000 },
      { id: 's3', title: 'Build the Portfolio website',           status: 'in-progress', createdAt: now-259200000, updatedAt: now-86400000  },
      { id: 's4', title: 'Practice CSS Grid layout exercises',    status: 'in-progress', createdAt: now-172800000, updatedAt: now-43200000  },
      { id: 's5', title: 'Push daily code commits to GitHub',     status: 'pending',     createdAt: now-86400000,  updatedAt: now-86400000  },
      { id: 's6', title: 'Review pull request from team member',  status: 'pending',     createdAt: now-43200000,  updatedAt: now-43200000  },
      { id: 's7', title: 'Write unit tests for the To-Do App',    status: 'pending',     createdAt: now,           updatedAt: now           },
    ];
    localStorage.setItem(STORE_KEY, JSON.stringify(seed));
  }
  localStorage.setItem(SEED_KEY, '1');
}

document.addEventListener('DOMContentLoaded', () => {
  const boardEl   = document.getElementById('board');
  const inputEl   = document.getElementById('task-input');
  const addBtnEl  = document.querySelector('.btn-add');
  const warningEl = document.getElementById('warning-banner');
  const errorEl   = document.getElementById('error-banner');

  const storageOk = isAvailable();

  if (!storageOk && warningEl) {
    warningEl.removeAttribute('hidden');
    warningEl.textContent = '⚠️ Tasks will not be saved — localStorage is unavailable.';
  }

  if (storageOk) {
    migrateStorage();
    seedIfEmpty();
    model.setAdapter(localStorageAdapter);
    try {
      model.loadTasks(localStorageAdapter.load());
    } catch (err) {
      console.error(err);
      if (errorEl) { errorEl.removeAttribute('hidden'); errorEl.textContent = '🚨 Could not load saved tasks.'; }
    }
  }

  if (boardEl) {
    boardEl.innerHTML = render.renderBoard(model.getTasks());
    attachEvents(boardEl);
  }

  attachAddEvent(inputEl, addBtnEl);
  updateStats();

  window.addEventListener('unhandledrejection', () => {
    if (errorEl) {
      errorEl.removeAttribute('hidden');
      errorEl.textContent = '🚨 Could not save changes. Please try again.';
      setTimeout(() => { errorEl.setAttribute('hidden',''); }, 5000);
    }
  });
});
