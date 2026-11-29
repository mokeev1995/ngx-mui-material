import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { localeFolder } from './build-docs.mjs';
import { resolveRequest } from './docs-serve.mjs';

const site = fileURLToPath(new URL('../.tmp/docs-serve/', import.meta.url));

describe('docs-serve', () => {
  beforeAll(() => {
    mkdirSync(path.join(site, 'components'), { recursive: true });
    writeFileSync(path.join(site, 'index.html'), 'home');
    writeFileSync(path.join(site, 'components/index.html'), 'gallery');
    writeFileSync(path.join(site, 'main.js'), '');
    writeFileSync(path.join(site, '404.html'), 'missing');
  });
  afterAll(() => rmSync(site, { recursive: true, force: true }));

  it('serves files and prerendered routes under the site base', () => {
    expect(resolveRequest(site, '/ngx-mui-material/')).toEqual({
      file: path.join(site, 'index.html'),
      status: 200,
    });
    expect(resolveRequest(site, '/ngx-mui-material/components?q=1')).toEqual({
      file: path.join(site, 'components/index.html'),
      status: 200,
    });
    expect(resolveRequest(site, '/ngx-mui-material/main.js')?.status).toBe(200);
  });

  it('answers unknown paths with 404.html and ignores paths outside the base', () => {
    expect(resolveRequest(site, '/ngx-mui-material/nope')).toEqual({
      file: path.join(site, '404.html'),
      status: 404,
    });
    expect(resolveRequest(site, '/other/')).toBeUndefined();
    expect(resolveRequest(site, '/ngx-mui-material/%2e%2e/secret')).toBeUndefined();
  });
});

describe('build-docs', () => {
  it('puts English at the site root and other languages in their folder', () => {
    expect(localeFolder('/site', 'en')).toBe('/site');
    expect(localeFolder('/site', 'ru')).toBe(path.join('/site', 'ru'));
  });
});

describe('docs-previews', async () => {
  const { previewIds } = await import('./docs-previews.mjs');
  const entry = (id, status) => ({ id, status });

  it('captures the placeholder once and every entry that has a page', () => {
    const catalog = [entry('a', 'planned'), entry('b', 'stable'), entry('c', 'planned')];
    expect(previewIds(catalog)).toEqual(['planned', 'b']);
    expect(previewIds(catalog, 'b')).toEqual(['b']);
    expect(() => previewIds(catalog, 'c')).toThrow(/No preview "c"/);
  });
});
