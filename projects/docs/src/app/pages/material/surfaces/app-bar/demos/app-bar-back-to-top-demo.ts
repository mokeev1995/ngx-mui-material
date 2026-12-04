import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiFab, MuiZoom } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-back-to-top-demo',
  imports: [MuiFab, MuiZoom],
  template: `
    <div style="position: relative; height: 200px; transform: translateZ(0)">
      <div #box style="height: 100%; overflow: auto" (scroll)="shown.set(box.scrollTop > 80)">
        <div style="height: 600px; padding: 16px">
          {{
            t({ en: 'Scroll down: the button appears.', ru: 'Прокрутите вниз: появится кнопка.' })
          }}
        </div>
      </div>
      <mui-zoom [in]="shown()">
        <mui-fab
          size="small"
          color="primary"
          [aria-label]="t({ en: 'Back to top', ru: 'Наверх' })"
          [sx]="{ position: 'absolute', bottom: 16, right: 24 }"
          (click)="box.scrollTo({ top: 0, behavior: 'smooth' })"
          >↑</mui-fab
        >
      </mui-zoom>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarBackToTopDemo {
  protected readonly t = t;
  protected readonly shown = signal(false);
}
