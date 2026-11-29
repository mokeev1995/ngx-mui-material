import { defineConfig } from 'vitest/config';

/** Tests of the repository tools (`tools/`): schematics and check scripts, in Node. */
export default defineConfig({
  test: {
    name: 'tools',
    environment: 'node',
    include: ['tools/**/*.spec.{mjs,cjs,ts}', 'projects/ngx-mui-material/schematics/**/*.spec.ts'],
    testTimeout: 60_000,
  },
});
