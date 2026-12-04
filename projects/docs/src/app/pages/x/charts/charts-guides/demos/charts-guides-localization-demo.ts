import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiBarChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';
import { MONTHS } from '../../sample';

@Component({
  selector: 'docs-charts-guides-localization-demo',
  imports: [MuiBarChart],
  template: `<mui-bar-chart
    [xAxis]="xAxis"
    [series]="[]"
    [localeText]="localeText"
    [height]="220"
  />`,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsGuidesLocalizationDemo {
  protected readonly xAxis = [{ scaleType: 'band' as const, data: MONTHS }];
  protected readonly localeText = {
    noData: t({ en: 'Nothing to show yet', ru: 'Пока нечего показывать' }),
  };
}
