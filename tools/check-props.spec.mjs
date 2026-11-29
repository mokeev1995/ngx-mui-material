import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { checkProps } from './check-props.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, '.tmp/check-props');
const runner = new SchematicTestRunner(
  'ngx-mui-material-tools',
  path.join(root, 'tools/schematics/collection.json'),
);

/** Generates a Chip wrapper and writes variants of it to `.tmp/check-props`. */
async function fixtures() {
  const tree = await runner.runSchematic(
    'wrapper',
    { entry: 'material', name: 'chip', react: 'Chip' },
    new HostTree(),
  );
  const complete = tree.readText('projects/ngx-mui-material/material/src/chip/chip.ts');
  const variantLine = /^.*readonly variant = .*\n/m;
  const variants = {
    'complete.ts': complete,
    'missing.ts': complete.replace(variantLine, ''),
    'excluded.ts': complete
      .replace(variantLine, '')
      .replace(
        ' * MUI `Chip`.',
        ' * MUI `Chip`.\n *\n * @muiExclude variant — styled by the theme only',
      ),
    'aliased.ts': complete.replace(
      variantLine,
      "  readonly chipVariant = input<ChipProps['variant']>(undefined, { alias: 'variant' });\n",
    ),
  };
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  return Object.fromEntries(
    Object.entries(variants).map(([name, text]) => {
      const file = path.join(out, name);
      writeFileSync(file, text);
      return [name, file];
    }),
  );
}

describe('checkProps', () => {
  let files;
  let results;
  beforeAll(async () => {
    files = await fixtures();
    results = checkProps({
      files: Object.values(files),
      tsconfig: path.join(root, 'tsconfig.json'),
    });
  }, 120_000);
  afterAll(() => rmSync(out, { recursive: true, force: true }));

  const result = (name) => results.find((r) => r.file === files[name]);

  it('finds the wrapped MUI component of each wrapper', () => {
    expect(result('complete.ts')).toMatchObject({ className: 'MuiChip', component: 'Chip' });
  });

  it('passes a wrapper that declares every own prop', () => {
    expect(result('complete.ts').missing).toEqual([]);
  });

  it('reports own props that are neither declared nor excluded', () => {
    expect(result('missing.ts').missing).toEqual(['variant']);
  });

  it('accepts props excluded with @muiExclude', () => {
    expect(result('excluded.ts').missing).toEqual([]);
  });

  it('matches inputs by their public (aliased) name', () => {
    expect(result('aliased.ts').missing).toEqual([]);
  });
});
