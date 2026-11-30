import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import CardActionArea, { type CardActionAreaProps } from '@mui/material/CardActionArea';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CardActionArea`.
 *
 * @see https://mui.com/material-ui/react-card-action-area/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-card-action-area',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCardActionArea {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<CardActionAreaProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<CardActionAreaProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardActionAreaProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<CardActionAreaProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<CardActionAreaProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<CardActionAreaProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<CardActionAreaProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<CardActionAreaProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<CardActionAreaProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<CardActionAreaProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<CardActionAreaProps['nativeButton']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<CardActionAreaProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<CardActionAreaProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardActionAreaProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<CardActionAreaProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<CardActionAreaProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<CardActionAreaProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(CardActionArea);
}
