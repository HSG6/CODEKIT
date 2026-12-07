import { describe, expect, it } from 'vitest';
import { categories, toolById, tools } from './tools';

describe('tool catalog', () => {
  it('contains 121 unique, fully described tools', () => {
    expect(tools).toHaveLength(121);
    expect(toolById.size).toBe(tools.length);
    expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length);
    for (const tool of tools) {
      expect(tool.id).toMatch(/^[a-z0-9-]+$/);
      expect(tool.name.trim()).not.toBe('');
      expect(tool.nameAr.trim()).not.toBe('');
      expect(tool.description.trim()).not.toBe('');
      expect(tool.descriptionAr.trim()).not.toBe('');
      expect(tool.route.startsWith('/')).toBe(true);
    }
  });

  it('exposes ten focused workflow categories', () => {
    expect(categories).toHaveLength(10);
    expect(new Set(categories.map((category) => category.id)).size).toBe(10);
  });
});
