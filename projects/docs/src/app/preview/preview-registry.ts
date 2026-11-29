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
  autocomplete: () =>
    import('../pages/material/inputs/autocomplete/demos/autocomplete-basic-demo').then(
      (m) => m.AutocompleteBasicDemo,
    ),
  select: () =>
    import('../pages/material/inputs/select/demos/select-basic-demo').then(
      (m) => m.SelectBasicDemo,
    ),
  checkbox: () =>
    import('../pages/material/inputs/checkbox/demos/checkbox-basic-demo').then(
      (m) => m.CheckboxBasicDemo,
    ),
  'radio-group': () =>
    import('../pages/material/inputs/radio-group/demos/radio-group-basic-demo').then(
      (m) => m.RadioGroupBasicDemo,
    ),
  rating: () =>
    import('../pages/material/inputs/rating/demos/rating-basic-demo').then(
      (m) => m.RatingBasicDemo,
    ),
  slider: () =>
    import('../pages/material/inputs/slider/demos/slider-continuous-demo').then(
      (m) => m.SliderContinuousDemo,
    ),
  switch: () =>
    import('../pages/material/inputs/switch/demos/switch-basic-demo').then(
      (m) => m.SwitchBasicDemo,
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
