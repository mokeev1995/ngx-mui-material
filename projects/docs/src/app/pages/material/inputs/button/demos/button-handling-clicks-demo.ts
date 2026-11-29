import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-handling-clicks-demo',
  imports: [MuiButton],
  template: `
    <mui-button variant="contained" (click)="clicks.set(clicks() + 1)">
      {{ t({ en: 'Click me', ru: 'Нажми меня' }) }}
    </mui-button>
    <span>{{ t({ en: 'Clicks:', ru: 'Нажатий:' }) }} {{ clicks() }}</span>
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
export class ButtonHandlingClicksDemo {
  protected readonly t = t;
  protected readonly clicks = signal(0);
}
