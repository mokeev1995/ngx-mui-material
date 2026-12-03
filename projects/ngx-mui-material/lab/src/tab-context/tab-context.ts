import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import TabContext, { type TabContextProps } from '@mui/lab/TabContext';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TabContext`: shares the selected value with the `mui-tab-list` and the `mui-tab-panel`s
 * inside. `mui-tab-list` writes the value back when a tab is chosen, so `[(value)]` is enough.
 *
 * @see https://mui.com/material-ui/react-tabs/
 */
@Component({
  selector: 'mui-tab-context',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTabContext {
  /** MUI `value` prop, two-way: `[(value)]`. */
  readonly value = model<TabContextProps['value']>('');

  readonly react = injectReactComponent(TabContext);
}
