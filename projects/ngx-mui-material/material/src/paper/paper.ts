import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Paper, { type PaperProps } from '@mui/material/Paper';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Paper`.
 *
 * @see https://mui.com/material-ui/react-paper/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-paper',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPaper {
  /** MUI `classes` prop. */
  readonly classes = input<PaperProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<PaperProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<PaperProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<PaperProps['elevation']>();
  /** MUI `square` prop. */
  readonly square = input<PaperProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<PaperProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<PaperProps['variant']>();

  readonly react = injectReactComponent(Paper);
}
