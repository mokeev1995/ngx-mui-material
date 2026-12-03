import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import TabPanel, { type TabPanelProps } from '@mui/lab/TabPanel';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `TabPanel`.
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-tab-panel',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTabPanel {
  /** MUI `classes` prop. */
  readonly classes = input<TabPanelProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TabPanelProps['className']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<TabPanelProps['keepMounted']>();
  /** MUI `sx` prop. */
  readonly sx = input<TabPanelProps['sx']>();
  /** MUI `value` prop. */
  readonly value = input<TabPanelProps['value']>();

  readonly react = injectReactComponent(TabPanel);
}
