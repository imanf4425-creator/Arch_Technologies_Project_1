/**
 * render.js — Render module for Portfolio_Site
 *
 * Contains pure functions that transform portfolio data objects into HTML strings.
 * All functions are side-effect-free: same input always produces the same output,
 * and no function accesses or modifies the DOM directly.
 *
 * Usage:
 *   import { renderIntroduction } from './render.js';
 *   sectionEl.innerHTML = renderIntroduction(data.introduction);
 */

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

/**
 * Escapes HTML special characters to prevent XSS when interpolating user data
 * into HTML strings.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------------------
// Introduction
// ---------------------------------------------------------------------------

/**
 * Renders the Introduction section HTML string.
 *
 * If any of `name`, `bio`, or `ambitions` is missing, null, undefined, or
 * contains only whitespace, a placeholder message is returned instead.
 *
 * @param {{ name: string, bio: string, ambitions: string }} data
 * @returns {string} HTML string
 */
export function renderIntroduction(data) {
  const name      = data && data.name;
  const bio       = data && data.bio;
  const ambitions = data && data.ambitions;

  if (
    typeof name !== 'string' || name.trim() === '' ||
    typeof bio  !== 'string' || bio.trim()  === '' ||
    typeof ambitions !== 'string' || ambitions.trim() === ''
  ) {
    return '<p class="placeholder-message">This section is under construction</p>';
  }

  return `<div class="intro-content container">
  <h2 class="intro-name">${escapeHtml(name)}</h2>
  <p class="intro-role">Full Stack Web Developer &amp; Software Engineering Student</p>
  <p class="intro-bio">${escapeHtml(bio)}</p>
  <blockquote class="intro-ambitions">${escapeHtml(ambitions)}</blockquote>
  <div class="intro-cta">
    <a href="#projects" class="btn btn-primary">View My Work</a>
    <a href="#contact"  class="btn btn-outline">Get In Touch</a>
  </div>
</div>`;
}

// ---------------------------------------------------------------------------
// Background
// ---------------------------------------------------------------------------

/** Month names for converting month number (1–12) to a full month name. */
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Renders the Background section (education + certifications).
 * Entries are sorted in descending year order (most recent first).
 * Certification entries use month as a tiebreaker (descending) when years match.
 *
 * If `data.education` is empty or missing, the education subsection is omitted.
 * If `data.certifications` is empty or missing, the certifications subsection is omitted.
 * All string values are escaped with `escapeHtml`.
 *
 * @param {{ education: Array<{institution: string, degree: string, year: number}>, certifications: Array<{name: string, issuer: string, month: number, year: number}> }} data
 * @returns {string} HTML string
 */
export function renderBackground(data) {
  const education = Array.isArray(data && data.education) ? data.education : [];
  const certifications = Array.isArray(data && data.certifications) ? data.certifications : [];

  // Sort education: descending by year
  const sortedEducation = education.slice().sort((a, b) => b.year - a.year);

  // Sort certifications: descending by year, then descending by month as tiebreaker
  const sortedCerts = certifications.slice().sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.month - a.month;
  });

  let html = '<div class="background-content">';

  // Education subsection
  if (sortedEducation.length > 0) {
    const entries = sortedEducation.map(entry => `<div class="entry education-entry">
    <span class="entry-year">${escapeHtml(String(entry.year))}</span>
    <div class="entry-details">
      <strong class="entry-institution">${escapeHtml(entry.institution)}</strong>
      <span class="entry-degree">${escapeHtml(entry.degree)}</span>
    </div>
  </div>`).join('\n  ');

    html += `
  <h3 class="subsection-heading">Education</h3>
  <div class="entry-list education-list">
  ${entries}
  </div>`;
  }

  // Certifications subsection
  if (sortedCerts.length > 0) {
    const entries = sortedCerts.map(entry => {
      const monthName = MONTH_NAMES[(entry.month - 1)] || String(entry.month);
      return `<div class="entry cert-entry">
    <span class="entry-year">${escapeHtml(monthName)}/${escapeHtml(String(entry.year))}</span>
    <div class="entry-details">
      <strong class="entry-cert-name">${escapeHtml(entry.name)}</strong>
      <span class="entry-issuer">${escapeHtml(entry.issuer)}</span>
    </div>
  </div>`;
    }).join('\n  ');

    html += `
  <h3 class="subsection-heading">Certifications</h3>
  <div class="entry-list cert-list">
  ${entries}
  </div>`;
  }

  html += '\n</div>';

  return html;
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

