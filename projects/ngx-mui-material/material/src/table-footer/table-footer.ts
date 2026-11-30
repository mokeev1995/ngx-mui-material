import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import TableFooter, { type TableFooterProps } from '@mui/material/TableFooter';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcollectableChild,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import {
  TABLE_CHILD,
  TABLE_COLLECTOR,
  TABLE_SECTION_CHILD,
  TABLE_SECTION_COLLECTOR,
} from '../internal/table-collector';

/**
 * MUI `TableFooter`.
 *
 * @see https://mui.com/material-ui/react-table-footer/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-footer',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    ɵprovideCollector(TABLE_SECTION_COLLECTOR),
    { provide: TABLE_CHILD, useExisting: MuiTableFooter },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableFooter {
  /** MUI `classes` prop. */
  readonly classes = input<TableFooterProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableFooterProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableFooterProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableFooterProps['sx']>();

  private readonly collector = ɵinjectCollector(TABLE_SECTION_COLLECTOR);

  private readonly rows = contentChildren(TABLE_SECTION_CHILD, { descendants: true });

  readonly child = ɵcollectableChild(TABLE_COLLECTOR, TableFooter, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.rows().map((row) => row.child),
      ),
    }),
  });
}
