import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiSkeleton, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-skeleton-children-demo',
  imports: [MuiButton, MuiSkeleton, MuiTypography],
  template: `
    <mui-button variant="outlined" (click)="loading.update((value) => !value)">
      {{
        loading()
          ? t({ en: 'Finish loading', ru: 'Закончить загрузку' })
          : t({ en: 'Load again', ru: 'Загрузить снова' })
      }}
    </mui-button>
    @if (loading()) {
      <mui-skeleton variant="text" [width]="260">
        <mui-typography variant="h4">{{
          t({ en: 'Account settings', ru: 'Настройки аккаунта' })
        }}</mui-typography>
      </mui-skeleton>
    } @else {
      <mui-typography variant="h4">{{
        t({ en: 'Account settings', ru: 'Настройки аккаунта' })
      }}</mui-typography>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
      align-items: flex-start;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonChildrenDemo {
  protected readonly t = t;
  protected readonly loading = signal(true);
}
