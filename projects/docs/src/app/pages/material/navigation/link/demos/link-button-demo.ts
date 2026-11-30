import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiLink } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-link-button-demo',
  imports: [MuiLink],
  template: `
    <mui-link component="button" variant="body2" (click)="count.set(count() + 1)">
      {{ t({ en: 'A link that is a button', ru: 'Ссылка-кнопка' }) }}
    </mui-link>
    <p>{{ t({ en: 'Clicked', ru: 'Нажатий' }) }}: {{ count() }}</p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkButtonDemo {
  protected readonly t = t;
  protected readonly count = signal(0);
}
