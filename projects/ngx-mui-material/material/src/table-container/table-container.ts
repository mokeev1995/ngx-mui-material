import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import TableContainer, { type TableContainerProps } from '@mui/material/TableContainer';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TableContainer`.
 *
 * @see https://mui.com/material-ui/react-table-container/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-table-container',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTableContainer {
  /** MUI `classes` prop. */
  readonly classes = input<TableContainerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TableContainerProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TableContainerProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<TableContainerProps['sx']>();

  readonly react = injectReactComponent(TableContainer);
}
