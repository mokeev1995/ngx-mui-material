import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import StepIcon, { type StepIconProps } from '@mui/material/StepIcon';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `StepIcon`: the numbered or check icon of a step; standalone, for custom step layouts.
 *
 * @see https://mui.com/material-ui/react-step-icon/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-step-icon',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStepIcon {
  /** MUI `active` prop. */
  readonly active = input<StepIconProps['active']>();
  /** MUI `classes` prop. */
  readonly classes = input<StepIconProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StepIconProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<StepIconProps['color']>();
  /** MUI `completed` prop. */
  readonly completed = input<StepIconProps['completed']>();
  /** MUI `error` prop. */
  readonly error = input<StepIconProps['error']>();
  /** MUI `fontSize` prop. */
  readonly fontSize = input<StepIconProps['fontSize']>();
  /** MUI `htmlColor` prop. */
  readonly htmlColor = input<StepIconProps['htmlColor']>();
  /** MUI `icon` prop. */
  readonly icon = input<StepIconProps['icon']>();
  /** MUI `inheritViewBox` prop. */
  readonly inheritViewBox = input<StepIconProps['inheritViewBox']>();
  /** MUI `shapeRendering` prop. */
  readonly shapeRendering = input<StepIconProps['shapeRendering']>();
  /** MUI `sx` prop. */
  readonly sx = input<StepIconProps['sx']>();
  /** MUI `titleAccess` prop. */
  readonly titleAccess = input<StepIconProps['titleAccess']>();
  /** MUI `viewBox` prop. */
  readonly viewBox = input<StepIconProps['viewBox']>();

  readonly react = injectReactComponent(StepIcon);
}
