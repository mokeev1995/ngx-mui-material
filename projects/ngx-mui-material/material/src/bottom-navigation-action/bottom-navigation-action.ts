import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  output,
  viewChild,
} from '@angular/core';
import BottomNavigationAction, {
  type BottomNavigationActionProps,
} from '@mui/material/BottomNavigationAction';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { BOTTOM_NAVIGATION_COLLECTOR } from '../internal/bottom-navigation-collector';

/**
 * MUI `BottomNavigationAction`. In a `mui-bottom-navigation` it is a child of the navigation (ADR 0004):
 * the selected action, `showLabels` and the click handler come from the navigation. Give the icon as
 * `<ng-template #icon>` (a collected child has no `reactSlot`) or as the `icon` input.
 *
 * @see https://mui.com/material-ui/react-bottom-navigation-action/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-bottom-navigation-action',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBottomNavigationAction {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<BottomNavigationActionProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<BottomNavigationActionProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BottomNavigationActionProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BottomNavigationActionProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<BottomNavigationActionProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<BottomNavigationActionProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<BottomNavigationActionProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<BottomNavigationActionProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<BottomNavigationActionProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<BottomNavigationActionProps['icon']>();
  /** MUI `label` prop. */
  readonly label = input<BottomNavigationActionProps['label']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<BottomNavigationActionProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<BottomNavigationActionProps['nativeButton']>();
  /** MUI `selected` prop. */
  readonly selected = input<BottomNavigationActionProps['selected']>();
  /** MUI `showLabel` prop. */
  readonly showLabel = input<BottomNavigationActionProps['showLabel']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BottomNavigationActionProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BottomNavigationActionProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<BottomNavigationActionProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<BottomNavigationActionProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<BottomNavigationActionProps['type']>();
  /** MUI `value` prop. */
  readonly value = input<BottomNavigationActionProps['value']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<BottomNavigationActionProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  private readonly iconTemplate = contentChild<TemplateRef<unknown>>('icon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(BOTTOM_NAVIGATION_COLLECTOR, BottomNavigationAction, {
    content: () => this.content(),
    props: () => {
      const template = this.iconTemplate();
      return template ? { icon: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
