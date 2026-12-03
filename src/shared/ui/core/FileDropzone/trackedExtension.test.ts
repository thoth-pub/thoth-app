import { describe, expect, it } from 'vitest';

import { trackedExtension } from './useFileDropzone';

describe('trackedExtension', () => {
  it('reports known extensions in lower case', () => {
    expect(trackedExtension('Books.CSV')).toBe('csv');
    expect(trackedExtension('a.b.xml')).toBe('xml');
  });

  it('never reports a fragment of the file name', () => {
    expect(trackedExtension('jane.smith')).toBe('other');
    expect(trackedExtension('Report.Q3-draft')).toBe('other');
    expect(trackedExtension('.secretname')).toBe('other');
    expect(trackedExtension('README')).toBe('none');
  });
});
