import { ChangeDetectionStrategy, Component } from '@angular/core';
import HomeIcon from '@mui/icons-material/Home';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-icons-color-demo',
  imports: [ReactComponentHost],
  template: `
    <react-component [component]="HomeIcon" />
    <react-component [component]="HomeIcon" color="primary" />
    <react-component [component]="HomeIcon" color="secondary" />
    <react-component [component]="HomeIcon" color="success" />
    <react-component [component]="HomeIcon" color="action" />
    <react-component [component]="HomeIcon" color="disabled" />
    <react-component [component]="HomeIcon" [props]="{ sx: { color: 'deepPurple.500' } }" />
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
export class IconsColorDemo {
  protected readonly t = t;
  protected readonly HomeIcon = HomeIcon;
}
