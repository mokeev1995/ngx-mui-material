import { Directive, TemplateRef, inject, input } from '@angular/core';
import type { GridColumnHeaderParams } from '@mui/x-data-grid';

/** Context of a `muiGridHeader` template: the header params are the implicit variable. */
export interface MuiGridHeaderContext {
  readonly $implicit: GridColumnHeaderParams;
}

/**
 * Renders the header of a column with an Angular template (MUI `renderHeader`):
 * `<ng-template muiGridHeader="price" let-params>Price ({{ params.colDef.field }})</ng-template>`.
 *
 * Put it in the content of `mui-data-grid`. The `columns` of the user are not changed.
 */
@Directive({ selector: 'ng-template[muiGridHeader]' })
export class MuiGridHeader {
  /** `field` of the column whose header the template renders. */
  readonly field = input.required<string>({ alias: 'muiGridHeader' });
  /** The template. */
  readonly template = inject<TemplateRef<MuiGridHeaderContext>>(TemplateRef);

  static ngTemplateContextGuard(_dir: MuiGridHeader, _ctx: unknown): _ctx is MuiGridHeaderContext {
    return true;
  }
}
