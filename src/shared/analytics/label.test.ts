import { describe, expect, it } from 'vitest';

import { sanitizeLabel } from './label';

describe('sanitizeLabel', () => {
  it('keeps constants and replaces ids', () => {
    expect(sanitizeLabel('WORK_SERIES')).toBe('WORK_SERIES');
    expect(sanitizeLabel('/works/3f2504e0-4f89-41d3-9a0c-0305e82c3301#2')).toBe('/works/:id#2');
  });

  it('replaces anything outside the alphabet and cuts the length', () => {
    expect(sanitizeLabel('hello world, <b>')).toBe('hello_world___b_');
    expect(sanitizeLabel('x'.repeat(200))).toHaveLength(60);
    expect(sanitizeLabel(undefined)).toBe('');
  });
});
