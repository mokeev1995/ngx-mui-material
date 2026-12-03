import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import NoSsr, { type NoSsrProps } from '@mui/material/NoSsr';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `NoSsr`: renders its content only in the browser; `fallback` (string or `<ng-template reactSlot="fallback">`) is shown meanwhile. `defer` waits for the first paint.
 *
 * @see https://mui.com/material-ui/react-no-ssr/
 */
@Component({
  selector: 'mui-no-ssr',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiNoSsr {
  /** MUI `defer` prop. */
  readonly defer = input<NoSsrProps['defer']>();
  /** MUI `fallback` prop. */
  readonly fallback = input<NoSsrProps['fallback']>();

  readonly react = injectReactComponent(NoSsr);
}
