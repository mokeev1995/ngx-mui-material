import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Chip, { type ChipProps } from '@mui/material/Chip';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Chip`. `label`, `avatar`, `icon` and `deleteIcon` take a string or an
 * `<ng-template reactSlot="name">`. MUI shows the delete icon whenever `onDelete` is set, and the
 * `(delete)` output always is, so the icon appears only with `[deletable]="true"`.
 *
 * @see https://mui.com/material-ui/react-chip/
 *
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-chip',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChip {
  /** MUI `avatar` prop. */
  readonly avatar = input<ChipProps['avatar']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChipProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChipProps['className']>();
  /** MUI `clickable` prop. */
  readonly clickable = input<ChipProps['clickable']>();
  /** MUI `color` prop. */
  readonly color = input<ChipProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ChipProps['component']>();
  /** MUI `deleteIcon` prop. */
  readonly deleteIcon = input<ChipProps['deleteIcon']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ChipProps['disabled']>();
  /** MUI `icon` prop. */
  readonly icon = input<ChipProps['icon']>();
  /** MUI `label` prop. */
  readonly label = input<ChipProps['label']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<ChipProps['nativeButton']>();
  /** MUI `size` prop. */
  readonly size = input<ChipProps['size']>();
  /** MUI `skipFocusWhenDisabled` prop. */
  readonly skipFocusWhenDisabled = input<ChipProps['skipFocusWhenDisabled']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChipProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChipProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChipProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<ChipProps['variant']>();
  /** Shows the delete icon; clicking it (or pressing Backspace/Delete on the chip) emits `delete`. */
  readonly deletable = input(false);
  /** MUI `onDelete`. */
  readonly delete = output<Parameters<NonNullable<ChipProps['onDelete']>>[0]>();

  readonly react = injectReactComponent(Chip, {
    exclude: ['deletable'],
    props: () => (this.deletable() ? {} : { onDelete: undefined }),
  });
}
