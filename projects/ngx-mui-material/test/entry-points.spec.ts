import manifest from '../package.json';

/**
 * Guards the package layout: every entry point declared in `exports` must be importable through its
 * public package name (resolved via tsconfig `paths`, exactly as consumers import it) and export at
 * least one symbol.
 */
const entryPointLoaders: Record<string, () => Promise<Record<string, unknown>>> = {
  '.': () => import('ngx-mui-material'),
  './testing': () => import('ngx-mui-material/testing'),
  './material': () => import('ngx-mui-material/material'),
  './menubar': () => import('ngx-mui-material/menubar'),
  './router': () => import('ngx-mui-material/router'),
  './lab': () => import('ngx-mui-material/lab'),
  './x-data-grid': () => import('ngx-mui-material/x-data-grid'),
  './x-date-pickers': () => import('ngx-mui-material/x-date-pickers'),
  './x-charts': () => import('ngx-mui-material/x-charts'),
  './x-tree-view': () => import('ngx-mui-material/x-tree-view'),
  './x-scheduler': () => import('ngx-mui-material/x-scheduler'),
  './x-chat': () => import('ngx-mui-material/x-chat'),
  './number-field': () => import('ngx-mui-material/number-field'),
  // <entry-point-loaders>
};

describe('package entry points', () => {
  it('declares exactly the known entry points in package.json exports', () => {
    expect(Object.keys(manifest.exports).sort()).toEqual(Object.keys(entryPointLoaders).sort());
  });

  it.each(Object.entries(entryPointLoaders))(
    'entry point %s exports symbols',
    async (_name, load) => {
      const entryPoint = await load();
      expect(Object.keys(entryPoint).length).toBeGreaterThan(0);
    },
  );
});
