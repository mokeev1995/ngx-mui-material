import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectReactComponent } from 'ngx-react-interop';
import { ThemeProbeView } from './theme-probe-view';

/** Test bridge that shows the MUI theme seen by React. */
@Component({
  selector: 'test-theme-probe',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeProbe {
  readonly react = injectReactComponent(ThemeProbeView);
}
