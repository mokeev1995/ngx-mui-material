import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiFormControlLabel, MuiSwitch, MuiSlide } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-transitions-slide-demo',
  imports: [MuiBox, MuiFormControlLabel, MuiSwitch, MuiSlide],
  template: `
    <mui-form-control-label [label]="t({ en: 'Show', ru: 'Показать' })">
      <mui-switch [(checked)]="show" />
    </mui-form-control-label>
    <div class="stage">
      <mui-slide [in]="show()" direction="up">
        <mui-box
          [sx]="{
            width: 100,
            height: 100,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          {{ t({ en: 'Slide', ru: 'Сдвиг' }) }}
        </mui-box>
      </mui-slide>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .stage {
      min-height: 120px;
      padding-top: 8px;
      overflow: hidden;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransitionsSlideDemo {
  protected readonly t = t;
  protected readonly show = signal(true);
}
