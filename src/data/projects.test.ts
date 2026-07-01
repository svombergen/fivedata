import { describe, it, expect } from 'vitest';
import { projects } from './projects';

describe('projects data', () => {
  it('has exactly 5 projects', () => {
    expect(projects).toHaveLength(5);
  });

  it('each project has required fields', () => {
    for (const p of projects) {
      expect(p.id).toBeTruthy();
      expect(p.number).toBeTruthy();
      expect(Array.isArray(p.techBadges)).toBe(true);
      expect(p.techBadges.length).toBeGreaterThan(0);
      if (p.type !== 'role') {
        expect(Array.isArray(p.pipeline)).toBe(true);
        expect(p.pipeline!.length).toBeGreaterThan(0);
      }
    }
  });

  it('project ids are unique', () => {
    const ids = projects.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('bellen is first with role type', () => {
    expect(projects[0].id).toBe('bellen');
    expect(projects[0].type).toBe('role');
    expect(projects[0].number).toBe('01');
  });
});
