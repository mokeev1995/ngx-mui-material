import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiFormControlLabel, MuiSwitch, MuiGrow } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-transitions-grow-demo',
  imports: [MuiBox, MuiFormControlLabel, MuiSwitch, MuiGrow],
  template: `
    <mui-form-control-label [label]="t({ en: 'Show', ru: 'Показать' })">
      <mui-switch [(checked)]="show" />
    </mui-form-control-label>
    <div class="stage">
      <mui-grow [in]="show()" [timeout]="1000">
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
          {{ t({ en: 'Grow', ru: 'Рост' }) }}
        </mui-box>
      </mui-grow>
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
export class TransitionsGrowDemo {
  protected readonly t = t;
  protected readonly show = signal(true);
}
