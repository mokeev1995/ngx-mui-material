import { ChangeDetectionStrategy, Component, contentChildren, input, model } from '@angular/core';
import BottomNavigation, { type BottomNavigationProps } from '@mui/material/BottomNavigation';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { MuiBottomNavigationAction } from '../bottom-navigation-action/bottom-navigation-action';
import { BOTTOM_NAVIGATION_COLLECTOR } from '../internal/bottom-navigation-collector';

/**
 * MUI `BottomNavigation`. `[(value)]` is the `value` of the selected `mui-bottom-navigation-action`. The
 * actions are rendered by the navigation (ADR 0004), so place them directly in it; `@for` and `@if` work.
 *
 * @see https://mui.com/material-ui/react-bottom-navigation/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-bottom-navigation',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(BOTTOM_NAVIGATION_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBottomNavigation {
  /** MUI `classes` prop. */
  readonly classes = input<BottomNavigationProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BottomNavigationProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BottomNavigationProps['component']>();
  /** MUI `showLabels` prop. */
  readonly showLabels = input<BottomNavigationProps['showLabels']>();
  /** MUI `sx` prop. */
  readonly sx = input<BottomNavigationProps['sx']>();
  /** MUI `value`, two-way: `[(value)]`. */
  readonly value = model<BottomNavigationProps['value']>();

  private readonly collector = ɵinjectCollector(BOTTOM_NAVIGATION_COLLECTOR);

  private readonly actions = contentChildren(MuiBottomNavigationAction, { descendants: true });

  readonly react = injectReactComponent(BottomNavigation, {
    outputs: {
      valueChange: { prop: 'onChange', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.actions().map((action) => action.child),
      ),
    }),
  });
}
