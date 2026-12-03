import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Toolbar, type ToolbarProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Toolbar`.
 */
@Component({
  selector: 'mui-grid-toolbar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridToolbar {
  /** MUI `render` prop. */
  readonly render = input<ToolbarProps['render']>();

  readonly react = injectReactComponent(Toolbar);
}
