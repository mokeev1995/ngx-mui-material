import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { assertBundle, measureBundle } from './bundle-report.mjs';

let dir;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'bundle-report-'));
  mkdirSync(join(dir, 'chunks'));
  writeFileSync(join(dir, 'main.js'), 'a'.repeat(1000));
  writeFileSync(join(dir, 'chunks/chunk.js'), 'MuiDataGrid'.repeat(10));
  writeFileSync(join(dir, 'styles.css'), 'body{}');
  writeFileSync(join(dir, 'index.html'), '<html></html>');
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe('measureBundle', () => {
  it('sums the JavaScript files of a build, including nested ones, and ignores the rest', () => {
    const report = measureBundle(dir);
    expect(report.files.map((file) => file.name).sort()).toEqual(['chunks/chunk.js', 'main.js']);
    expect(report.bytes).toBe(1110);
    expect(report.gzipBytes).toBeLessThan(report.bytes);
  });

  it('lists the files that contain a forbidden marker', () => {
    expect(measureBundle(dir, { forbidden: ['MuiDataGrid', 'MuiChart'] }).leaks).toEqual([
      { file: 'chunks/chunk.js', marker: 'MuiDataGrid' },
    ]);
  });
});

describe('assertBundle', () => {
  it('passes within the budget and without leaks', () => {
    expect(() => assertBundle(measureBundle(dir), { maxGzipBytes: 10_000 })).not.toThrow();
  });

  it('fails over the budget, naming both numbers', () => {
    expect(() => assertBundle(measureBundle(dir), { maxGzipBytes: 10 })).toThrow(/budget of 10/);
  });

  it('fails on a leak', () => {
    const report = measureBundle(dir, { forbidden: ['MuiDataGrid'] });
    expect(() => assertBundle(report, { maxGzipBytes: 10_000 })).toThrow(/MuiDataGrid/);
  });
});
