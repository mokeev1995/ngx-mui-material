import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiFormControlLabel, MuiSwitch, MuiFade } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-transitions-fade-demo',
  imports: [MuiBox, MuiFormControlLabel, MuiSwitch, MuiFade],
  template: `
    <mui-form-control-label [label]="t({ en: 'Show', ru: 'Показать' })">
      <mui-switch [(checked)]="show" />
    </mui-form-control-label>
    <div class="stage">
      <mui-fade [in]="show()">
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
          {{ t({ en: 'Fade', ru: 'Затухание' }) }}
        </mui-box>
      </mui-fade>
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
export class TransitionsFadeDemo {
  protected readonly t = t;
  protected readonly show = signal(true);
}
