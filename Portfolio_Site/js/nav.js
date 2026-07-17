/**
 * nav.js — Navigation: smooth scroll + active link tracking
 */

export function smoothScrollTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function updateActiveLink(sectionId) {
  document.querySelectorAll('#nav-links a').forEach(link => {
    const isActive = link.getAttribute('href') === '#' + sectionId;
    link.classList.toggle('active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

export function initNav() {
  const navList   = document.getElementById('nav-links');
  const navEl     = navList && navList.closest('nav');
  const toggleBtn = document.querySelector('.nav-toggle');

  if (!navList) return;

  const sections = Array.from(
    document.querySelectorAll('main section[id][data-nav-label]')
  );

  // Build nav links
  sections.forEach(section => {
    const id    = section.id;
    const label = section.dataset.navLabel || id;
    const li    = document.createElement('li');
    const a     = document.createElement('a');
    a.href        = '#' + id;
    a.textContent = label;
    a.setAttribute('aria-current', 'false');
    a.addEventListener('click', e => {
      e.preventDefault();
      smoothScrollTo(id);
      if (navEl && toggleBtn) {
        navEl.classList.remove('nav-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Open navigation menu');
      }
    });
    li.appendChild(a);
    navList.appendChild(li);
  });

  // Active link via IntersectionObserver
  if (sections.length > 0) {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) updateActiveLink(entry.target.id);
      }),
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(s => observer.observe(s));
  }

  // Hamburger
  if (toggleBtn && navEl) {
    toggleBtn.addEventListener('click', () => {
      const open = navEl.classList.toggle('nav-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (open) { const f = navList.querySelector('a'); if (f) f.focus(); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navEl.classList.contains('nav-open')) {
        navEl.classList.remove('nav-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Open navigation menu');
        toggleBtn.focus();
      }
    });
  }
}
