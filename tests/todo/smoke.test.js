// Feature: arch-tech-web-dev — ToDo App smoke tests
import { describe, it, expect, beforeEach } from 'vitest';
import { validateTitle, createTask, deleteTask, toggleTask, updateTask, getTasks, resetState } from '../../ToDo_App/js/model.js';
import { renderTaskList, renderEmptyState, renderTaskItem, renderErrorBanner, renderWarningBanner } from '../../ToDo_App/js/render.js';

beforeEach(() => {
  resetState();
});

describe('validateTitle', () => {
  it('accepts valid title', () => {
    expect(validateTitle('Buy milk').valid).toBe(true);
  });
  it('rejects empty string', () => {
    expect(validateTitle('').valid).toBe(false);
  });
  it('rejects whitespace-only', () => {
    expect(validateTitle('   ').valid).toBe(false);
  });
  it('rejects title > 200 chars', () => {
    expect(validateTitle('a'.repeat(201)).valid).toBe(false);
  });
  it('trims title', () => {
    const r = validateTitle('  hello  ');
    expect(r.valid).toBe(true);
    expect(r.trimmed).toBe('hello');
  });
});

describe('createTask', () => {
  it('adds a task to the list', () => {
    createTask('Task 1');
    expect(getTasks()).toHaveLength(1);
    expect(getTasks()[0].title).toBe('Task 1');
  });
  it('trims title on add', () => {
    createTask('  Trimmed  ');
    expect(getTasks()[0].title).toBe('Trimmed');
  });
  it('rejects empty title', () => {
    const r = createTask('');
    expect(r.success).toBe(false);
    expect(getTasks()).toHaveLength(0);
  });
});

describe('deleteTask', () => {
  it('removes the task', () => {
    const { task } = createTask('Delete me');
    deleteTask(task.id);
    expect(getTasks()).toHaveLength(0);
  });
});

describe('toggleTask', () => {
  it('toggles completed to true then back', () => {
    const { task } = createTask('Toggle me');
    expect(task.completed).toBe(false);
    toggleTask(task.id);
    expect(getTasks()[0].completed).toBe(true);
    toggleTask(task.id);
    expect(getTasks()[0].completed).toBe(false);
  });
});

describe('updateTask', () => {
  it('updates title', () => {
    const { task } = createTask('Old title');
    updateTask(task.id, 'New title');
    expect(getTasks()[0].title).toBe('New title');
  });
  it('rejects empty title without mutating task', () => {
    const { task } = createTask('Keep me');
    const r = updateTask(task.id, '');
    expect(r.success).toBe(false);
    expect(getTasks()[0].title).toBe('Keep me');
  });
});

describe('render functions', () => {
  it('renderEmptyState returns non-empty string with role=status', () => {
    const html = renderEmptyState();
    expect(html).toContain('role="status"');
    expect(html.length).toBeGreaterThan(10);
  });

  it('renderTaskItem includes aria-label on checkbox and buttons', () => {
    const html = renderTaskItem({ id: 'abc', title: 'My task', completed: false });
    expect(html).toContain('aria-label="Mark \'My task\' as complete"');
    expect(html).toContain('aria-label="Edit task: My task"');
    expect(html).toContain('aria-label="Delete task: My task"');
  });

  it('renderTaskItem marks completed task', () => {
    const html = renderTaskItem({ id: 'abc', title: 'Done', completed: true });
    expect(html).toContain('completed');
    expect(html).toContain('checked');
  });

  it('renderTaskList returns empty state for empty array', () => {
    const html = renderTaskList([]);
    expect(html).toContain('role="status"');
  });

  it('renderErrorBanner includes role=alert', () => {
    expect(renderErrorBanner('Oops')).toContain('role="alert"');
  });

  it('renderWarningBanner includes role=status', () => {
    expect(renderWarningBanner('Warning')).toContain('role="status"');
  });
});
