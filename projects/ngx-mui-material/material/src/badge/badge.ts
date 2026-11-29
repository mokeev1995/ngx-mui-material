import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Badge, { type BadgeProps } from '@mui/material/Badge';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Badge`.
 *
 * @see https://mui.com/material-ui/react-badge/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-badge',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBadge {
  /** MUI `anchorOrigin` prop. */
  readonly anchorOrigin = input<BadgeProps['anchorOrigin']>();
  /** MUI `badgeContent` prop. */
  readonly badgeContent = input<BadgeProps['badgeContent']>();
  /** MUI `classes` prop. */
  readonly classes = input<BadgeProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BadgeProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<BadgeProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<BadgeProps['component']>();
  /** MUI `invisible` prop. */
  readonly invisible = input<BadgeProps['invisible']>();
  /** MUI `max` prop. */
  readonly max = input<BadgeProps['max']>();
  /** MUI `overlap` prop. */
  readonly overlap = input<BadgeProps['overlap']>();
  /** MUI `showZero` prop. */
  readonly showZero = input<BadgeProps['showZero']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BadgeProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BadgeProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<BadgeProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<BadgeProps['variant']>();

  readonly react = injectReactComponent(Badge);
}
