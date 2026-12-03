import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiBox, MuiCollapse, MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-transitions-collapse-horizontal-demo',
  imports: [MuiBox, MuiCollapse, MuiFormControlLabel, MuiSwitch],
  template: `
    <mui-form-control-label [label]="t({ en: 'Show', ru: 'Показать' })">
      <mui-switch [(checked)]="show" />
    </mui-form-control-label>
    <div class="stage">
      <mui-collapse orientation="horizontal" [in]="show()">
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
          {{ t({ en: 'Horizontal', ru: 'По ширине' }) }}
        </mui-box>
      </mui-collapse>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .stage {
      display: flex;
      min-height: 120px;
      padding-top: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransitionsCollapseHorizontalDemo {
  protected readonly t = t;
  protected readonly show = signal(true);
}
