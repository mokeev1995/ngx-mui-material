import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-color-demo',
  imports: [MuiToggleButtonGroup, MuiToggleButton],
  template: `
    <mui-toggle-button-group
      color="primary"
      [exclusive]="true"
      [(value)]="platform"
      [aria-label]="t({ en: 'Platform', ru: 'Платформа' })"
    >
      <mui-toggle-button value="web">Web</mui-toggle-button>
      <mui-toggle-button value="android">Android</mui-toggle-button>
      <mui-toggle-button value="ios">iOS</mui-toggle-button>
    </mui-toggle-button-group>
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
export class ToggleButtonColorDemo {
  protected readonly t = t;
  protected readonly platform = signal<string | null>('web');
}