/**
 * Renders the Projects section HTML string.
 *
 * Entries missing any of `title`, `description`, `role`, `technologies`
 * (empty array counts as missing), or `outcome` are silently skipped.
 * When the optional `url` field is present and non-empty, an anchor with
 * `target="_blank" rel="noopener noreferrer"` is included in the card.
 *
 * @param {Array<{title: string, description: string, role: string, technologies: string[], outcome: string, url?: string}>} projects
 * @returns {string} HTML string
 */
export function renderProjects(projects) {
  const list = Array.isArray(projects) ? projects : [];

  const cards = list
    .filter(p =>
      p &&
      typeof p.title === 'string' && p.title.trim() !== '' &&
      typeof p.description === 'string' && p.description.trim() !== '' &&
      typeof p.role === 'string' && p.role.trim() !== '' &&
      Array.isArray(p.technologies) && p.technologies.length > 0 &&
      typeof p.outcome === 'string' && p.outcome.trim() !== ''
    )
    .map(p => {
      const techItems = p.technologies
        .map(t => `      <li class="badge">${escapeHtml(String(t))}</li>`)
        .join('\n');

      const linkHtml = (typeof p.url === 'string' && p.url.trim() !== '')
        ? `\n  <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View project: ${escapeHtml(p.title)} (opens in new tab)">View Project ↗</a>`
        : '';

      return `<article class="card project-card">
  <h3 class="project-title">${escapeHtml(p.title)}</h3>
  <p class="project-description">${escapeHtml(p.description)}</p>
  <p class="project-role"><strong>Role:</strong> ${escapeHtml(p.role)}</p>
  <div class="project-technologies">
    <strong>Technologies:</strong>
    <ul class="tech-list">
${techItems}
    </ul>
  </div>
  <p class="project-outcome"><strong>Outcome:</strong> ${escapeHtml(p.outcome)}</p>${linkHtml}
</article>`;
    });

  if (cards.length === 0) {
    return '<p class="placeholder-message">No projects to display.</p>';
  }

  return `<div class="projects-grid">
${cards.join('\n')}
</div>`;
}

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

/**
 * Renders the Skills section HTML string.
 *
 * Technical and Soft skill categories are each rendered only when their
 * respective arrays are non-empty. If both are empty/missing, a placeholder
 * message is returned.
 *
 * @param {{ technical: string[], soft: string[] }} skills
 * @returns {string} HTML string
 */
export function renderSkills(skills) {
  const technical = Array.isArray(skills && skills.technical) ? skills.technical.filter(s => typeof s === 'string' && s.trim() !== '') : [];
  const soft = Array.isArray(skills && skills.soft) ? skills.soft.filter(s => typeof s === 'string' && s.trim() !== '') : [];

  if (technical.length === 0 && soft.length === 0) {
    return '<p class="placeholder-message">No skills listed yet.</p>';
  }

  /**
   * Builds the HTML block for a single category.
   * @param {string} heading - The category heading text.
   * @param {string[]} items - The skill names.
   * @returns {string}
   */
  function renderCategory(heading, items) {
    const listItems = items
      .map(skill => `      <li class="badge skill-badge">${escapeHtml(skill)}</li>`)
      .join('\n');
    return `  <div class="skills-category">
    <h3 class="skills-category-heading">${escapeHtml(heading)}</h3>
    <ul class="skills-list">
${listItems}
    </ul>
  </div>`;
  }

  let categories = '';
  if (technical.length > 0) {
    categories += renderCategory('Technical Skills', technical) + '\n';
  }
  if (soft.length > 0) {
    categories += renderCategory('Soft Skills', soft) + '\n';
  }

  return `<div class="skills-content">
${categories}</div>`;
}

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

/** Full month names ordered by index (0 = January … 11 = December). */
const EXPERIENCE_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Parses a "Month YYYY" string into a sortable integer (year * 100 + monthIndex).
 * "Present" and any unrecognised strings return 0 so they sort to the bottom.
 *
 * @param {string} dateStr  e.g. "June 2025" or "Present"
 * @returns {number}
 */
function parseStartDate(dateStr) {
  if (typeof dateStr !== 'string') return 0;
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length !== 2) return 0;
  const [monthStr, yearStr] = parts;
  const monthIndex = EXPERIENCE_MONTH_NAMES.findIndex(
    m => m.toLowerCase() === monthStr.toLowerCase()
  );
  const year = parseInt(yearStr, 10);
  if (monthIndex === -1 || isNaN(year)) return 0;
  return year * 100 + monthIndex;
}

/**
 * Renders the Experience section HTML string.
 *
 * Rules:
 * - Entries missing `employer`, `title`, `start`, `end`, or with an empty /
 *   missing `responsibilities` array are silently skipped.
 * - Valid entries are sorted in descending start-date order (most recent first).
 * - If no valid entries remain, a placeholder message is returned.
 * - All string values are escaped with `escapeHtml`.
 *
 * @param {Array<{employer: string, title: string, start: string, end: string, responsibilities: string[]}>} positions
 * @returns {string} HTML string
 */
