import type { Tree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it } from 'vitest';
import { buildSchematics } from '../../../../tools/build-schematics.mjs';
import { PEER_VERSIONS } from './versions';

// The schematic engine loads plain JavaScript: compile the schematics once for the whole file.
const out = fileURLToPath(new URL('../../../../.tmp/ng-add-test/schematics', import.meta.url));
buildSchematics(out);
const runner = new SchematicTestRunner('ngx-mui-material', join(out, 'collection.json'));
const external = {
  runSchematic: (name: string, options: object, tree?: Tree) =>
    runner.runExternalSchematic('@schematics/angular', name, options, tree),
};

async function app(tree?: Tree, name = 'demo'): Promise<Tree> {
  tree ??= await external.runSchematic('workspace', {
    name: 'ws',
    version: '22.3.0',
    newProjectRoot: 'projects',
  });
  return external.runSchematic(
    'application',
    { name, standalone: true, routing: false, style: 'css', skipTests: true },
    tree,
  );
}

const read = (tree: Tree, path: string) => tree.readText(path);
const pkg = (tree: Tree) => JSON.parse(read(tree, '/package.json'));

describe('ng-add', () => {
  let base: Tree;
  beforeEach(async () => {
    base = await app();
  });

  it('fails on a project that is not an application', async () => {
    const lib = await external.runSchematic(
      'library',
      { name: 'lib', projectRoot: 'projects/lib' },
      base,
    );
    await expect(runner.runSchematic('ng-add', { project: 'lib' }, lib)).rejects.toThrow(
      /application/,
    );
  });

  it('fails on a module-based application', async () => {
    base.overwrite('/projects/demo/src/main.ts', 'platformBrowser().bootstrapModule(AppModule);\n');
    await expect(runner.runSchematic('ng-add', {}, base)).rejects.toThrow(/standalone/);
  });

  it('fails on Angular older than 22', async () => {
    const json = pkg(base);
    json.dependencies['@angular/core'] = '^21.2.0';
    base.overwrite('/package.json', JSON.stringify(json));
    await expect(runner.runSchematic('ng-add', {}, base)).rejects.toThrow(/Angular 22/);
  });

  it('fails when the project does not exist', async () => {
    await expect(runner.runSchematic('ng-add', { project: 'nope' }, base)).rejects.toThrow(/nope/);
  });

  it('uses the only application by default and an explicit project when given', async () => {
    const two = await app(base, 'second');
    const tree = await runner.runSchematic('ng-add', { project: 'second' }, two);
    expect(read(tree, '/projects/second/src/app/app.config.ts')).toContain('provideMui(');
    expect(read(tree, '/projects/demo/src/app/app.config.ts')).not.toContain('provideMui(');
    expect(tree.exists('/projects/second/src/app/mui-theme.ts')).toBe(true);
  });

  it('adds dependencies with the peer ranges and the type packages', async () => {
    const tree = await runner.runSchematic('ng-add', {}, base);
    const { dependencies, devDependencies } = pkg(tree);
    for (const name of [
      'react',
      'react-dom',
      'ngx-react-interop',
      '@mui/material',
      '@emotion/react',
      '@emotion/styled',
      '@emotion/cache',
    ]) {
      expect(dependencies[name]).toBe(PEER_VERSIONS[name]);
    }
    expect(dependencies['@fontsource/roboto']).toBeDefined();
    expect(devDependencies['@types/react']).toBeDefined();
    expect(devDependencies['@types/react-dom']).toBeDefined();
    expect(dependencies['@mui/icons-material']).toBeUndefined();
  });

  it('schedules the package install', async () => {
    await runner.runSchematic('ng-add', {}, base);
    expect(runner.tasks.map((t) => t.name)).toContain('node-package');
  });

  it('adds provideMui with the theme, CSS baseline and form errors', async () => {
    const tree = await runner.runSchematic('ng-add', {}, base);
    const config = read(tree, '/projects/demo/src/app/app.config.ts');
    expect(config).toMatch(/provideMui\(\s*withMuiTheme\(muiTheme\)/);
    expect(config).toContain('withCssBaseline()');
    expect(config).toContain('withMuiFormErrors()');
    expect(config).toMatch(/import \{[^}]*provideMui[^}]*\} from 'ngx-mui-material'/);
    expect(config).toContain("from './mui-theme'");
  });

  it('omits baseline and form errors when switched off', async () => {
    const tree = await runner.runSchematic(
      'ng-add',
      { cssBaseline: false, formErrors: false },
      base,
    );
    const config = read(tree, '/projects/demo/src/app/app.config.ts');
    expect(config).not.toContain('withCssBaseline');
    expect(config).not.toContain('withMuiFormErrors');
  });

  it('enables strict mode of the React tree', async () => {
    const tree = await runner.runSchematic('ng-add', { strictMode: true }, base);
    const config = read(tree, '/projects/demo/src/app/app.config.ts');
    expect(config).toContain('withStrictMode()');
    expect(config).toContain("from 'ngx-react-interop'");
    const off = await runner.runSchematic('ng-add', {}, await app());
    expect(read(off, '/projects/demo/src/app/app.config.ts')).not.toContain('withStrictMode');
  });

  describe('theme', () => {
    it.each([
      ['light', /createTheme\(\{\}\)/],
      ['dark', /mode: 'dark'/],
      ['system', /colorSchemes: \{ light: true, dark: true \}/],
    ])('generates mui-theme.ts for %s', async (theme, pattern) => {
      const tree = await runner.runSchematic('ng-add', { theme }, base);
      const file = read(tree, '/projects/demo/src/app/mui-theme.ts');
      expect(file).toContain("from '@mui/material/styles'");
      expect(file).toContain('export const muiTheme');
      expect(file).toMatch(pattern);
    });

    it('keeps an existing mui-theme.ts', async () => {
      base.create('/projects/demo/src/app/mui-theme.ts', '// mine\n');
      const tree = await runner.runSchematic('ng-add', {}, base);
      expect(read(tree, '/projects/demo/src/app/mui-theme.ts')).toBe('// mine\n');
    });
  });

  describe('font', () => {
    const styles = (tree: Tree) => {
      const ws = JSON.parse(read(tree, '/angular.json'));
      return ws.projects['demo'].architect.build.options.styles as string[];
    };

    it('fontsource: installs @fontsource/roboto and adds its styles', async () => {
      const tree = await runner.runSchematic('ng-add', { font: 'fontsource' }, base);
      expect(pkg(tree).dependencies['@fontsource/roboto']).toBeDefined();
      expect(styles(tree)).toEqual(
        expect.arrayContaining([
          '@fontsource/roboto/300.css',
          '@fontsource/roboto/400.css',
          '@fontsource/roboto/500.css',
          '@fontsource/roboto/700.css',
        ]),
      );
    });

    it('google-fonts: adds link tags to index.html', async () => {
      const tree = await runner.runSchematic('ng-add', { font: 'google-fonts' }, base);
      expect(read(tree, '/projects/demo/src/index.html')).toContain(
        'fonts.googleapis.com/css2?family=Roboto',
      );
      expect(pkg(tree).dependencies['@fontsource/roboto']).toBeUndefined();
      expect(styles(tree).join()).not.toContain('fontsource');
    });

    it('none: touches neither', async () => {
      const tree = await runner.runSchematic('ng-add', { font: 'none' }, base);
      expect(pkg(tree).dependencies['@fontsource/roboto']).toBeUndefined();
      expect(read(tree, '/projects/demo/src/index.html')).not.toContain('googleapis');
      expect(styles(tree).join()).not.toContain('fontsource');
    });
  });

  it('installs the icons package on request', async () => {
    const tree = await runner.runSchematic('ng-add', { icons: true }, base);
    expect(pkg(tree).dependencies['@mui/icons-material']).toBe(PEER_VERSIONS['@mui/material']);
  });

  it('installs the MUI X packages, and rejects an unknown one', async () => {
    const tree = await runner.runSchematic(
      'ng-add',
      { packages: ['x-data-grid', 'x-charts', 'x-tree-view', 'x-scheduler', 'x-chat'] },
      base,
    );
    expect(pkg(tree).dependencies['@mui/x-data-grid']).toBe(PEER_VERSIONS['@mui/x-data-grid']);
    expect(pkg(tree).dependencies['@mui/x-charts']).toBe(PEER_VERSIONS['@mui/x-charts']);
    expect(pkg(tree).dependencies['@mui/x-tree-view']).toBe(PEER_VERSIONS['@mui/x-tree-view']);
    expect(pkg(tree).dependencies['@mui/x-scheduler']).toBe(PEER_VERSIONS['@mui/x-scheduler']);
    expect(pkg(tree).dependencies['@mui/x-chat']).toBe(PEER_VERSIONS['@mui/x-chat']);
    await expect(
      runner.runSchematic('ng-add', { packages: ['x-premium'] }, base),
    ).rejects.toThrow();
    const plain = await runner.runSchematic('ng-add', { packages: [] }, await app());
    expect(pkg(plain).dependencies['@mui/x-data-grid']).toBeUndefined();
  });

  describe('x-date-pickers', () => {
    it('installs the package and the chosen date library, and adds withDatePickers', async () => {
      const tree = await runner.runSchematic(
        'ng-add',
        { packages: ['x-date-pickers'], dateAdapter: 'date-fns' },
        await app(),
      );
      expect(pkg(tree).dependencies['@mui/x-date-pickers']).toBe(
        PEER_VERSIONS['@mui/x-date-pickers'],
      );
      expect(pkg(tree).dependencies['date-fns']).toBeDefined();
      expect(pkg(tree).dependencies['dayjs']).toBeUndefined();
      const config = read(tree, '/projects/demo/src/app/app.config.ts');
      expect(config).toContain('withDatePickers({ dateAdapter: AdapterDateFns })');
      expect(config).toContain("from 'ngx-mui-material/x-date-pickers'");
      expect(config).toContain("from '@mui/x-date-pickers/AdapterDateFns'");
    });

    it('uses dayjs by default and installs luxon types for luxon', async () => {
      const dayjs = await runner.runSchematic(
        'ng-add',
        { packages: ['x-date-pickers'] },
        await app(),
      );
      expect(pkg(dayjs).dependencies['dayjs']).toBeDefined();
      expect(read(dayjs, '/projects/demo/src/app/app.config.ts')).toContain(
        'withDatePickers({ dateAdapter: AdapterDayjs })',
      );
      const luxon = await runner.runSchematic(
        'ng-add',
        { packages: ['x-date-pickers'], dateAdapter: 'luxon' },
        await app(),
      );
      expect(pkg(luxon).dependencies['luxon']).toBeDefined();
      expect(pkg(luxon).devDependencies['@types/luxon']).toBeDefined();
    });

    it('adds nothing without the package', async () => {
      const tree = await runner.runSchematic('ng-add', { dateAdapter: 'luxon' }, await app());
      expect(pkg(tree).dependencies['luxon']).toBeUndefined();
      expect(read(tree, '/projects/demo/src/app/app.config.ts')).not.toContain('withDatePickers');
    });
  });

  it('is idempotent', async () => {
    const first = await runner.runSchematic('ng-add', { font: 'google-fonts' }, await app());
    const config = read(first, '/projects/demo/src/app/app.config.ts');
    const html = read(first, '/projects/demo/src/index.html');
    const second = await runner.runSchematic('ng-add', { font: 'google-fonts' }, first);
    expect(read(second, '/projects/demo/src/app/app.config.ts')).toBe(config);
    expect(read(second, '/projects/demo/src/index.html')).toBe(html);

    const fontsource = await runner.runSchematic('ng-add', {}, await app());
    const again = await runner.runSchematic('ng-add', {}, fontsource);
    expect(read(again, '/angular.json')).toBe(read(fontsource, '/angular.json'));
    expect(read(again, '/package.json')).toBe(read(fontsource, '/package.json'));
  });
});
