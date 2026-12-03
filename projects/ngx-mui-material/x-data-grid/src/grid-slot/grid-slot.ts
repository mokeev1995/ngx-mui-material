import { Directive, TemplateRef, inject, input } from '@angular/core';

/** The parts of the grid a `muiGridSlot` template can replace. */
export type MuiGridSlotName =
  'toolbar' | 'noRowsOverlay' | 'noResultsOverlay' | 'loadingOverlay' | 'footer';

/**
 * Replaces a part of the grid with an Angular template:
 * `<ng-template muiGridSlot="noRowsOverlay">Nothing here</ng-template>`. Toolbar components
 * (`mui-grid-toolbar`, `mui-grid-quick-filter`, …) work inside the `toolbar` template, because
 * the template is rendered inside the grid.
 *
 * Put it in the content of `mui-data-grid`.
 */
@Directive({ selector: 'ng-template[muiGridSlot]' })
export class MuiGridSlot {
  /** The part of the grid to replace. */
  readonly name = input.required<MuiGridSlotName>({ alias: 'muiGridSlot' });
  /** The template. */
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
