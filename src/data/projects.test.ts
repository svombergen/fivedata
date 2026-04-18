import { describe, it, expect } from 'vitest';
import { projects } from './projects';

describe('projects data', () => {
  it('has exactly 3 projects', () => {
    expect(projects).toHaveLength(3);
  });

  it('each project has required fields', () => {
    for (const p of projects) {
      expect(p.id).toBeTruthy();
      expect(p.number).toBeTruthy();
      expect(Array.isArray(p.pipeline)).toBe(true);
      expect(p.pipeline.length).toBeGreaterThan(0);
      expect(Array.isArray(p.techBadges)).toBe(true);
      expect(p.techBadges.length).toBeGreaterThan(0);
    }
  });

  it('project ids are unique', () => {
    const ids = projects.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
