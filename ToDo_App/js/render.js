/**
 * render.js — Pure render functions for ToDo_App
 * Status-based 3-column board: pending | in-progress | completed
 */

import { STATUS } from './model.js';

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const STATUS_LABELS = {
  [STATUS.PENDING]:     { label: 'Pending',     icon: '🕐', cls: 'pending' },
  [STATUS.IN_PROGRESS]: { label: 'In Progress', icon: '⚡', cls: 'in-progress' },
  [STATUS.COMPLETED]:   { label: 'Completed',   icon: '✅', cls: 'completed' },
};

export function renderTaskItem(task) {
  const s     = STATUS_LABELS[task.status] || STATUS_LABELS[STATUS.PENDING];
  const safe  = escapeHtml(task.title);
  const safeId = escapeHtml(task.id);
  const date  = new Date(task.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const pendingBtn     = task.status !== STATUS.PENDING
    ? `<button class="btn-status btn-set-pending"    data-status="pending"      title="Move to Pending">🕐</button>` : '';
  const inProgressBtn  = task.status !== STATUS.IN_PROGRESS
    ? `<button class="btn-status btn-set-inprogress" data-status="in-progress"  title="Move to In Progress">⚡</button>` : '';
  const completedBtn   = task.status !== STATUS.COMPLETED
    ? `<button class="btn-status btn-set-completed"  data-status="completed"    title="Mark Complete">✅</button>` : '';

  return `<div class="task-card ${s.cls}" data-id="${safeId}" role="article">
  <div class="task-card-header">
    <span class="task-badge ${s.cls}">${s.icon} ${s.label}</span>
    <span class="task-date">${date}</span>
  </div>
  <p class="task-title">${safe}</p>
  <div class="task-footer">
    <div class="task-status-btns" aria-label="Change status">
      ${pendingBtn}${inProgressBtn}${completedBtn}
    </div>
    <div class="task-actions">
      <button class="btn-edit"   aria-label="Edit task: ${safe}">✏️</button>
      <button class="btn-delete" aria-label="Delete task: ${safe}">🗑️</button>
    </div>
  </div>
</div>`;
}

export function renderBoard(tasks) {
  const groups = {
    [STATUS.PENDING]:     tasks.filter(t => t.status === STATUS.PENDING),
    [STATUS.IN_PROGRESS]: tasks.filter(t => t.status === STATUS.IN_PROGRESS),
    [STATUS.COMPLETED]:   tasks.filter(t => t.status === STATUS.COMPLETED),
  };

  function col(status) {
    const { label, icon, cls } = STATUS_LABELS[status];
    const items = groups[status];
    const cards = items.length
      ? items.map(renderTaskItem).join('')
      : `<div class="col-empty">No tasks here</div>`;
    return `<div class="board-col" data-col="${status}">
  <div class="col-header ${cls}">
    <span>${icon} ${label}</span>
    <span class="col-count">${items.length}</span>
  </div>
  <div class="col-body">${cards}</div>
</div>`;
  }

  return `<div class="board">
  ${col(STATUS.PENDING)}
  ${col(STATUS.IN_PROGRESS)}
  ${col(STATUS.COMPLETED)}
</div>`;
}

// Keep these for backward compat with tests
export function renderTaskList(tasks) { return renderBoard(tasks); }
export function renderEmptyState() { return '<div class="col-empty">No tasks</div>'; }
export function renderErrorBanner(msg) { return `<div role="alert" class="banner banner-error">${escapeHtml(msg)}</div>`; }
export function renderWarningBanner(msg) { return `<div role="status" class="banner banner-warning">${escapeHtml(msg)}</div>`; }
