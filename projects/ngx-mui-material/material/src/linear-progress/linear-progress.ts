import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import LinearProgress, { type LinearProgressProps } from '@mui/material/LinearProgress';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `LinearProgress`. With `variant="determinate"` or `"buffer"` set `[value]` (and `[valueBuffer]`).
 *
 * @see https://mui.com/material-ui/react-progress/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-linear-progress',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiLinearProgress {
  /** MUI `classes` prop. */
  readonly classes = input<LinearProgressProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<LinearProgressProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<LinearProgressProps['color']>();
  /** MUI `max` prop. */
  readonly max = input<LinearProgressProps['max']>();
  /** MUI `min` prop. */
  readonly min = input<LinearProgressProps['min']>();
  /** MUI `sx` prop. */
  readonly sx = input<LinearProgressProps['sx']>();
  /** MUI `value` prop. */
  readonly value = input<LinearProgressProps['value']>();
  /** MUI `valueBuffer` prop. */
  readonly valueBuffer = input<LinearProgressProps['valueBuffer']>();
  /** MUI `variant` prop. */
  readonly variant = input<LinearProgressProps['variant']>();

  readonly react = injectReactComponent(LinearProgress);
}
