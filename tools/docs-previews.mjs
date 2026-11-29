// Captures the gallery images (PLAN 4.6): every /preview/<id> page of the built site in the light
// and the dark theme, 480×300 at 2× → projects/docs/public/previews/<id>-<theme>.png. Entries
// without a page share the `planned` placeholder.
// Usage: npm run build:docs && npm run docs:previews [-- --id=button]
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { CATALOG, previewOf } from '../projects/docs/src/app/catalog/catalog.ts';
import { BASE, serveDocs } from './docs-serve.mjs';

export const THEMES = /** @type {const} */ (['light', 'dark']);

/**
 * The previews to capture: the placeholder and every entry that has a page.
 *
 * @param {readonly import('../projects/docs/src/app/catalog/catalog.ts').CatalogEntry[]} catalog
 * @param {string} [only]
 * @returns {string[]}
 */
export function previewIds(catalog, only) {
  const ids = [...new Set(catalog.map(previewOf))];
  if (!only) return ids;
  if (!ids.includes(only)) throw new Error(`No preview "${only}": ${ids.join(', ')}`);
  return [only];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const only = process.argv.find((arg) => arg.startsWith('--id='))?.slice('--id='.length);
  const out = path.join(root, 'projects/docs/public/previews');
  mkdirSync(out, { recursive: true });

  const port = 4301;
  const server = await serveDocs({ site: path.join(root, 'dist/docs/site'), port });
  const browser = await chromium.launch();
  try {
    for (const theme of THEMES) {
      const context = await browser.newContext({
        viewport: { width: 480, height: 300 },
        deviceScaleFactor: 2,
        colorScheme: theme,
      });
      // NG-DOC restores the theme from local storage before the app starts ('' is light).
      await context.addInitScript(
        (id) => localStorage.setItem('ng-doc-theme-id', id),
        theme === 'dark' ? 'dark' : '',
      );
      const page = await context.newPage();
      for (const id of previewIds(CATALOG, only)) {
        await page.goto(`http://localhost:${port}${BASE}preview/${id}`, {
          waitUntil: 'networkidle',
        });
        const frame = page.locator(`[data-preview="${id}"]`);
        await frame.waitFor();
        await frame.screenshot({
          path: path.join(out, `${id}-${theme}.png`),
          animations: 'disabled',
        });
        console.log(`docs-previews: ${id}-${theme}.png`);
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}
