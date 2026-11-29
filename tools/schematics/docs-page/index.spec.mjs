import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const runner = new SchematicTestRunner(
  'ngx-mui-material-tools',
  path.join(root, 'tools/schematics/collection.json'),
);
const PAGES = 'projects/docs/src/app/pages';

/** A workspace with the docs application, as @schematics/angular:component needs it. */
function workspace() {
  const tree = new HostTree();
  tree.create(
    'angular.json',
    JSON.stringify({
      version: 1,
      projects: {
        docs: {
          projectType: 'application',
          root: 'projects/docs',
          sourceRoot: 'projects/docs/src',
          prefix: 'docs',
          architect: {},
        },
      },
    }),
  );
  return tree;
}

const generate = (options, tree = workspace()) => runner.runSchematic('docs-page', options, tree);

describe('docs-page schematic', () => {
  it('creates a guide page with English and Russian Markdown and its category', async () => {
    const tree = await generate({
      name: 'installation',
      category: 'getting-started',
      title: 'Installation',
      titleRu: 'Установка',
      order: 1,
    });
    const page = tree.readText(`${PAGES}/getting-started/installation/ng-doc.page.ts`);
    expect(page).toContain("const ru = process.env['DOCS_LOCALE'] === 'ru';");
    expect(page).toContain("title: ru ? 'Установка' : 'Installation',");
    expect(page).toContain("mdFile: ru ? './index.ru.md' : './index.md',");
    expect(page).toContain('order: 1,');
    expect(page).not.toContain('demos');
    expect(tree.readText(`${PAGES}/getting-started/installation/index.md`)).toMatch(/^TODO: /);
    expect(tree.exists(`${PAGES}/getting-started/installation/index.ru.md`)).toBe(true);
    const category = tree.readText(`${PAGES}/getting-started/ng-doc.category.ts`);
    expect(category).toContain("title: ru ? 'Начало работы' : 'Getting started',");
    expect(category).not.toContain('ParentCategory');
  });

  it('creates a component page from the catalog, nested categories and the first demo', async () => {
    const tree = await generate({ name: 'button' });
    const dir = `${PAGES}/material/inputs/button`;
    const page = tree.readText(`${dir}/ng-doc.page.ts`);
    expect(page).toContain("title: ru ? 'Button' : 'Button',");
    expect(page).toContain("import { ButtonBasicDemo } from './demos/button-basic-demo';");
    expect(page).toContain('demos: { ButtonBasicDemo },');
    expect(tree.readText(`${dir}/index.md`)).toContain('https://mui.com/material-ui/react-button/');
    expect(tree.readText(`${dir}/index.md`)).toContain(
      "{{ NgDocActions.demo('ButtonBasicDemo') }}",
    );
    expect(tree.readText(`${dir}/demos/button-basic-demo.ts`)).toContain(
      'export class ButtonBasicDemo',
    );
    expect(tree.readText(`${PAGES}/material/ng-doc.category.ts`)).toContain("'Material UI'");
    const section = tree.readText(`${PAGES}/material/inputs/ng-doc.category.ts`);
    expect(section).toContain("title: ru ? 'Ввод' : 'Inputs',");
    expect(section).toContain("import ParentCategory from '../ng-doc.category';");
  });

  it('keeps existing categories and refuses to overwrite a page', async () => {
    let tree = workspace();
    tree.create(`${PAGES}/getting-started/ng-doc.category.ts`, '// edited\n');
    const guide = { name: 'usage', category: 'getting-started', title: 'Usage' };
    tree = await generate(guide, tree);
    expect(tree.readText(`${PAGES}/getting-started/ng-doc.category.ts`)).toBe('// edited\n');
    await expect(generate(guide, tree)).rejects.toThrow(/already exists/);
  });

  it('asks for a category and a title for pages outside the catalog', async () => {
    await expect(generate({ name: 'faq' })).rejects.toThrow(/needs --category and --title/);
    await expect(generate({ name: 'faq', category: 'nope', title: 'FAQ' })).rejects.toThrow(
      /Unknown docs category "nope"/,
    );
  });
});
