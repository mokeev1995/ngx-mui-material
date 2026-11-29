// @ts-check
'use strict';
const { externalSchematic, chain, noop } = require('@angular-devkit/schematics');
const {
  CATALOG,
  PRODUCTS,
  SECTIONS,
  routeOf,
} = require('../../../projects/docs/src/app/catalog/catalog.ts');

/**
 * @typedef {import('@angular-devkit/schematics').Tree} Tree
 * @typedef {import('@angular-devkit/schematics').Rule} Rule
 * @typedef {{ name: string, category?: string, title?: string, titleRu?: string, order?: number, demo?: boolean }} DocsPageOptions
 * @typedef {{ title: { en: string, ru: string }, order: number }} CategoryInfo
 */

const PAGES = 'projects/docs/src/app/pages';

/**
 * Every navigation category of the site, by path (PLAN 4.8): the guides, then the products and
 * their sections from the catalog.
 *
 * @type {Record<string, CategoryInfo>}
 */
const CATEGORIES = {
  'getting-started': { title: { en: 'Getting started', ru: 'Начало работы' }, order: 1 },
  customization: { title: { en: 'Customization', ru: 'Настройка' }, order: 2 },
  integration: { title: { en: 'Integration', ru: 'Интеграция' }, order: 3 },
  material: { title: PRODUCTS.material, order: 4 },
  x: { title: PRODUCTS.x, order: 5 },
  about: { title: { en: 'About', ru: 'О проекте' }, order: 6 },
  ...Object.fromEntries(
    SECTIONS.map((/** @type {any} */ section, /** @type {number} */ index) => [
      section.route,
      { title: section.title, order: index + 1 },
    ]),
  ),
};

/** @param {string} name */
const pascal = (name) => name.replace(/(^|[-/])([a-z0-9])/g, (_m, _d, c) => c.toUpperCase());
/** @param {string} text */
const quote = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/**
 * `ng-doc.category.ts` of a category, nested in its parent category.
 *
 * @param {string} path
 */
function categoryFile(path) {
  const info = CATEGORIES[path];
  if (!info)
    throw new Error(`Unknown docs category "${path}": ${Object.keys(CATEGORIES).join(', ')}`);
  const nested = path.includes('/');
  return [
    "import type { NgDocCategory } from '@ng-doc/core';",
    ...(nested ? ["import ParentCategory from '../ng-doc.category';"] : []),
    '',
    "const ru = process.env['DOCS_LOCALE'] === 'ru';",
    '',
    'const category: NgDocCategory = {',
    `  title: ru ? ${quote(info.title.ru)} : ${quote(info.title.en)},`,
    `  order: ${info.order},`,
    ...(nested ? ['  category: ParentCategory,'] : []),
    '};',
    '',
    'export default category;',
    '',
  ].join('\n');
}

/**
 * @param {DocsPageOptions} options
 */
function resolve(options) {
  const entry = CATALOG.find((/** @type {any} */ e) => e.id === options.name);
  if (entry) {
    const route = routeOf(entry);
    return {
      id: options.name,
      category: route.slice(0, route.lastIndexOf('/')),
      title: options.title ?? entry.title,
      titleRu: options.titleRu ?? options.title ?? entry.title,
      order: options.order,
      demo: options.demo ?? true,
      /** @type {string | undefined} */
      mui: entry.mui,
    };
  }
  if (!options.category || !options.title) {
    throw new Error(
      `"${options.name}" is not in the catalog: a guide page needs --category and --title`,
    );
  }
  return {
    id: options.name,
    category: options.category,
    title: options.title,
    titleRu: options.titleRu ?? options.title,
    order: options.order,
    demo: options.demo ?? false,
    mui: undefined,
  };
}

/**
 * @param {ReturnType<typeof resolve>} page
 * @param {'en' | 'ru'} locale
 */
function markdown(page, locale) {
  const ru = locale === 'ru';
  // NG-DOC shows the page title itself: the Markdown starts with the text.
  const lines = [];
  lines.push(
    ru
      ? 'TODO: краткое описание страницы своими словами.'
      : 'TODO: a short description in your own words.',
  );
  if (page.mui) {
    lines.push('', ru ? `Документация MUI: <${page.mui}>.` : `MUI documentation: <${page.mui}>.`);
  }
  if (page.demo) {
    lines.push(
      '',
      ru ? '## Базовый пример' : '## Basic',
      '',
      `{{ NgDocActions.demo('${pascal(page.id)}BasicDemo') }}`,
    );
  }
  return `${lines.join('\n')}\n`;
}

/** @param {ReturnType<typeof resolve>} page */
function pageFile(page) {
  const demoClass = `${pascal(page.id)}BasicDemo`;
  return [
    "import type { NgDocPage } from '@ng-doc/core';",
    "import Category from '../ng-doc.category';",
    ...(page.demo ? [`import { ${demoClass} } from './demos/${page.id}-basic-demo';`] : []),
    '',
    "const ru = process.env['DOCS_LOCALE'] === 'ru';",
    '',
    'const page: NgDocPage = {',
    `  title: ru ? ${quote(page.titleRu)} : ${quote(page.title)},`,
    "  mdFile: ru ? './index.ru.md' : './index.md',",
    '  category: Category,',
    ...(page.order === undefined ? [] : [`  order: ${page.order},`]),
    ...(page.demo ? [`  demos: { ${demoClass} },`] : []),
    '};',
    '',
    'export default page;',
    '',
  ].join('\n');
}

/**
 * Creates a documentation page (PLAN 4.12): `ng-doc.page.ts` with the title and Markdown file of
 * the build's language (ADR 0008), `index.md` + `index.ru.md`, the categories it needs, and for
 * component pages the first demo, generated by `@schematics/angular:component`.
 *
 * @param {DocsPageOptions} options
 * @returns {Rule}
 */
function docsPage(options) {
  const page = resolve(options);
  const dir = `${PAGES}/${page.category}/${page.id}`;
  return chain([
    (tree) => {
      if (tree.exists(`${dir}/ng-doc.page.ts`)) throw new Error(`${dir} already exists`);
      const parts = page.category.split('/');
      parts.forEach((_part, index) => {
        const path = parts.slice(0, index + 1).join('/');
        const file = `${PAGES}/${path}/ng-doc.category.ts`;
        if (!tree.exists(file)) tree.create(file, categoryFile(path));
      });
      tree.create(`${dir}/ng-doc.page.ts`, pageFile(page));
      tree.create(`${dir}/index.md`, markdown(page, 'en'));
      tree.create(`${dir}/index.ru.md`, markdown(page, 'ru'));
      return tree;
    },
    page.demo
      ? externalSchematic('@schematics/angular', 'component', {
          project: 'docs',
          path: `${dir}/demos`,
          name: `${page.id}-basic-demo`,
          flat: true,
          skipTests: true,
          inlineStyle: true,
          inlineTemplate: true,
          changeDetection: 'OnPush',
        })
      : noop(),
  ]);
}

module.exports = { docsPage, CATEGORIES };
