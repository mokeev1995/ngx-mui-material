import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBackdrop, MuiCircularProgress, MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-backdrop-container-demo',
  imports: [MuiBackdrop, MuiButton, MuiCircularProgress],
  template: `
    <div class="box">
      <p>
        {{ t({ en: 'Content that is being loaded.', ru: 'Содержимое, которое загружается.' }) }}
      </p>
      <mui-backdrop
        [open]="open()"
        [sx]="{ position: 'absolute', color: '#fff', zIndex: 1 }"
        (click)="open.set(false)"
      >
        <mui-circular-progress
          color="inherit"
          [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })"
        />
      </mui-backdrop>
    </div>
    <mui-button size="small" (click)="open.set(!open())">
      {{ open() ? t({ en: 'Hide', ru: 'Скрыть' }) : t({ en: 'Show', ru: 'Показать' }) }}
    </mui-button>
  `,
  styles: `
    .box {
      position: relative;
      height: 140px;
      padding: 0 16px;
      border: 1px solid var(--ng-doc-border-color, #ccc);
      border-radius: 4px;
      overflow: hidden;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackdropContainerDemo {
  protected readonly t = t;
  protected readonly open = signal(true);
}
