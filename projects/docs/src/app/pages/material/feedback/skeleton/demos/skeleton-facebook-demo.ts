import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiAvatar,
  MuiBox,
  MuiFormControlLabel,
  MuiSkeleton,
  MuiSwitch,
  MuiTypography,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-skeleton-facebook-demo',
  imports: [MuiAvatar, MuiBox, MuiFormControlLabel, MuiSkeleton, MuiSwitch, MuiTypography],
  template: `
    <mui-form-control-label [label]="t({ en: 'Loading', ru: 'Загрузка' })">
      <mui-switch [(checked)]="loading" />
    </mui-form-control-label>
    <mui-box [sx]="{ width: 300, pt: 1 }">
      <mui-box [sx]="{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }">
        @if (loading()) {
          <mui-skeleton variant="circular" [width]="40" [height]="40" />
          <mui-box [sx]="{ flex: 1 }">
            <mui-skeleton variant="text" width="80%" />
            <mui-skeleton variant="text" width="40%" />
          </mui-box>
        } @else {
          <mui-avatar>R</mui-avatar>
          <mui-box>
            <mui-typography variant="subtitle2">{{
              t({ en: 'Ts Chan', ru: 'Анна Волкова' })
            }}</mui-typography>
            <mui-typography variant="caption" color="text.secondary"
              >5 {{ t({ en: 'hours ago', ru: 'часов назад' }) }}</mui-typography
            >
          </mui-box>
        }
      </mui-box>
      @if (loading()) {
        <mui-skeleton variant="rectangular" [height]="120" />
      } @else {
        <mui-box [sx]="{ height: 120, bgcolor: 'primary.light', borderRadius: 1 }" />
      }
    </mui-box>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonFacebookDemo {
  protected readonly t = t;
  protected readonly loading = signal(true);
}
