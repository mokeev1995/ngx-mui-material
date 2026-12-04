import { globSync } from 'node:fs';

/** Routes of the docs pages, from their folders (`pages/<route>/ng-doc.page.ts`). */
export const guides: string[] = globSync('projects/docs/src/app/pages/**/ng-doc.page.ts', {
  cwd: new URL('../../../', import.meta.url).pathname,
}).map((file) =>
  file.replace(/^projects\/docs\/src\/app\/pages\//, '').replace(/\/ng-doc\.page\.ts$/, ''),
);

/** Guides (not component pages): they live outside `material/` and `x/`. */
export const guidePages: string[] = guides.filter((route) => !/^(material|x)\//.test(route));
