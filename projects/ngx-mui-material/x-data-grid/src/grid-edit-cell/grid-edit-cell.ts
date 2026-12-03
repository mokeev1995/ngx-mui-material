import { Directive, TemplateRef, inject, input } from '@angular/core';
import type { GridRenderEditCellParams } from '@mui/x-data-grid';

/** Context of a `muiGridEditCell` template: the edit cell params are the implicit variable. */
export interface MuiGridEditCellContext {
  readonly $implicit: GridRenderEditCellParams;
}

/**
 * Renders the editor of a column's cells with an Angular template (MUI `renderEditCell`). Hand the
 * new value to the grid with `params.api.setEditCellValue({ id: params.id, field: params.field, value })`.
 *
 * Put it in the content of `mui-data-grid`. The `columns` of the user are not changed.
 */
@Directive({ selector: 'ng-template[muiGridEditCell]' })
export class MuiGridEditCell {
  /** `field` of the column whose editor the template renders. */
  readonly field = input.required<string>({ alias: 'muiGridEditCell' });
  /** The template. */
  readonly template = inject<TemplateRef<MuiGridEditCellContext>>(TemplateRef);

  static ngTemplateContextGuard(
    _dir: MuiGridEditCell,
    _ctx: unknown,
  ): _ctx is MuiGridEditCellContext {
    return true;
  }
}
