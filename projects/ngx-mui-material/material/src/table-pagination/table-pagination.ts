import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import TablePagination, { type TablePaginationProps } from '@mui/material/TablePagination';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild, ɵsecondArgument } from 'ngx-mui-material';
import { TABLE_ROW_CHILD, TABLE_ROW_COLLECTOR } from '../internal/table-collector';

/**
 * MUI `TablePagination`.
 *
 * @see https://mui.com/material-ui/react-table-pagination/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-pagination',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: TABLE_ROW_CHILD, useExisting: MuiTablePagination }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTablePagination {
  /** MUI `ActionsComponent` prop. */
  readonly ActionsComponent = input<TablePaginationProps['ActionsComponent']>();
  /** MUI `align` prop. */
  readonly align = input<TablePaginationProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<TablePaginationProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TablePaginationProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TablePaginationProps['component']>();
  /** MUI `count` prop. */
  readonly count = input<TablePaginationProps['count']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<TablePaginationProps['disabled']>();
  /** MUI `getItemAriaLabel` prop. */
  readonly getItemAriaLabel = input<TablePaginationProps['getItemAriaLabel']>();
  /** MUI `labelDisplayedRows` prop. */
  readonly labelDisplayedRows = input<TablePaginationProps['labelDisplayedRows']>();
  /** MUI `labelRowsPerPage` prop. */
  readonly labelRowsPerPage = input<TablePaginationProps['labelRowsPerPage']>();
  /** MUI `padding` prop. */
  readonly padding = input<TablePaginationProps['padding']>();
  /** MUI `rowsPerPageOptions` prop. */
  readonly rowsPerPageOptions = input<TablePaginationProps['rowsPerPageOptions']>();
  /** MUI `scope` prop. */
  readonly scope = input<TablePaginationProps['scope']>();
  /** MUI `showFirstButton` prop. */
  readonly showFirstButton = input<TablePaginationProps['showFirstButton']>();
  /** MUI `showLastButton` prop. */
  readonly showLastButton = input<TablePaginationProps['showLastButton']>();
  /** MUI `size` prop. */
  readonly size = input<TablePaginationProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TablePaginationProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TablePaginationProps['slots']>();
  /** MUI `sortDirection` prop. */
  readonly sortDirection = input<TablePaginationProps['sortDirection']>();
  /** MUI `sx` prop. */
  readonly sx = input<TablePaginationProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TablePaginationProps['variant']>();
  /** MUI `page`, two-way: `[(page)]`. */
  readonly page = model<TablePaginationProps['page']>();
  /** MUI `rowsPerPage`, two-way: `[(rowsPerPage)]`. */
  readonly rowsPerPage = model<TablePaginationProps['rowsPerPage']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(TABLE_ROW_COLLECTOR, TablePagination, {
    outputs: {
      pageChange: { prop: 'onPageChange', map: ɵsecondArgument },
    },
    content: () => this.content(),
  });
}
