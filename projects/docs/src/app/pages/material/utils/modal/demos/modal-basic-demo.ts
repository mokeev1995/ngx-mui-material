import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiModal, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-modal-basic-demo',
  imports: [MuiBox, MuiButton, MuiModal, MuiTypography],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open modal', ru: 'Открыть окно' }) }}
    </mui-button>
    <mui-modal
      [open]="open()"
      (closed)="open.set(false)"
      aria-labelledby="docs-modal-title"
      aria-describedby="docs-modal-description"
    >
      <mui-box
        [sx]="{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          maxWidth: '90vw',
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }"
      >
        <mui-typography id="docs-modal-title" variant="h6" component="h2">
          {{ t({ en: 'Text in a modal', ru: 'Текст в окне' }) }}
        </mui-typography>
        <mui-typography id="docs-modal-description" [sx]="{ mt: 2 }">
          {{
            t({
              en: 'Press Escape or click the backdrop to close.',
              ru: 'Нажмите Escape или щёлкните по затемнению, чтобы закрыть.',
            })
          }}
        </mui-typography>
      </mui-box>
    </mui-modal>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalBasicDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
