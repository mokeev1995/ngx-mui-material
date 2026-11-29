import { ChangeDetectionStrategy, Component } from '@angular/core';
import HomeIcon from '@mui/icons-material/Home';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-icons-size-demo',
  imports: [ReactComponentHost],
  template: `
    <react-component [component]="HomeIcon" fontSize="small" />
    <react-component [component]="HomeIcon" />
    <react-component [component]="HomeIcon" fontSize="large" />
    <react-component [component]="HomeIcon" [props]="{ sx: { fontSize: 40 } }" />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconsSizeDemo {
  protected readonly t = t;
  protected readonly HomeIcon = HomeIcon;
}
