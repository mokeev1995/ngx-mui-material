import { Directive, TemplateRef, inject, input } from '@angular/core';
import type { GridRenderCellParams } from '@mui/x-data-grid';

/** Context of a `muiGridCell` template: the cell params are the implicit variable. */
export interface MuiGridCellContext {
  readonly $implicit: GridRenderCellParams;
}

/**
 * Renders the cells of a column with an Angular template (MUI `renderCell`):
 * `<ng-template muiGridCell="status" let-params>{{ params.value }}</ng-template>`.
 *
 * Put it in the content of `mui-data-grid`. The `columns` of the user are not changed.
 */
@Directive({ selector: 'ng-template[muiGridCell]' })
export class MuiGridCell {
  /** `field` of the column whose cells the template renders. */
  readonly field = input.required<string>({ alias: 'muiGridCell' });
  /** The template. */
  readonly template = inject<TemplateRef<MuiGridCellContext>>(TemplateRef);

  static ngTemplateContextGuard(_dir: MuiGridCell, _ctx: unknown): _ctx is MuiGridCellContext {
    return true;
  }
}
