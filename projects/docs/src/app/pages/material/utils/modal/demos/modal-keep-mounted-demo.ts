import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiButton, MuiModal, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-modal-keep-mounted-demo',
  imports: [MuiBox, MuiButton, MuiModal, MuiTypography],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Open modal', ru: 'Открыть окно' }) }}
    </mui-button>
    <mui-modal
      [open]="open()"
      [keepMounted]="true"
      (closed)="open.set(false)"
      aria-labelledby="docs-modal-keep-title"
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
          boxShadow: 24,
          p: 4,
        }"
      >
        <mui-typography id="docs-modal-keep-title" variant="h6" component="h2">
          {{ t({ en: 'Always in the DOM', ru: 'Всегда в DOM' }) }}
        </mui-typography>
        <mui-typography [sx]="{ mt: 2 }">
          {{
            t({
              en: 'With keepMounted the content stays in the document while the modal is closed: search engines can read it and its state is not lost.',
              ru: 'С keepMounted содержимое остаётся в документе, пока окно закрыто: его видят поисковые системы, а состояние не теряется.',
            })
          }}
        </mui-typography>
      </mui-box>
    </mui-modal>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalKeepMountedDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
}
