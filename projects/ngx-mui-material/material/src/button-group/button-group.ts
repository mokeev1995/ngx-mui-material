import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import ButtonGroup, { type ButtonGroupProps } from '@mui/material/ButtonGroup';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { BUTTON_GROUP, BUTTON_GROUP_ITEM, GroupItems } from '../internal/group-position';

/**
 * MUI `ButtonGroup`. Nested `mui-button`s get the group's `variant`, `size`, `color` and
 * `disabled` through MUI context, and their first / middle / last position from the group.
 *
 * @see https://mui.com/material-ui/react-button-group/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-button-group',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    {
      provide: BUTTON_GROUP,
      useFactory: () => inject(forwardRef(() => MuiButtonGroup)).buttons,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiButtonGroup {
  /** MUI `classes` prop. */
  readonly classes = input<ButtonGroupProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ButtonGroupProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ButtonGroupProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ButtonGroupProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ButtonGroupProps['disabled']>();
  /** MUI `disableElevation` prop. */
  readonly disableElevation = input<ButtonGroupProps['disableElevation']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<ButtonGroupProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<ButtonGroupProps['disableRipple']>();
  /** MUI `fullWidth` prop. */
  readonly fullWidth = input<ButtonGroupProps['fullWidth']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<ButtonGroupProps['orientation']>();
  /** MUI `size` prop. */
  readonly size = input<ButtonGroupProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<ButtonGroupProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<ButtonGroupProps['variant']>();

  private readonly moves = contentChildren(BUTTON_GROUP_ITEM, { descendants: true });
  /** The nested buttons. @internal */
  readonly buttons = new GroupItems(this.moves);

  readonly react = injectReactComponent(ButtonGroup);
}
