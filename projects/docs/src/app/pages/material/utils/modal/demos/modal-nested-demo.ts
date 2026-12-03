import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiModal, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

const panel = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 320,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 3,
} as const;

@Component({
  selector: 'docs-modal-nested-demo',
  imports: [MuiBox, MuiButton, MuiModal, MuiTypography],
  template: `
    <mui-button variant="outlined" (click)="outer.set(true)">
      {{ t({ en: 'Open the first modal', ru: 'Открыть первое окно' }) }}
    </mui-button>
    <mui-modal [open]="outer()" (closed)="outer.set(false)">
      <mui-box [sx]="panel">
        <mui-typography variant="h6">{{
          t({ en: 'First modal', ru: 'Первое окно' })
        }}</mui-typography>
        <mui-button [sx]="{ mt: 2 }" (click)="inner.set(true)">
          {{ t({ en: 'Open the second', ru: 'Открыть второе' }) }}
        </mui-button>
        <mui-modal [open]="inner()" (closed)="inner.set(false)">
          <mui-box [sx]="panel">
            <mui-typography variant="h6">{{
              t({ en: 'Second modal', ru: 'Второе окно' })
            }}</mui-typography>
            <mui-button [sx]="{ mt: 2 }" (click)="inner.set(false)">
              {{ t({ en: 'Close', ru: 'Закрыть' }) }}
            </mui-button>
          </mui-box>
        </mui-modal>
      </mui-box>
    </mui-modal>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalNestedDemo {
  protected readonly t = t;
  protected readonly panel = panel;
  protected readonly outer = signal(false);
  protected readonly inner = signal(false);
}
