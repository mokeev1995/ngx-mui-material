import { defineConfig } from 'vitest/config';

// `@mui/x-scheduler` imports a directory of `@atlaskit/pragmatic-drag-and-drop` that Node's ESM loader rejects:
// let Vite resolve those packages instead of Node.
export default defineConfig({
  test: {
    server: { deps: { inline: [/@mui\/x-scheduler/, /@atlaskit\//] } },
  },
});
