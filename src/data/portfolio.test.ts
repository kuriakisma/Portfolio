import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { design } from '../config/design';
import { buildPersonJsonLd, portfolio } from './portfolio';

describe('portfolio data', () => {
  it('contains all required ATS sections with non-empty values', () => {
    expect(portfolio.name.trim().length).toBeGreaterThan(0);
    expect(portfolio.role.trim().length).toBeGreaterThan(0);
    expect(portfolio.aboutParagraphs.length).toBeGreaterThan(0);
    expect(portfolio.aboutMoreLabel.trim().length).toBeGreaterThan(0);
    expect(portfolio.aboutInterests).toHaveLength(4);
    for (const interest of portfolio.aboutInterests) {
      expect(interest.title.trim().length).toBeGreaterThan(0);
      expect(interest.description.trim().length).toBeGreaterThan(0);
    }
    expect(portfolio.skills.length).toBe(3);
    expect(portfolio.experience.length).toBeGreaterThan(0);
    expect(portfolio.projects.length).toBeGreaterThan(0);
    expect(portfolio.education.length).toBeGreaterThan(0);
    expect(portfolio.email).toContain('@');
  });

  it('generates valid schema.org Person JSON-LD including atomic skills and context', () => {
    const jsonLd = buildPersonJsonLd(portfolio, 'https://kuriakisma.github.io/Portfolio/');
    const totalSkills = portfolio.skills.reduce((sum, group) => sum + group.items.length, 0);

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@type']).toBe('Person');
    expect(jsonLd.name).toBe(portfolio.name);
    expect(jsonLd.url).toBe('https://kuriakisma.github.io/Portfolio/');
    expect(jsonLd.email).toBe(`mailto:${portfolio.email}`);
    expect(jsonLd.address['@type']).toBe('PostalAddress');
    expect(jsonLd.address.name).toBe(portfolio.location);
    expect(jsonLd.alumniOf.length).toBe(portfolio.education.length);
    expect(jsonLd.worksFor?.name).toBe(portfolio.experience[0].company);
    expect(jsonLd.knowsAbout).toHaveLength(totalSkills);
    expect(jsonLd.knowsAbout.every((skill) => !skill.includes(' / '))).toBe(true);
    expect(jsonLd.knowsAbout).toContain('TypeScript');
    expect(jsonLd.knowsAbout).toContain('HTML5');
    expect(jsonLd.knowsAbout).toContain('CSS3');
    expect(jsonLd.knowsAbout).toContain('Vitest');
    expect(jsonLd.knowsAbout).toContain('Playwright');
    expect(jsonLd.knowsAbout).toContain('Git');
    expect(jsonLd.knowsAbout).toContain('GitHub');
  });

  it('keeps core colors and fonts synchronized between design.ts and globals.css', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/styles/globals.css'), 'utf8');

    expect(css).toContain(`--color-background: ${design.colors.background};`);
    expect(css).toContain(`--color-text-primary: ${design.colors.textPrimary};`);
    expect(css).toContain(`--color-text-secondary: ${design.colors.textSecondary};`);
    expect(css).toContain(`--color-text-muted: ${design.colors.textMuted};`);
    expect(css).toContain(`--color-accent: ${design.colors.accent};`);
    expect(css).toContain(`--color-accent-hover: ${design.colors.accentHover};`);
    expect(css).toContain(`--color-footer-bg: ${design.colors.footerBg};`);
    expect(css).toContain(`--color-footer-text: ${design.colors.footerText};`);
    expect(css).toContain(`--color-footer-text-muted: ${design.colors.footerTextMuted};`);
    expect(css).toContain(`--font-body: ${design.fonts.body};`);
  });
});
