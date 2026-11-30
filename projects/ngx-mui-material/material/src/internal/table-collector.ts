import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

interface Child {
  readonly child: ɵCollectedChild;
}

/** Sections (`mui-table-head`, `-body`, `-footer`) register with the collector of their `mui-table`. */
export const TABLE_COLLECTOR = ɵcreateCollector('table');
/** What a section provides, so the table finds them in template order. */
export const TABLE_CHILD = new InjectionToken<Child>('MUI table child');

/** Rows register with the collector of their section. */
export const TABLE_SECTION_COLLECTOR = ɵcreateCollector('table-section');
/** What a row provides, so the section finds them in template order. */
export const TABLE_SECTION_CHILD = new InjectionToken<Child>('MUI table section child');

/** Cells (and `mui-table-pagination`) register with the collector of their row. */
export const TABLE_ROW_COLLECTOR = ɵcreateCollector('table-row');
/** What a cell provides, so the row finds them in template order. */
export const TABLE_ROW_CHILD = new InjectionToken<Child>('MUI table row child');
