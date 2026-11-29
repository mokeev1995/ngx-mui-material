import type { Type } from '@angular/core';

/**
 * The hero demo of each page, by catalog id: shown alone by `/preview/<id>` and captured as the
 * gallery image by `npm run docs:previews`. A page gets an entry when its first demo is written.
 */
export const PREVIEWS: Readonly<Record<string, () => Promise<Type<unknown>>>> = {
  button: () =>
    import('../pages/material/inputs/button/demos/button-basic-demo').then(
      (m) => m.ButtonBasicDemo,
    ),
  'button-group': () =>
    import('../pages/material/inputs/button-group/demos/button-group-basic-demo').then(
      (m) => m.ButtonGroupBasicDemo,
    ),
  'floating-action-button': () =>
    import('../pages/material/inputs/floating-action-button/demos/floating-action-button-basic-demo').then(
      (m) => m.FloatingActionButtonBasicDemo,
    ),
  'text-field': () =>
    import('../pages/material/inputs/text-field/demos/text-field-basic-demo').then(
      (m) => m.TextFieldBasicDemo,
    ),
  'textarea-autosize': () =>
    import('../pages/material/inputs/textarea-autosize/demos/textarea-autosize-basic-demo').then(
      (m) => m.TextareaAutosizeBasicDemo,
    ),
  'toggle-button': () =>
    import('../pages/material/inputs/toggle-button/demos/toggle-button-basic-demo').then(
      (m) => m.ToggleButtonBasicDemo,
    ),
};
