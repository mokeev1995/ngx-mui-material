import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  output,
  viewChild,
} from '@angular/core';
import Tab, { type TabProps } from '@mui/material/Tab';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { TABS_COLLECTOR } from '../internal/tabs-collector';

/**
 * MUI `Tab`. In a `mui-tabs` it is a child of the tabs (ADR 0004): the selected tab and the change
 * handler come from the tabs. Give the icon as `<ng-template #icon>` (a collected child has no
 * `reactSlot`) or as the `icon` input.
 *
 * @see https://mui.com/material-ui/react-tab/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-tab',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTab {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<TabProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<TabProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TabProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TabProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<TabProps['disabled']>();
  /** MUI `disableFocusRipple` prop. */
  readonly disableFocusRipple = input<TabProps['disableFocusRipple']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<TabProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<TabProps['disableTouchRipple']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<TabProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<TabProps['focusVisibleClassName']>();
  /** MUI `icon` prop. */
  readonly icon = input<TabProps['icon']>();
  /** MUI `iconPosition` prop. */
  readonly iconPosition = input<TabProps['iconPosition']>();
  /** MUI `label` prop. */
  readonly label = input<TabProps['label']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<TabProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<TabProps['nativeButton']>();
  /** MUI `sx` prop. */
  readonly sx = input<TabProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<TabProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<TabProps['type']>();
  /** MUI `value` prop. */
  readonly value = input<TabProps['value']>();
  /** MUI `wrapped` prop. */
  readonly wrapped = input<TabProps['wrapped']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible = output<Parameters<NonNullable<TabProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  private readonly iconTemplate = contentChild<TemplateRef<unknown>>('icon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(TABS_COLLECTOR, Tab, {
    content: () => this.content(),
    props: () => {
      const template = this.iconTemplate();
      return template ? { icon: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
