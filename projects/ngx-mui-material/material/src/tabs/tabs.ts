import { ChangeDetectionStrategy, Component, contentChildren, input, model } from '@angular/core';
import Tabs, { type TabsProps } from '@mui/material/Tabs';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { TABS_COLLECTOR } from '../internal/tabs-collector';
import { MuiTab } from '../tab/tab';

/**
 * MUI `Tabs`.
 *
 * @see https://mui.com/material-ui/react-tabs/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-labelledby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-tabs',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(TABS_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTabs {
  /** MUI `allowScrollButtonsMobile` prop. */
  readonly allowScrollButtonsMobile = input<TabsProps['allowScrollButtonsMobile']>();
  /** MUI `centered` prop. */
  readonly centered = input<TabsProps['centered']>();
  /** MUI `classes` prop. */
  readonly classes = input<TabsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TabsProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<TabsProps['component']>();
  /** MUI `indicatorColor` prop. */
  readonly indicatorColor = input<TabsProps['indicatorColor']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<TabsProps['orientation']>();
  /** MUI `scrollButtons` prop. */
  readonly scrollButtons = input<TabsProps['scrollButtons']>();
  /** MUI `selectionFollowsFocus` prop. */
  readonly selectionFollowsFocus = input<TabsProps['selectionFollowsFocus']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TabsProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TabsProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TabsProps['sx']>();
  /** MUI `textColor` prop. */
  readonly textColor = input<TabsProps['textColor']>();
  /** MUI `variant` prop. */
  readonly variant = input<TabsProps['variant']>();
  /** MUI `visibleScrollbar` prop. */
  readonly visibleScrollbar = input<TabsProps['visibleScrollbar']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<TabsProps['value']>();

  private readonly collector = ɵinjectCollector(TABS_COLLECTOR);

  private readonly tabs = contentChildren(MuiTab, { descendants: true });

  readonly react = injectReactComponent(Tabs, {
    outputs: {
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.tabs().map((tab) => tab.child),
      ),
    }),
  });
}
