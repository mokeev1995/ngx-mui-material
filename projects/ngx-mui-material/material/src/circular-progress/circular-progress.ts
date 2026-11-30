import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CircularProgress, { type CircularProgressProps } from '@mui/material/CircularProgress';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CircularProgress`. With `variant="determinate"` set `[value]` (0-100).
 *
 * @see https://mui.com/material-ui/react-progress/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-circular-progress',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCircularProgress {
  /** MUI `classes` prop. */
  readonly classes = input<CircularProgressProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CircularProgressProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<CircularProgressProps['color']>();
  /** MUI `disableShrink` prop. */
  readonly disableShrink = input<CircularProgressProps['disableShrink']>();
  /** MUI `enableTrackSlot` prop. */
  readonly enableTrackSlot = input<CircularProgressProps['enableTrackSlot']>();
  /** MUI `max` prop. */
  readonly max = input<CircularProgressProps['max']>();
  /** MUI `min` prop. */
  readonly min = input<CircularProgressProps['min']>();
  /** MUI `size` prop. */
  readonly size = input<CircularProgressProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<CircularProgressProps['sx']>();
  /** MUI `thickness` prop. */
  readonly thickness = input<CircularProgressProps['thickness']>();
  /** MUI `value` prop. */
  readonly value = input<CircularProgressProps['value']>();
  /** MUI `variant` prop. */
  readonly variant = input<CircularProgressProps['variant']>();

  readonly react = injectReactComponent(CircularProgress);
}
