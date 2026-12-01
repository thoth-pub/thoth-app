import { describe, expect, it } from 'vitest';

import { normalizePath } from './normalizePath';

describe('normalizePath', () => {
  it('replaces uuids and numeric ids with :id', () => {
    expect(normalizePath('/works/3f2504e0-4f89-41d3-9a0c-0305e82c3301')).toBe('/works/:id');
    expect(normalizePath('/works/3f2504e0-4f89-41d3-9a0c-0305e82c3301/chapters/12')).toBe('/works/:id/chapters/:id');
  });

  it('keeps ordinary segments and the root', () => {
    expect(normalizePath('/dashboard')).toBe('/dashboard');
    expect(normalizePath('/')).toBe('/');
    expect(normalizePath('/admin/publishers')).toBe('/admin/publishers');
  });

  it('drops the query string and the hash', () => {
    expect(normalizePath('/works?search=secret&page=2')).toBe('/works');
    expect(normalizePath('/works#top')).toBe('/works');
  });
});
