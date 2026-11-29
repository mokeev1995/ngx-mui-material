import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Divider, { type DividerProps } from '@mui/material/Divider';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Divider`.
 *
 * @see https://mui.com/material-ui/react-divider/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-divider',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDivider {
  /** MUI `absolute` prop. */
  readonly absolute = input<DividerProps['absolute']>();
  /** MUI `classes` prop. */
  readonly classes = input<DividerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DividerProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<DividerProps['component']>();
  /** MUI `flexItem` prop. */
  readonly flexItem = input<DividerProps['flexItem']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<DividerProps['orientation']>();
  /** MUI `sx` prop. */
  readonly sx = input<DividerProps['sx']>();
  /** MUI `textAlign` prop. */
  readonly textAlign = input<DividerProps['textAlign']>();
  /** MUI `variant` prop. */
  readonly variant = input<DividerProps['variant']>();

  readonly react = injectReactComponent(Divider);
}
