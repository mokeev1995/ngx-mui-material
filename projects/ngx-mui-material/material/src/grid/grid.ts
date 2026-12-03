import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Grid, { type GridProps } from '@mui/material/Grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Grid`.
 *
 * @see https://mui.com/material-ui/react-grid/
 */
@Component({
  selector: 'mui-grid',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGrid {
  /** MUI `columns` prop. */
  readonly columns = input<GridProps['columns']>();
  /** MUI `columnSpacing` prop. */
  readonly columnSpacing = input<GridProps['columnSpacing']>();
  /** MUI `component` prop. */
  readonly component = input<GridProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<GridProps['container']>();
  /** MUI `direction` prop. */
  readonly direction = input<GridProps['direction']>();
  /** MUI `offset` prop. */
  readonly offset = input<GridProps['offset']>();
  /** MUI `rowSpacing` prop. */
  readonly rowSpacing = input<GridProps['rowSpacing']>();
  /** MUI `size` prop. */
  readonly size = input<GridProps['size']>();
  /** MUI `spacing` prop. */
  readonly spacing = input<GridProps['spacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<GridProps['sx']>();
  /** MUI `unstable_level` prop. */
  readonly unstable_level = input<GridProps['unstable_level']>();
  /** MUI `wrap` prop. */
  readonly wrap = input<GridProps['wrap']>();

  readonly react = injectReactComponent(Grid);
}
