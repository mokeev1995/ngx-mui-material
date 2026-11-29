// Compiles the shipped schematics (projects/ngx-mui-material/schematics) with tsc to CommonJS and
// copies their JSON assets next to the output. Used by `npm run build:schematics` (into the
// package in dist/) and by the schematics tests (into .tmp/).
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'projects/ngx-mui-material/schematics');
const defaultOutDir = join(root, 'dist/ngx-mui-material/schematics');

/**
 * @param {string} [outDir] output folder; the package.json of the library is copied to its parent
 *   when that parent has none (tests), so `versions.ts` finds the peer ranges as it does in dist.
 */
export function buildSchematics(outDir = defaultOutDir) {
  execFileSync(
    join(root, 'node_modules/.bin/tsc'),
    ['-p', join(source, 'tsconfig.json'), '--outDir', outDir],
    { stdio: 'inherit' },
  );
  for (const asset of ['collection.json', 'ng-add/schema.json']) {
    mkdirSync(dirname(join(outDir, asset)), { recursive: true });
    cpSync(join(source, asset), join(outDir, asset));
  }
  // The package is an ES module; the schematic engine needs CommonJS.
  writeFileSync(join(outDir, 'package.json'), '{ "type": "commonjs" }\n');
  if (outDir !== defaultOutDir) {
    cpSync(join(root, 'projects/ngx-mui-material/package.json'), join(outDir, '../package.json'));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) buildSchematics();
