import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Icon, { type IconProps } from '@mui/material/Icon';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Icon`.
 *
 * @see https://mui.com/material-ui/react-icon/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-icon',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiIcon {
  /** MUI `baseClassName` prop. */
  readonly baseClassName = input<IconProps['baseClassName']>();
  /** MUI `classes` prop. */
  readonly classes = input<IconProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<IconProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<IconProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<IconProps['component']>();
  /** MUI `fontSize` prop. */
  readonly fontSize = input<IconProps['fontSize']>();
  /** MUI `sx` prop. */
  readonly sx = input<IconProps['sx']>();

  readonly react = injectReactComponent(Icon);
}
