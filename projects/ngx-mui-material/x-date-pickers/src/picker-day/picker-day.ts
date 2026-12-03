import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { PickerDay, type PickerDayProps } from '@mui/x-date-pickers/PickerDay';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `PickerDay`.
 *
 * @see https://mui.com/x/api/date-pickers/picker-day/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude onBlur — native DOM event: bind (blur) on the host
 * @muiExclude onClick — native DOM event: bind (click) on the host
 * @muiExclude onFocus — native DOM event: bind (focus) on the host
 * @muiExclude onKeyDown — native DOM event: bind (keydown) on the host
 * @muiExclude onMouseDown — native DOM event: bind (mousedown) on the host
 * @muiExclude onMouseEnter — native DOM event: bind (mouseenter) on the host
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-picker-day',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPickerDay {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<PickerDayProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes: InputSignal<PickerDayProps['classes']> = input<PickerDayProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<PickerDayProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<PickerDayProps['component']>();
  /** MUI `day` prop. */
  readonly day = input<PickerDayProps['day']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<PickerDayProps['disabled']>();
  /** MUI `disableHighlightToday` prop. */
  readonly disableHighlightToday = input<PickerDayProps['disableHighlightToday']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<PickerDayProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<PickerDayProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<PickerDayProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<PickerDayProps['focusVisibleClassName']>();
  /** MUI `isAnimating` prop. */
  readonly isAnimating = input<PickerDayProps['isAnimating']>();
  /** MUI `isDayFillerCell` prop. */
  readonly isDayFillerCell = input<PickerDayProps['isDayFillerCell']>();
  /** MUI `isFirstVisibleCell` prop. */
  readonly isFirstVisibleCell = input<PickerDayProps['isFirstVisibleCell']>();
  /** MUI `isLastVisibleCell` prop. */
  readonly isLastVisibleCell = input<PickerDayProps['isLastVisibleCell']>();
  /** MUI `isVisuallySelected` prop. */
  readonly isVisuallySelected = input<PickerDayProps['isVisuallySelected']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<PickerDayProps['nativeButton']>();
  /** MUI `outsideCurrentMonth` prop. */
  readonly outsideCurrentMonth = input<PickerDayProps['outsideCurrentMonth']>();
  /** MUI `selected` prop. */
  readonly selected = input<PickerDayProps['selected']>();
  /** MUI `showDaysOutsideCurrentMonth` prop. */
  readonly showDaysOutsideCurrentMonth = input<PickerDayProps['showDaysOutsideCurrentMonth']>();
  /** MUI `sx` prop. */
  readonly sx = input<PickerDayProps['sx']>();
  /** MUI `today` prop. */
  readonly today = input<PickerDayProps['today']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<PickerDayProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<PickerDayProps['type']>();
  /** MUI `onDaySelect`. */
  readonly daySelect = output<Parameters<NonNullable<PickerDayProps['onDaySelect']>>[0]>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<PickerDayProps['onFocusVisible']>>[0]>();

  readonly react = injectReactComponent(PickerDay);
}
