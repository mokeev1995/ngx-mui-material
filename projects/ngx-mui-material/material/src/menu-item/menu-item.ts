import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  TemplateRef,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import MenuItem, { type MenuItemProps } from '@mui/material/MenuItem';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { createElement } from 'react';
import { MenuItemContent } from '../internal/select-items';
import { LIST_CHILD } from '../internal/list-collector';
import { SELECT_COLLECTOR } from '../internal/select-collector';

/**
 * MUI `MenuItem`: an option of `mui-select`, an item of `mui-menu` or `mui-menu-list`. Its text is the projected content; `value` is what the
 * select gets when it is chosen.
 *
 * @see https://mui.com/material-ui/react-menu-item/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-menu-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: LIST_CHILD, useExisting: MuiMenuItem }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiMenuItem {
  /** MUI `autoFocus` prop. */
  readonly autoFocus = input<MenuItemProps['autoFocus']>();
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<MenuItemProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<MenuItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<MenuItemProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<MenuItemProps['component']>();
  /** MUI `dense` prop. */
  readonly dense = input<MenuItemProps['dense']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<MenuItemProps['disabled']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<MenuItemProps['disableGutters']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<MenuItemProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<MenuItemProps['disableTouchRipple']>();
  /** MUI `divider` prop. */
  readonly divider = input<MenuItemProps['divider']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<MenuItemProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<MenuItemProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<MenuItemProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<MenuItemProps['nativeButton']>();
  /** MUI `selected` prop. */
  readonly selected = input<MenuItemProps['selected']>();
  /** MUI `sx` prop. */
  readonly sx = input<MenuItemProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<MenuItemProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<MenuItemProps['type']>();
  /** The `value` of the item: what the enclosing select takes as its value. */
  readonly value = input<MenuItemProps['value']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<MenuItemProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  private readonly destroyRef = inject(DestroyRef);
  /**
   * The text of the content, read once the template exists: the select shows it as its value. Read
   * synchronously (not after the first render), so the server renders the selected text too.
   * Projected content moves to the last view made from the template: the text is read from a view
   * made before the menu makes its own (this one then keeps no nodes).
   */
  private readonly label = computed(() => {
    const view = this.content()?.createEmbeddedView({});
    if (!view) return '';
    view.detectChanges();
    this.destroyRef.onDestroy(() => view.destroy());
    return view.rootNodes
      .map((node: Node) => node.textContent ?? '')
      .join('')
      .trim();
  });

  readonly child = ɵcollectableChild(SELECT_COLLECTOR, MenuItem, {
    props: () => ({
      children: createElement(MenuItemContent, {
        template: this.content(),
        label: this.label(),
      }),
    }),
  });
}
