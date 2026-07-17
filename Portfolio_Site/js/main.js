/**
 * main.js — Application entry point for Portfolio_Site
 *
 * Bootstraps the portfolio on DOMContentLoaded:
 *  1. Imports all data objects from ./data.js
 *  2. Imports all render functions from ./render.js
 *  3. Mounts each section's rendered HTML into its `.section-content` container
 *  4. Initialises navigation (smooth scroll, active links, hamburger menu)
 *  5. Initialises the contact form (validation and submission handling)
 *  6. Sets the footer copyright year dynamically
 *
 * Requirements: 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 9.1
 */

import {
  introduction,
  background,
  projects,
  skills,
  experience,
  testimonials,
  blog,
  achievements,
  contact,
} from './data.js';

import {
  renderIntroduction,
  renderBackground,
  renderProjects,
  renderSkills,
  renderExperience,
  renderTestimonials,
  renderBlog,
  renderAchievements,
  renderContact,
} from './render.js';

import { initNav } from './nav.js';
import { initContactForm } from './contact.js';

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

/**
 * Finds `#sectionId .section-content` and sets its innerHTML.
 * Silently skips if the element is not present in the DOM.
 *
 * @param {string} sectionId - The id of the parent <section>.
 * @param {string} html      - HTML string to inject.
 */
function mountSection(sectionId, html) {
  const el = document.querySelector(`#${sectionId} .section-content`);
  if (el) el.innerHTML = html;
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  // Mount all sections
  mountSection('introduction', renderIntroduction(introduction));
  mountSection('background',   renderBackground(background));
  mountSection('projects',     renderProjects(projects));
  mountSection('skills',       renderSkills(skills));
  mountSection('experience',   renderExperience(experience));
  mountSection('testimonials', renderTestimonials(testimonials));
  mountSection('blog',         renderBlog(blog));
  mountSection('achievements', renderAchievements(achievements));
  mountSection('contact',      renderContact(contact));

  // Initialise navigation after all sections are in the DOM
  initNav();

  // Initialise contact form after the contact section is mounted
  initContactForm();

  // Set footer copyright year dynamically
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
