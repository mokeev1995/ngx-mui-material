import type { Type } from '@angular/core';

/**
 * The hero demo of each page, by catalog id: shown alone by `/preview/<id>` and captured as the
 * gallery image by `npm run docs:previews`. A page gets an entry when its first demo is written.
 */
export const PREVIEWS: Readonly<Record<string, () => Promise<Type<unknown>>>> = {};
