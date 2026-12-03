import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import GlobalStyles, { type GlobalStylesProps } from '@mui/material/GlobalStyles';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `GlobalStyles`: injects global CSS from the `styles` object, string or function of the theme. Renders no element.
 *
 * @see https://mui.com/material-ui/react-global-styles/
 */
@Component({
  selector: 'mui-global-styles',
  template: '',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGlobalStyles {
  /** MUI `styles` prop. */
  readonly styles = input<GlobalStylesProps['styles']>();

  readonly react = injectReactComponent(GlobalStyles);
}
