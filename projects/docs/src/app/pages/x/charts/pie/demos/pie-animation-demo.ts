import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiButton, MuiFormControlLabel, MuiSwitch } from 'ngx-mui-material/material';
import { MuiPieChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { seeded, shuffle } from '../../sample';

@Component({
  selector: 'docs-pie-animation-demo',
  imports: [MuiButton, MuiFormControlLabel, MuiSwitch, MuiPieChart],
  template: `
    <div class="controls">
      <mui-button variant="outlined" (click)="reshuffle()">{{ labels.shuffle }}</mui-button>
      <mui-form-control-label [label]="labels.skip"
        ><mui-switch [(checked)]="skip"
      /></mui-form-control-label>
    </div>
    <mui-pie-chart [series]="series()" [skipAnimation]="skip()" [height]="240" />
  `,
  styles: `
    .controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 16px;
    }
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PieAnimationDemo {
  protected readonly labels = {
    shuffle: t({ en: 'New data', ru: 'Новые данные' }),
    skip: t({ en: 'Skip animation', ru: 'Без анимации' }),
  };
  private readonly random = seeded(7);
  protected readonly skip = signal(false);
  protected readonly data = [
    { id: 'web', value: 45, label: t({ en: 'Web', ru: 'Сайт' }) },
    { id: 'mobile', value: 30, label: t({ en: 'Mobile', ru: 'Приложение' }) },
    { id: 'store', value: 15, label: t({ en: 'Store', ru: 'Магазин' }) },
    { id: 'phone', value: 10, label: t({ en: 'Phone', ru: 'Телефон' }) },
  ];
  private readonly values = signal([45, 30, 15, 10]);
  protected readonly series = computed(() => [
    { data: this.data.map((item, index) => ({ ...item, value: this.values()[index] ?? 0 })) },
  ]);

  protected reshuffle(): void {
    this.values.set(shuffle(this.values(), this.random));
  }
}
