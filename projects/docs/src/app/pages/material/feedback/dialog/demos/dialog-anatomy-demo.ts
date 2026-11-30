import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiButton,
  MuiDialogActions,
  MuiDialogContent,
  MuiDialogContentText,
  MuiDialogTitle,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-dialog-anatomy-demo',
  imports: [MuiButton, MuiDialogActions, MuiDialogContent, MuiDialogContentText, MuiDialogTitle],
  template: `
    <div class="paper">
      <mui-dialog-title>{{
        t({ en: 'Use location service?', ru: 'Включить геолокацию?' })
      }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-dialog-content-text>
          {{
            t({
              en: 'The title, the content and the actions are separate parts of a dialog.',
              ru: 'Заголовок, содержимое и действия — отдельные части диалога.',
            })
          }}
        </mui-dialog-content-text>
      </mui-dialog-content>
      <mui-dialog-actions>
        <mui-button>{{ t({ en: 'Disagree', ru: 'Отказаться' }) }}</mui-button>
        <mui-button>{{ t({ en: 'Agree', ru: 'Согласиться' }) }}</mui-button>
      </mui-dialog-actions>
    </div>
  `,
  styles: `
    .paper {
      max-width: 420px;
      border-radius: 4px;
      box-shadow:
        0 11px 15px -7px rgba(0, 0, 0, 0.2),
        0 24px 38px 3px rgba(0, 0, 0, 0.14),
        0 9px 46px 8px rgba(0, 0, 0, 0.12);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogAnatomyDemo {
  protected readonly t = t;
}
