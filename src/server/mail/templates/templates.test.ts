import { describe, expect, it } from 'vitest';
import { contactEmail } from './contact-email';

describe('contact email template', () => {
  it('escapes visitor content and includes a text alternative', () => {
    const email = contactEmail({ name: '<Henry>', email: 'visitor@example.com', message: '<script>alert(1)</script>', language: 'fr', submittedAt: '2026-09-25' });
    expect(email.html).toContain('&lt;script&gt;');
    expect(email.html).not.toContain('<script>');
    expect(email.text).toContain('visitor@example.com');
  });
});

import { projectBriefEmail } from './project-brief-email';

describe('project brief email template', () => {
  const brief = {
    name: 'Ana <b>Ruiz</b>', email: 'ana@example.com', phone: '+41 79 000 00 00', company: 'ACME "SA"',
    projectType: 'Application web', projectDescription: 'Line 1\n<img src=x onerror=alert(1)>',
    features: ['CRM', '<script>'], technologies: ['React'], timeline: '1-3 mois', budget: '10k-25k CHF', urgency: 'Normale',
    hasDesign: true, needsHosting: false, needsMaintenance: true, needsTraining: false, additionalInfo: '',
    language: 'es' as const, submittedAt: '2026-12-07T19:24:00.000Z',
  };

  it('escapes every visitor field', () => {
    const { html } = projectBriefEmail(brief);
    expect(html).not.toMatch(/<script>|<img src=x|<b>Ruiz/);
    expect(html).toContain('&lt;img src=x');
    expect(html).toContain('ACME &quot;SA&quot;');
  });

  it('shows key figures, a reply link, the Geneva time and a text version', () => {
    const email = projectBriefEmail(brief);
    expect(email.subject).toBe('Demande de devis · Application web — Ana <b>Ruiz</b>');
    expect(email.html).toContain('10k-25k CHF');
    expect(email.html).toContain('mailto:ana@example.com?subject=');
    expect(email.html).toContain('tel:+41790000000');
    expect(email.html).toContain('20:24');
    expect(email.html).toContain('Espagnol');
    expect(email.text).toContain('Budget : 10k-25k CHF');
  });
});
