// Checks the docs catalog (projects/docs/src/app/catalog/catalog.ts) against the repository
// (PLAN §4 DoD-W, 4.13): every ROADMAP page is in the catalog and agrees on stage, form control and
// status; every documented entry has its page in English and Russian, its previews and its
// exports; every docs page has both languages.
// Usage: node tools/check-catalog.mjs   (exit 1 and the list of problems when something is wrong)
import { existsSync, globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG, routeOf } from '../projects/docs/src/app/catalog/catalog.ts';

/** Stage 24 turns this on: every form control must appear in the Forms page demo. */
export const FORMS_DEMO_CHECK = false;

const PAGES = 'projects/docs/src/app/pages';
const PREVIEWS = 'projects/docs/public/previews';

/**
 * @typedef {import('../projects/docs/src/app/catalog/catalog.ts').CatalogEntry} CatalogEntry
 * @typedef {{ page: string, stage: number, exportName: string, control: boolean, done: boolean }} RoadmapRow
 */

/**
 * Rows of the component tables of docs/ROADMAP.md (`### Этап N …` + a table with the columns
 * "Экспорт", "Страница", "Контрол" and "Статус").
 *
 * @param {string} roadmap
 * @returns {RoadmapRow[]}
 */
export function roadmapRows(roadmap) {
  /** @type {RoadmapRow[]} */
  const rows = [];
  let stage = 0;
  /** @type {string[] | undefined} */
  let header;
  for (const line of roadmap.split('\n')) {
    const heading = /^### Этап (\d+)/.exec(line);
    if (heading) {
      stage = Number(heading[1]);
      header = undefined;
      continue;
    }
    if (!line.startsWith('|')) {
      header = undefined;
      continue;
    }
    const cells = line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells.includes('Страница') && cells.includes('Статус')) {
      header = cells;
      continue;
    }
    if (!header || /^-+$/.test(cells[0] ?? '')) continue;
    const cell = (/** @type {string} */ name) => cells[header?.indexOf(name) ?? -1] ?? '';
    const page = /`([^`]+)`/.exec(cell('Страница'))?.[1];
    if (!page) continue;
    rows.push({
      page,
      stage,
      exportName: cell('Экспорт'),
      control: !cell('Контрол').startsWith('➖'),
      done: cell('Статус').includes('✅'),
    });
  }
  return rows;
}

/**
 * @param {{
 *   catalog: readonly CatalogEntry[],
 *   roadmap: string,
 *   exists: (file: string) => boolean,
 *   publicApi: string,
 *   previewRegistry: string,
 *   pageDirs: readonly string[],
 * }} input
 * @returns {string[]} the problems found
 */
export function checkCatalog({ catalog, roadmap, exists, publicApi, previewRegistry, pageDirs }) {
  const problems = [];
  const rows = roadmapRows(roadmap);
  const ids = new Set(catalog.map((entry) => entry.id));

  for (const page of new Set(rows.map((row) => row.page))) {
    if (!ids.has(page)) problems.push(`ROADMAP page "${page}" is not in the catalog`);
  }

  for (const entry of catalog) {
    const own = rows.filter((row) => row.page === entry.id);
    if (own.length === 0) {
      problems.push(`${entry.id}: not in the ROADMAP component tables`);
      continue;
    }
    if (!own.some((row) => row.stage === entry.stage)) {
      problems.push(
        `${entry.id}: stage ${entry.stage} differs from ROADMAP (${own.map((r) => r.stage).join(', ')})`,
      );
    }
    if (!!entry.formControl !== own.some((row) => row.control)) {
      problems.push(`${entry.id}: formControl differs from the ROADMAP "Контрол" column`);
    }
    const dir = `${PAGES}/${routeOf(entry)}`;
    if (entry.status === 'planned') {
      if (exists(`${dir}/ng-doc.page.ts`)) {
        problems.push(`${entry.id}: has a page but is "planned" in the catalog`);
      }
      continue;
    }
    if (entry.status === 'stable' && !own.every((row) => row.done)) {
      problems.push(`${entry.id}: "stable" in the catalog but not done in ROADMAP`);
    }
    for (const file of ['ng-doc.page.ts', 'index.md', 'index.ru.md']) {
      if (!exists(`${dir}/${file}`)) problems.push(`${entry.id}: missing ${dir}/${file}`);
    }
    for (const theme of ['light', 'dark']) {
      const preview = `${PREVIEWS}/${entry.id}-${theme}.png`;
      if (!exists(preview))
        problems.push(`${entry.id}: missing ${preview} (npm run docs:previews)`);
    }
    if (!new RegExp(`(?:^|[\\s{,])['"]?${entry.id}['"]?\\s*:`).test(previewRegistry)) {
      problems.push(`${entry.id}: no hero demo in preview-registry.ts`);
    }
    for (const name of entry.exports) {
      if (!new RegExp(`\\b${name}\\b`).test(publicApi)) {
        problems.push(`${entry.id}: ${name} is not exported by the library`);
      }
    }
  }

  for (const dir of pageDirs) {
    for (const file of ['index.md', 'index.ru.md']) {
      if (!exists(`${dir}/${file}`)) problems.push(`${dir}: missing ${file}`);
    }
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const read = (/** @type {string} */ file) => readFileSync(path.join(root, file), 'utf8');
  const problems = checkCatalog({
    catalog: CATALOG,
    roadmap: read('docs/ROADMAP.md'),
    exists: (file) => existsSync(path.join(root, file)),
    publicApi: globSync('projects/ngx-mui-material/**/src/public-api.ts', { cwd: root })
      .map(read)
      .join('\n'),
    previewRegistry: read('projects/docs/src/app/preview/preview-registry.ts'),
    pageDirs: globSync(`${PAGES}/**/ng-doc.page.ts`, { cwd: root }).map((file) =>
      path.dirname(file),
    ),
  });
  console.log(
    `check:catalog: ${CATALOG.length} entries, ${problems.length} problem(s).` +
      (FORMS_DEMO_CHECK ? '' : ' (Forms demo check: off until stage 24)'),
  );
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(problems.length > 0 ? 1 : 0);
}
