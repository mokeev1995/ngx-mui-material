import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Portal, { type PortalProps } from '@mui/material/Portal';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Portal`: renders its content in `container` (default `document.body`) instead of in place; `disablePortal` keeps it in place.
 *
 * @see https://mui.com/material-ui/react-portal/
 */
@Component({
  selector: 'mui-portal',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPortal {
  /** MUI `container` prop. */
  readonly container = input<PortalProps['container']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<PortalProps['disablePortal']>();

  readonly react = injectReactComponent(Portal);
}
