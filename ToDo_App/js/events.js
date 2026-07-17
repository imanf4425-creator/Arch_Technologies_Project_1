/**
 * events.js — Event delegation for ToDo_App (status-board version)
 */

import * as model from './model.js';
import * as render from './render.js';

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
            .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function getTaskId(el) {
  const card = el.closest('[data-id]');
  return card ? card.dataset.id : null;
}

function reRender() {
  const board = document.getElementById('board');
  if (board) board.innerHTML = render.renderBoard(model.getTasks());
  updateStats();
}

function updateStats() {
  const tasks = model.getTasks();
  const total    = tasks.length;
  const done     = tasks.filter(t => t.status === 'completed').length;
  const progress = total > 0 ? Math.round(done / total * 100) : 0;

  const bar   = document.getElementById('progress-bar');
  const pct   = document.getElementById('progress-pct');
  const tot   = document.getElementById('stat-total');
  const doneEl = document.getElementById('stat-done');

  if (bar)    bar.style.width = progress + '%';
  if (pct)    pct.textContent = progress + '%';
  if (tot)    tot.textContent = total;
  if (doneEl) doneEl.textContent = done;
}

function activateEditMode(id) {
  const task = model.getTasks().find(t => t.id === id);
  if (!task) return;
  const card = document.querySelector(`[data-id="${CSS.escape(id)}"]`);
  if (!card) return;

  const safeTitle = escapeHtml(task.title);
  const safeId    = escapeHtml(id);
  card.querySelector('.task-title').outerHTML =
    `<input type="text" class="task-edit-input" value="${safeTitle}" maxlength="200"
      aria-label="Edit task title" data-editing-id="${safeId}">
     <span class="field-error task-edit-error" id="err-${safeId}"></span>`;

  const input = card.querySelector('.task-edit-input');
  if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }

  // swap edit/delete for save/cancel
  const actions = card.querySelector('.task-actions');
  actions.innerHTML =
    `<button class="btn-save"   aria-label="Save">💾 Save</button>
     <button class="btn-cancel" aria-label="Cancel">✕</button>`;
}

function saveEdit(id) {
  const card  = document.querySelector(`[data-id="${CSS.escape(id)}"]`);
  const input = card?.querySelector('.task-edit-input');
  if (!input) return;
  const result = model.updateTask(id, input.value);
  if (!result.success) {
    const errEl = card.querySelector('.task-edit-error');
    if (errEl) errEl.textContent = result.error;
    input.focus();
    return;
  }
  reRender();
}

function cancelEdit() { reRender(); }

// Board-level delegation
export function attachEvents(boardEl) {
  if (!boardEl) return;

  boardEl.addEventListener('click', (e) => {
    const t  = e.target;
    const id = getTaskId(t);
    if (!id) return;

    if (t.closest('.btn-edit'))   { activateEditMode(id); return; }
    if (t.closest('.btn-save'))   { saveEdit(id); return; }
    if (t.closest('.btn-cancel')) { cancelEdit(); return; }
    if (t.closest('.btn-delete')) {
      if (confirm('Delete this task?')) { model.deleteTask(id); reRender(); }
      return;
    }
    if (t.closest('.btn-status')) {
      const status = t.closest('.btn-status').dataset.status;
      model.setStatus(id, status);
      reRender();
      return;
    }
  });

  boardEl.addEventListener('keydown', (e) => {
    const t  = e.target;
    const id = getTaskId(t);
    if (!id) return;
    if (t.matches('.task-edit-input')) {
      if (e.key === 'Enter')  { e.preventDefault(); saveEdit(id); }
      if (e.key === 'Escape') { e.preventDefault(); cancelEdit(); }
    }
  });
}

export function attachAddEvent(inputEl, btnEl) {
  if (!inputEl || !btnEl) return;
  const errorSpan = document.getElementById('task-input-error');

  function handleAdd() {
    const result = model.createTask(inputEl.value);
    if (!result.success) {
      if (errorSpan) errorSpan.textContent = result.error;
      inputEl.focus();
      return;
    }
    if (errorSpan) errorSpan.textContent = '';
    inputEl.value = '';
    reRender();
  }

  btnEl.addEventListener('click', handleAdd);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAdd(); }
    else if (errorSpan) errorSpan.textContent = '';
  });
  inputEl.addEventListener('input', () => { if (errorSpan) errorSpan.textContent = ''; });
}

export { updateStats };
