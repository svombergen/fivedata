import { describe, it, expect } from 'vitest';
import { t } from './utils';

describe('t()', () => {
  const en = { 'nav.projects': 'Projects', 'hero.tagline': 'Data decisions.' };
  const nl = { 'nav.projects': 'Projecten', 'hero.tagline': 'Data beslissingen.' };

  it('returns the translation for the given language', () => {
    expect(t('nav.projects', en)).toBe('Projects');
    expect(t('nav.projects', nl)).toBe('Projecten');
  });

  it('returns the key when translation is missing', () => {
    expect(t('missing.key', en)).toBe('missing.key');
  });

  it('handles empty translations object', () => {
    expect(t('any.key', {})).toBe('any.key');
  });
});
