/**
 * model.js — In-memory task state and validation for ToDo_App
 * Feature: arch-tech-web-dev
 *
 * Task status: 'pending' | 'in-progress' | 'completed'
 */

/**
 * @typedef {{ id: string, title: string, status: 'pending'|'in-progress'|'completed', createdAt: number, updatedAt: number }} Task
 */

export const STATUS = {
  PENDING:     'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED:   'completed',
};

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

export function validateTitle(raw) {
  const trimmed = typeof raw === 'string' ? raw.trim() : '';
  if (trimmed.length === 0)  return { valid: false, error: 'Title is required.' };
  if (trimmed.length > 200)  return { valid: false, error: 'Title must be 200 characters or fewer.' };
  return { valid: true, trimmed };
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

let _adapter = null;
let tasks = [];

export function setAdapter(adapter) { _adapter = adapter; }

function persist() {
  if (_adapter) {
    try { _adapter.save(tasks); }
    catch (err) { console.error('Persistence error:', err); throw err; }
  }
}

function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

// ---------------------------------------------------------------------------
// CRUD
// ---------------------------------------------------------------------------

export function getTasks() { return [...tasks]; }
export function resetState() { tasks = []; }

export function createTask(title) {
  const result = validateTitle(title);
  if (!result.valid) return { success: false, error: result.error };
  const task = {
    id: generateId(),
    title: result.trimmed,
    status: STATUS.PENDING,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  tasks.push(task);
  persist();
  return { success: true, task };
}

export function updateTask(id, newTitle) {
  const result = validateTitle(newTitle);
  if (!result.valid) return { success: false, error: result.error };
  const task = tasks.find((t) => t.id === id);
  if (!task) return { success: false, error: 'Task not found.' };
  task.title = result.trimmed;
  task.updatedAt = Date.now();
  persist();
  return { success: true, task };
}

export function setStatus(id, status) {
  if (![STATUS.PENDING, STATUS.IN_PROGRESS, STATUS.COMPLETED].includes(status)) return null;
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.status = status;
  task.updatedAt = Date.now();
  persist();
  return task;
}

export function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  persist();
}

// Keep backward compat for tests
export function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return null;
  task.status = task.status === STATUS.COMPLETED ? STATUS.PENDING : STATUS.COMPLETED;
  task.updatedAt = Date.now();
  persist();
  return task;
}

export function loadTasks(loadedTasks) {
  if (!Array.isArray(loadedTasks)) { tasks = []; return; }
  // Migrate old format: completed:bool → status string
  tasks = loadedTasks.map(t => ({
    ...t,
    status: t.status || (t.completed ? STATUS.COMPLETED : STATUS.PENDING),
  }));
}
