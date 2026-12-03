import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Container, { type ContainerProps } from '@mui/material/Container';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Container`.
 *
 * @see https://mui.com/material-ui/react-container/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-container',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiContainer {
  /** MUI `classes` prop. */
  readonly classes = input<ContainerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ContainerProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ContainerProps['component']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<ContainerProps['disableGutters']>();
  /** MUI `fixed` prop. */
  readonly fixed = input<ContainerProps['fixed']>();
  /** MUI `maxWidth` prop. */
  readonly maxWidth = input<ContainerProps['maxWidth']>();
  /** MUI `sx` prop. */
  readonly sx = input<ContainerProps['sx']>();

  readonly react = injectReactComponent(Container);
}
