import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Table, { type TableProps } from '@mui/material/Table';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TABLE_COLLECTOR, TABLE_CHILD } from '../internal/table-collector';

/**
 * MUI `Table`.
 *
 * @see https://mui.com/material-ui/react-table/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(TABLE_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTable {
  /** MUI `classes` prop. */
  readonly classes = input<TableProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableProps['component']>();
  /** MUI `padding` prop. */
  readonly padding = input<TableProps['padding']>();
  /** MUI `size` prop. */
  readonly size = input<TableProps['size']>();
  /** MUI `stickyHeader` prop. */
  readonly stickyHeader = input<TableProps['stickyHeader']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableProps['sx']>();

  private readonly collector = ɵinjectCollector(TABLE_COLLECTOR);

  private readonly items = contentChildren(TABLE_CHILD, { descendants: true });

  readonly react = injectReactComponent(Table, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
