import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiFab, MuiZoom } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-floating-action-button-animation-demo',
  imports: [MuiButton, MuiFab, MuiZoom],
  template: `
    <mui-button variant="outlined" (click)="first.set(!first())">
      {{ t({ en: 'Swap', ru: 'Сменить' }) }}
    </mui-button>
    <div class="stage">
      <mui-zoom [in]="first()">
        <mui-fab color="primary" [aria-label]="t({ en: 'Add', ru: 'Добавить' })">+</mui-fab>
      </mui-zoom>
      <mui-zoom [in]="!first()">
        <mui-fab color="secondary" [aria-label]="t({ en: 'Edit', ru: 'Изменить' })">✎</mui-fab>
      </mui-zoom>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .stage {
      position: relative;
      height: 72px;
      margin-top: 8px;
    }
    .stage > * {
      position: absolute;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingActionButtonAnimationDemo {
  protected readonly t = t;
  protected readonly first = signal(true);
}