export function renderExperience(positions) {
  const list = Array.isArray(positions) ? positions : [];

  // 1. Filter to valid entries only
  const valid = list.filter(p =>
    p &&
    typeof p.employer === 'string' && p.employer.trim() !== '' &&
    typeof p.title === 'string' && p.title.trim() !== '' &&
    typeof p.start === 'string' && p.start.trim() !== '' &&
    typeof p.end === 'string' && p.end.trim() !== '' &&
    Array.isArray(p.responsibilities) && p.responsibilities.length > 0
  );

  // 2. Sort descending by start date
  const sorted = valid.slice().sort(
    (a, b) => parseStartDate(b.start) - parseStartDate(a.start)
  );

  // 3. Empty-state
  if (sorted.length === 0) {
    return '<p class="placeholder-message">Professional experience will be added soon.</p>';
  }

  // 4. Render each card
  const cards = sorted.map(p => {
    const responsibilityItems = p.responsibilities
      .map(r => `    <li>${escapeHtml(String(r))}</li>`)
      .join('\n');

    return `<article class="card experience-card">
  <div class="experience-header">
    <h3 class="experience-employer">${escapeHtml(p.employer)}</h3>
    <span class="experience-title">${escapeHtml(p.title)}</span>
    <span class="experience-period">${escapeHtml(p.start)} \u2013 ${escapeHtml(p.end)}</span>
  </div>
  <ul class="responsibilities-list">
${responsibilityItems}
  </ul>
</article>`;
  });

  return `<div class="experience-grid">
${cards.join('\n')}
</div>`;
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

/**
 * Renders the Testimonials section HTML string.
 *
 * Entries where any of `endorserName`, `relationship`, or `text` is missing or
 * empty are silently skipped. If no valid entries remain, a placeholder
 * message is returned. All string values are escaped with `escapeHtml`.
 *
 * @param {Array<{endorserName: string, relationship: string, text: string}>} testimonials
 * @returns {string} HTML string
 */
export function renderTestimonials(testimonials) {
  const list = Array.isArray(testimonials) ? testimonials : [];

  const cards = list
    .filter(t =>
      t &&
      typeof t.endorserName === 'string' && t.endorserName.trim() !== '' &&
      typeof t.relationship === 'string' && t.relationship.trim() !== '' &&
      typeof t.text === 'string' && t.text.trim() !== ''
    )
    .map(t => `<figure class="card testimonial-card">
  <blockquote class="testimonial-text">${escapeHtml(t.text)}</blockquote>
  <figcaption class="testimonial-attribution">
    <strong class="testimonial-name">${escapeHtml(t.endorserName)}</strong>
    <span class="testimonial-relationship">${escapeHtml(t.relationship)}</span>
  </figcaption>
</figure>`);

  if (cards.length === 0) {
    return `<div class="testimonials-empty">
  <p class="placeholder-message">No endorsements are currently available.</p>
</div>`;
  }

  return `<div class="card-grid testimonials-grid">
${cards.join('\n')}
</div>`;
}

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

/**
 * Renders the Blog section HTML string.
 *
 * If `articles` is empty or not an array, a placeholder message is returned.
 * Articles with `broken: true` render the title as a `<span class="link-unavailable">`
 * instead of an anchor. All other articles render with an anchor that opens in
 * a new tab with `rel="noopener noreferrer"`.
 * All string values are escaped with `escapeHtml`.
 *
 * @param {Array<{title: string, publishedMonth: number, publishedYear: number, url: string, broken?: boolean}>} articles
 * @returns {string} HTML string
 */
export function renderBlog(articles) {
  const list = Array.isArray(articles) ? articles : [];

  if (list.length === 0) {
    return '<p class="placeholder-message">New content coming soon.</p>';
  }

  const entries = list.map(article => {
    const title = escapeHtml(String(article.title || ''));
    const paddedMonth = String(article.publishedMonth).padStart(2, '0');
    const monthName = MONTH_NAMES[(article.publishedMonth - 1)] || String(article.publishedMonth);
    const year = escapeHtml(String(article.publishedYear));
    const datetime = `${year}-${paddedMonth}`;

    const linkOrSpan = article.broken
      ? `<span class="link-unavailable" aria-label="Link unavailable">${title}</span>`
      : `<a href="${escapeHtml(String(article.url || ''))}" target="_blank" rel="noopener noreferrer" class="article-link" aria-label="Read article: ${title} (opens in new tab)">${title}</a>`;

    return `<article class="blog-entry">
  <div class="blog-entry-header">
    ${linkOrSpan}
    <time class="article-date" datetime="${datetime}">${escapeHtml(monthName)} ${year}</time>
  </div>
</article>`;
  });

  return `<div class="blog-list">
${entries.join('\n')}
</div>`;
}

// ---------------------------------------------------------------------------
// Achievements
// ---------------------------------------------------------------------------

/**
 * Renders the Achievements section HTML string.
 *
 * Entries are sorted in descending year order (most recent first).
 * If `achievements` is empty or not an array, a placeholder message is returned.
 * All string values are escaped with `escapeHtml`.
 *
 * @param {Array<{title: string, issuingBody: string, year: number}>} achievements
 * @returns {string} HTML string
 */
export function renderAchievements(achievements) {
  const list = Array.isArray(achievements) ? achievements : [];

  if (list.length === 0) {
    return '<p class="placeholder-message">No achievements listed yet.</p>';
  }

  const sorted = list.slice().sort((a, b) => b.year - a.year);

  const achievementItems = sorted.filter(i => i.type !== 'certification');
  const certItems        = sorted.filter(i => i.type === 'certification');

  function renderItem(item, icon) {
    return `<div class="entry achievement-entry">
  <span class="entry-year">${escapeHtml(String(item.year))}</span>
  <div class="entry-details">
    <strong class="achievement-title">${icon} ${escapeHtml(item.title)}</strong>
    <span class="achievement-issuer">${escapeHtml(item.issuingBody)}</span>
  </div>
</div>`;
  }

  let html = '';

  if (achievementItems.length > 0) {
    html += `<p class="ach-subheading">🏆 Achievements</p>
<div class="entry-list achievements-list">
${achievementItems.map(i => renderItem(i, '')).join('\n')}
</div>`;
  }

  if (certItems.length > 0) {
    html += `<p class="ach-subheading">🎓 Certifications</p>
<div class="entry-list achievements-list">
${certItems.map(i => renderItem(i, '')).join('\n')}
</div>`;
  }

  return html;
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

/**
 * Renders the Contact section HTML string.
 *
 * Always renders email as a `mailto:` link and LinkedIn as an external link
 * with `target="_blank" rel="noopener noreferrer"`. When `contact.showForm`
 * is true, a fully accessible contact form is included with label/id pairs,
 * `aria-describedby` error spans, and a `role="status"` confirmation placeholder.
 * All string values are escaped with `escapeHtml`.
 *
 * @param {{ email: string, linkedin: string, showForm: boolean }} contact
 * @returns {string} HTML string
 */
export function renderContact(contact) {
  const email    = escapeHtml(String((contact && contact.email)    || ''));
  const linkedin = escapeHtml(String((contact && contact.linkedin) || ''));
  const phone    = escapeHtml(String((contact && contact.phone)    || ''));
  const location = escapeHtml(String((contact && contact.location) || ''));
  const showForm = contact && contact.showForm === true;

  const formHtml = showForm ? `
  <form id="contact-form" class="contact-form" novalidate>
    <div class="form-group">
      <label for="contact-name">Name</label>
      <input type="text" id="contact-name" name="name" maxlength="100" autocomplete="name" aria-describedby="contact-name-error" required placeholder="Your name">
      <span id="contact-name-error" class="field-error" aria-live="polite"></span>
    </div>
    <div class="form-group">
      <label for="contact-email">Email</label>
      <input type="email" id="contact-email" name="email" maxlength="254" autocomplete="email" aria-describedby="contact-email-error" required placeholder="your@email.com">
      <span id="contact-email-error" class="field-error" aria-live="polite"></span>
    </div>
    <div class="form-group">
      <label for="contact-message">Message</label>
      <textarea id="contact-message" name="message" maxlength="1000" rows="5" aria-describedby="contact-message-error" required placeholder="Tell me about the opportunity..."></textarea>
      <span id="contact-message-error" class="field-error" aria-live="polite"></span>
    </div>
    <button type="submit" class="btn btn-primary">Send Message →</button>
    <div id="contact-confirmation" role="status" class="confirmation-message" hidden></div>
  </form>` : '';

  return `<div class="contact-content">
  <div class="contact-info">
    <p class="contact-info-title">Open to remote job &amp; freelance opportunities.</p>
    ${location ? `<p class="contact-email"><span>📍</span> ${location}</p>` : ''}
    ${phone    ? `<p class="contact-email"><span>📞</span> <a href="tel:${phone}">${phone}</a></p>` : ''}
    ${email    ? `<p class="contact-email"><span>✉️</span> <a href="mailto:${email}">${email}</a></p>` : ''}
    ${linkedin ? `<p class="contact-linkedin"><span>💻</span> <a href="${linkedin}" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile (opens in new tab)">github.com/ImanFatima3715</a></p>` : ''}
  </div>${formHtml}
</div>`;
}
