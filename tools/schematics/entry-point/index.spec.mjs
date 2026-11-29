import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it } from 'vitest';

const collection = fileURLToPath(new URL('../collection.json', import.meta.url));
const runner = new SchematicTestRunner('ngx-mui-material-tools', collection);

const LIBRARY = 'projects/ngx-mui-material';

function workspace() {
  const tree = new HostTree();
  tree.create(
    `${LIBRARY}/package.json`,
    JSON.stringify({
      name: 'ngx-mui-material',
      peerDependencies: { react: '>=19.0.0' },
      peerDependenciesMeta: {},
      exports: { '.': './src/public-api.ts' },
    }),
  );
  tree.create(
    `${LIBRARY}/test/entry-points.spec.ts`,
    "const loaders = {\n  '.': () => import('ngx-mui-material'),\n  // <entry-point-loaders>\n};\n",
  );
  tree.create(
    'projects/docs/src/app/pages/api/ng-doc.api.ts',
    'const api = {\n  scopes: [\n    // <api-scopes>\n  ],\n};\n',
  );
  return tree;
}

describe('entry-point schematic', () => {
  let tree;
  beforeEach(async () => {
    tree = await runner.runSchematic(
      'entry-point',
      { name: 'x-charts', peer: '@mui/x-charts' },
      workspace(),
    );
  });

  it('creates the public API file', () => {
    expect(tree.readText(`${LIBRARY}/x-charts/src/public-api.ts`)).toContain(
      'ngx-mui-material/x-charts',
    );
  });

  it('adds the exports key and the optional peer dependency', () => {
    const manifest = JSON.parse(tree.readText(`${LIBRARY}/package.json`));
    expect(manifest.exports['./x-charts']).toBe('./x-charts/src/public-api.ts');
    expect(manifest.peerDependencies['@mui/x-charts']).toBe('^9.0.0');
    expect(manifest.peerDependenciesMeta['@mui/x-charts']).toEqual({ optional: true });
    expect(Object.keys(manifest.peerDependencies)).toEqual(['@mui/x-charts', 'react']);
  });

  it('adds a loader to the entry point test, keeping the marker for the next one', () => {
    const spec = tree.readText(`${LIBRARY}/test/entry-points.spec.ts`);
    expect(spec).toContain(
      "  './x-charts': () => import('ngx-mui-material/x-charts'),\n  // <entry-point-loaders>",
    );
  });

  it('adds an API reference scope to the docs, keeping the marker for the next one', () => {
    expect(tree.readText('projects/docs/src/app/pages/api/ng-doc.api.ts')).toContain(
      "    {\n      name: 'ngx-mui-material/x-charts',\n      route: 'x-charts',\n      include: 'projects/ngx-mui-material/x-charts/src/public-api.ts',\n    },\n    // <api-scopes>",
    );
  });

  it('refuses to overwrite an existing entry point', async () => {
    await expect(runner.runSchematic('entry-point', { name: 'x-charts' }, tree)).rejects.toThrow(
      /already exists/,
    );
  });
});
