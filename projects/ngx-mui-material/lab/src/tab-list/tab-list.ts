import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  inject,
  input,
  output,
} from '@angular/core';
import TabList, { type TabListProps } from '@mui/lab/TabList';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { MuiTab, ɵTABS_COLLECTOR } from 'ngx-mui-material/material';
import { injectReactComponent } from 'ngx-react-interop';
import { MuiTabContext } from '../tab-context/tab-context';

/**
 * MUI `TabList`: the tabs of a `mui-tab-context`. Its `mui-tab` children are rendered by the list
 * (ADR 0004), which links each to its `mui-tab-panel`. Choosing a tab sets the value of the context.
 *
 * @see https://mui.com/material-ui/react-tabs/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-labelledby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-tab-list',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(ɵTABS_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTabList {
  /** MUI `allowScrollButtonsMobile` prop. */
  readonly allowScrollButtonsMobile = input<TabListProps['allowScrollButtonsMobile']>();
  /** MUI `centered` prop. */
  readonly centered = input<TabListProps['centered']>();
  /** MUI `classes` prop. */
  readonly classes = input<TabListProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TabListProps['className']>();
  /** MUI `indicatorColor` prop. */
  readonly indicatorColor = input<TabListProps['indicatorColor']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<TabListProps['orientation']>();
  /** MUI `scrollButtons` prop. */
  readonly scrollButtons = input<TabListProps['scrollButtons']>();
  /** MUI `selectionFollowsFocus` prop. */
  readonly selectionFollowsFocus = input<TabListProps['selectionFollowsFocus']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<TabListProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<TabListProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<TabListProps['sx']>();
  /** MUI `textColor` prop. */
  readonly textColor = input<TabListProps['textColor']>();
  /** MUI `variant` prop. */
  readonly variant = input<TabListProps['variant']>();
  /** MUI `visibleScrollbar` prop. */
  readonly visibleScrollbar = input<TabListProps['visibleScrollbar']>();
  /** MUI `onChange`. */
  readonly changed = output<Parameters<NonNullable<TabListProps['onChange']>>[1]>();

  private readonly collector = ɵinjectCollector(ɵTABS_COLLECTOR);

  private readonly context = inject(MuiTabContext);

  private readonly tabs = contentChildren(MuiTab, { descendants: true });

  constructor() {
    this.changed.subscribe((value) => this.context.value.set(value));
  }

  readonly react = injectReactComponent(TabList, {
    outputs: {
      changed: { prop: 'onChange', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.tabs().map((tab) => tab.child),
      ),
    }),
  });
}
