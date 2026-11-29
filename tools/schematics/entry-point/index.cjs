// @ts-check
'use strict';
const { SchematicsException } = require('@angular-devkit/schematics');

const LIBRARY = 'projects/ngx-mui-material';
const LOADERS_MARKER = '  // <entry-point-loaders>';
const API_MARKER = '    // <api-scopes>';

/**
 * @typedef {{ name: string, peer?: string, peerRange?: string }} EntryPointOptions
 * @typedef {import('@angular-devkit/schematics').Tree} Tree
 */

/** @param {Record<string, unknown>} object */
const sorted = (object) =>
  Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));

/**
 * Adds a secondary entry point: `<name>/src/public-api.ts`, the `exports` key and the optional peer
 * dependency in the library `package.json`, and a loader in `test/entry-points.spec.ts`. Package
 * resolution (tsconfig `paths`), lint boundaries and knip use globs and need no change.
 *
 * @param {EntryPointOptions} options
 */
function entryPoint(options) {
  return (/** @type {Tree} */ tree) => {
    const { name, peer, peerRange = '^9.0.0' } = options;
    const publicApi = `${LIBRARY}/${name}/src/public-api.ts`;
    if (tree.exists(publicApi))
      throw new SchematicsException(`Entry point "${name}" already exists.`);
    tree.create(publicApi, `/*\n * Public API Surface of ngx-mui-material/${name}\n */\n`);

    const manifestPath = `${LIBRARY}/package.json`;
    const manifest = JSON.parse(tree.readText(manifestPath));
    manifest.exports = { ...manifest.exports, [`./${name}`]: `./${name}/src/public-api.ts` };
    if (peer) {
      manifest.peerDependencies = sorted({ ...manifest.peerDependencies, [peer]: peerRange });
      manifest.peerDependenciesMeta = sorted({
        ...manifest.peerDependenciesMeta,
        [peer]: { optional: true },
      });
    }
    tree.overwrite(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

    const specPath = `${LIBRARY}/test/entry-points.spec.ts`;
    const spec = tree.readText(specPath);
    if (!spec.includes(LOADERS_MARKER)) {
      throw new SchematicsException(`${specPath} has no "${LOADERS_MARKER.trim()}" marker.`);
    }
    tree.overwrite(
      specPath,
      spec.replace(
        LOADERS_MARKER,
        `  './${name}': () => import('ngx-mui-material/${name}'),\n${LOADERS_MARKER}`,
      ),
    );
    const apiPath = 'projects/docs/src/app/pages/api/ng-doc.api.ts';
    if (tree.exists(apiPath)) {
      const api = tree.readText(apiPath);
      if (!api.includes(API_MARKER)) {
        throw new SchematicsException(`${apiPath} has no "${API_MARKER.trim()}" marker.`);
      }
      tree.overwrite(
        apiPath,
        api.replace(
          API_MARKER,
          `    {\n      name: 'ngx-mui-material/${name}',\n      route: '${name}',\n      include: '${publicApi}',\n    },\n${API_MARKER}`,
        ),
      );
    }
    return tree;
  };
}

module.exports = { entryPoint };
