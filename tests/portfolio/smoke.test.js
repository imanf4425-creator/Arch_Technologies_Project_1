// Feature: arch-tech-web-dev — Portfolio smoke tests
import { describe, it, expect } from 'vitest';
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
} from '../../Portfolio_Site/js/render.js';

const sampleIntroduction = { name: 'Alex', bio: 'A bio', ambitions: 'To build things' };
const sampleBackground = {
  education: [{ institution: 'Uni', degree: 'BSc CS', year: 2024 }],
  certifications: [{ name: 'AWS', issuer: 'Amazon', month: 3, year: 2024 }],
};
const sampleProjects = [{
  title: 'Project A', description: 'Desc', role: 'Dev',
  technologies: ['JS'], outcome: 'Success', url: 'https://example.com',
}];
const sampleSkills = { technical: ['JavaScript'], soft: ['Communication'] };
const sampleExperience = [{
  employer: 'Acme', title: 'Engineer', start: 'January 2024',
  end: 'Present', responsibilities: ['Built stuff'],
}];
const sampleTestimonials = [{ endorserName: 'Jane', relationship: 'Manager', text: 'Great work.' }];
const sampleBlog = [{ title: 'Post 1', publishedMonth: 4, publishedYear: 2025, url: 'https://blog.example.com' }];
const sampleAchievements = [{ title: 'Award', issuingBody: 'Body', year: 2024 }];
const sampleContact = { email: 'a@b.com', linkedin: 'https://linkedin.com/in/a', showForm: true };

describe('Portfolio render functions', () => {
  it('renderIntroduction — renders name, bio, ambitions', () => {
    const html = renderIntroduction(sampleIntroduction);
    expect(html).toContain('Alex');
    expect(html).toContain('A bio');
    expect(html).not.toContain('under construction');
  });

  it('renderIntroduction — placeholder when field is missing', () => {
    const html = renderIntroduction({ name: '', bio: 'x', ambitions: 'y' });
    expect(html).toContain('under construction');
  });

  it('renderBackground — contains institution and certification names', () => {
    const html = renderBackground(sampleBackground);
    expect(html).toContain('Uni');
    expect(html).toContain('AWS');
  });

  it('renderProjects — renders title and link with security attributes', () => {
    const html = renderProjects(sampleProjects);
    expect(html).toContain('Project A');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('renderProjects — skips incomplete entries', () => {
    const html = renderProjects([{ title: 'Incomplete' }]);
    expect(html).not.toContain('Incomplete');
  });

  it('renderSkills — places skills under correct headings', () => {
    const html = renderSkills(sampleSkills);
    expect(html).toContain('Technical Skills');
    expect(html).toContain('JavaScript');
    expect(html).toContain('Soft Skills');
    expect(html).toContain('Communication');
  });

  it('renderSkills — omits empty category heading', () => {
    const html = renderSkills({ technical: ['JS'], soft: [] });
    expect(html).not.toContain('Soft Skills');
  });

  it('renderExperience — renders employer and responsibilities', () => {
    const html = renderExperience(sampleExperience);
    expect(html).toContain('Acme');
    expect(html).toContain('Built stuff');
  });

  it('renderExperience — placeholder when no valid entries', () => {
    const html = renderExperience([]);
    expect(html).toContain('Professional experience will be added soon');
  });

  it('renderTestimonials — renders endorser name', () => {
    const html = renderTestimonials(sampleTestimonials);
    expect(html).toContain('Jane');
  });

  it('renderBlog — renders title as link with security attributes', () => {
    const html = renderBlog(sampleBlog);
    expect(html).toContain('Post 1');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('renderBlog — broken flag renders link-unavailable span', () => {
    const html = renderBlog([{ title: 'Broken', publishedMonth: 1, publishedYear: 2024, url: 'x', broken: true }]);
    expect(html).toContain('link-unavailable');
    expect(html).not.toContain('target="_blank"');
  });

  it('renderAchievements — renders in descending year order', () => {
    const html = renderAchievements([
      { title: 'Old Award', issuingBody: 'B', year: 2020 },
      { title: 'New Award', issuingBody: 'B', year: 2024 },
    ]);
    expect(html.indexOf('New Award')).toBeLessThan(html.indexOf('Old Award'));
  });

  it('renderContact — renders email and LinkedIn link', () => {
    const html = renderContact(sampleContact);
    expect(html).toContain('mailto:a@b.com');
    expect(html).toContain('linkedin.com');
    expect(html).toContain('target="_blank"');
  });

  it('renderContact — renders form when showForm is true', () => {
    const html = renderContact(sampleContact);
    expect(html).toContain('contact-form');
  });

  it('renderContact — omits form when showForm is false', () => {
    const html = renderContact({ email: 'a@b.com', linkedin: 'https://li.com', showForm: false });
    expect(html).not.toContain('contact-form');
  });
});
