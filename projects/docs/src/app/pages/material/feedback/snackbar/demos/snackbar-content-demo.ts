import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiSnackbarContent } from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-content-demo',
  imports: [MuiButton, MuiSnackbarContent, ReactSlot],
  template: `
    <mui-snackbar-content [message]="t({ en: 'I love snacks.', ru: 'Люблю перекусить.' })" />
    <mui-snackbar-content [message]="t({ en: 'Note archived', ru: 'Заметка в архиве' })">
      <ng-template reactSlot="action">
        <mui-button color="secondary" size="small">{{
          t({ en: 'Undo', ru: 'Отменить' })
        }}</mui-button>
      </ng-template>
    </mui-snackbar-content>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarContentDemo {
  protected readonly t = t;
}
