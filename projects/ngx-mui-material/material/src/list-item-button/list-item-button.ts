import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
  output,
  viewChild,
} from '@angular/core';
import ListItemButton, { type ListItemButtonProps } from '@mui/material/ListItemButton';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { LIST_CHILD, LIST_COLLECTOR } from '../internal/list-collector';

/**
 * MUI `ListItemButton`.
 *
 * @see https://mui.com/material-ui/react-list-item-button/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-list-item-button',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: LIST_COLLECTOR, useValue: null },
    { provide: LIST_CHILD, useExisting: MuiListItemButton },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListItemButton {
  /** MUI `alignItems` prop. */
  readonly alignItems = input<ListItemButtonProps['alignItems']>();
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<ListItemButtonProps['autoFocus']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<ListItemButtonProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<ListItemButtonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListItemButtonProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ListItemButtonProps['component']>();
  /** MUI `dense` prop. */
  readonly dense = input<ListItemButtonProps['dense']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ListItemButtonProps['disabled']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<ListItemButtonProps['disableGutters']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<ListItemButtonProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<ListItemButtonProps['disableTouchRipple']>();
  /** MUI `divider` prop. */
  readonly divider = input<ListItemButtonProps['divider']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<ListItemButtonProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<ListItemButtonProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<ListItemButtonProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<ListItemButtonProps['nativeButton']>();
  /** MUI `selected` prop. */
  readonly selected = input<ListItemButtonProps['selected']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListItemButtonProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<ListItemButtonProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<ListItemButtonProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<ListItemButtonProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(LIST_COLLECTOR, ListItemButton, {
    content: () => this.content(),
  });
}
