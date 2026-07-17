/**
 * @file contact.js
 * @module contact
 *
 * Contact form module for Portfolio_Site.
 *
 * Exports:
 *  - validateContactForm(formData)  — pure validation function (no DOM access)
 *  - handleFormSubmit(event)        — DOM submit event handler
 *  - initContactForm()              — attaches handlers to #contact-form; call
 *                                     once from main.js after the DOM is ready
 *
 * Validation rules (Requirements 9.3, 9.4):
 *  - name    : required, ≤ 100 characters
 *  - email   : required, ≤ 254 characters, must match /^[^\s@]+@[^\s@]+\.[^\s@]+$/
 *  - message : required, ≤ 1000 characters
 */

// ---------------------------------------------------------------------------
// Pure validation
// ---------------------------------------------------------------------------

/**
 * Validates contact form data without touching the DOM.
 *
 * @param {{ name: string, email: string, message: string }} formData
 * @returns {{ valid: boolean, errors: { name?: string, email?: string, message?: string } }}
 */
export function validateContactForm(formData) {
  const errors = {};

  const name    = typeof formData.name    === 'string' ? formData.name.trim()    : '';
  const email   = typeof formData.email   === 'string' ? formData.email.trim()   : '';
  const message = typeof formData.message === 'string' ? formData.message.trim() : '';

  // name
  if (name.length === 0) {
    errors.name = 'Name is required.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  // email
  if (email.length === 0) {
    errors.email = 'Email is required.';
  } else if (email.length > 254) {
    errors.email = 'Email must be 254 characters or fewer.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // message
  if (message.length === 0) {
    errors.message = 'Message is required.';
  } else if (message.length > 1000) {
    errors.message = 'Message must be 1000 characters or fewer.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

// ---------------------------------------------------------------------------
// DOM submit handler
// ---------------------------------------------------------------------------

/**
 * Handles the contact form's submit event.
 *
 * On validation failure:
 *  - Injects inline error messages into the #contact-{field}-error spans.
 *  - Focuses the first invalid field.
 *  - Prevents form submission.
 *
 * On success:
 *  - Reveals the #contact-confirmation element with a confirmation message.
 *  - Resets all form fields.
 *
 * @param {SubmitEvent} event
 */
export function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const formData = {
    name:    form.querySelector('#contact-name')?.value    ?? '',
    email:   form.querySelector('#contact-email')?.value   ?? '',
    message: form.querySelector('#contact-message')?.value ?? '',
  };

  const { valid, errors } = validateContactForm(formData);

  // Clear all previous inline errors before re-evaluating
  ['name', 'email', 'message'].forEach(field => {
    const errorEl = form.querySelector(`#contact-${field}-error`);
    if (errorEl) errorEl.textContent = '';
  });

  if (!valid) {
    // Inject inline error messages
    Object.entries(errors).forEach(([field, msg]) => {
      const errorEl = form.querySelector(`#contact-${field}-error`);
      if (errorEl) errorEl.textContent = msg;
    });

    // Move focus to the first field that has an error
    const firstErrorField = Object.keys(errors)[0];
    form.querySelector(`#contact-${firstErrorField}`)?.focus();
    return;
  }

  // Success path: show confirmation message and reset the form
  const confirmation = form.querySelector('#contact-confirmation');
  if (confirmation) {
    confirmation.removeAttribute('hidden');
    confirmation.textContent = 'Thank you! Your message has been sent.';
  }
  form.reset();
}

// ---------------------------------------------------------------------------
// Initialisation
// ---------------------------------------------------------------------------

/**
 * Attaches the submit handler and per-field blur validation to #contact-form.
 * Call once from main.js after the DOM is fully populated.
 */
export function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  // Full-form validation on submit
  form.addEventListener('submit', handleFormSubmit);

  // Per-field blur validation for immediate feedback
  ['contact-name', 'contact-email', 'contact-message'].forEach(id => {
    const field = form.querySelector(`#${id}`);
    if (!field) return;

    field.addEventListener('blur', () => {
      const fieldName = id.replace('contact-', '');
      const formData = {
        name:    form.querySelector('#contact-name')?.value    ?? '',
        email:   form.querySelector('#contact-email')?.value   ?? '',
        message: form.querySelector('#contact-message')?.value ?? '',
      };
      const { errors } = validateContactForm(formData);
      const errorEl = form.querySelector(`#contact-${fieldName}-error`);
      if (errorEl) errorEl.textContent = errors[fieldName] ?? '';
    });
  });
}
