// Builds the documentation site (ADR 0008): one NG-DOC build per language, assembled into
// dist/docs/site — English at the root, Russian in ru/ — ready for GitHub Pages.
// Usage: node tools/build-docs.mjs [--locale=en|ru]   (both by default)
import { spawnSync } from 'node:child_process';
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const LOCALES = /** @type {const} */ (['en', 'ru']);

const root = fileURLToPath(new URL('../', import.meta.url));

/**
 * The folder of a locale in the assembled site.
 *
 * @param {string} site
 * @param {(typeof LOCALES)[number]} locale
 */
export function localeFolder(site, locale) {
  return locale === 'en' ? site : path.join(site, locale);
}

/** @param {(typeof LOCALES)[number]} locale */
function build(locale) {
  const result = spawnSync(
    process.execPath,
    [
      path.join(root, 'node_modules/@angular/cli/bin/ng.js'),
      'build',
      'docs',
      `--output-path=dist/docs/${locale}`,
    ],
    { cwd: root, stdio: 'inherit', env: { ...process.env, DOCS_LOCALE: locale } },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv.find((arg) => arg.startsWith('--locale='))?.slice('--locale='.length);
  const locales = LOCALES.filter((locale) => !only || locale === only);
  for (const locale of locales) build(locale);

  const site = path.join(root, 'dist/docs/site');
  rmSync(site, { recursive: true, force: true });
  for (const locale of locales) {
    cpSync(path.join(root, `dist/docs/${locale}/browser`), localeFolder(site, locale), {
      recursive: true,
    });
  }
  // GitHub Pages: no Jekyll processing; unknown paths load the app, which shows its not-found page.
  writeFileSync(path.join(site, '.nojekyll'), '');
  cpSync(path.join(localeFolder(site, locales[0]), 'index.csr.html'), path.join(site, '404.html'));
  console.log(`build-docs: ${locales.join(', ')} → ${path.relative(root, site)}`);
}
