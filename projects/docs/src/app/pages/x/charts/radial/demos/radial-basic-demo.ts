import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiChartsRadialDataProvider,
  MuiChartsRadialGrid,
  MuiChartsRadiusAxis,
  MuiChartsRotationAxis,
  MuiChartsSurface,
} from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-radial-basic-demo',
  imports: [
    MuiChartsRadialDataProvider,
    MuiChartsSurface,
    MuiChartsRadialGrid,
    MuiChartsRotationAxis,
    MuiChartsRadiusAxis,
  ],
  template: `
    <mui-charts-radial-data-provider
      [series]="[]"
      [rotationAxis]="rotationAxis"
      [radiusAxis]="radiusAxis"
      [height]="320"
    >
      <mui-charts-surface>
        <mui-charts-radial-grid [rotation]="true" [radius]="true" />
        <mui-charts-rotation-axis />
        <mui-charts-radius-axis />
      </mui-charts-surface>
    </mui-charts-radial-data-provider>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RadialBasicDemo {
  protected readonly rotationAxis = [
    {
      scaleType: 'band' as const,
      data: t({
        en: ['North', 'East', 'South', 'West'],
        ru: ['Север', 'Восток', 'Юг', 'Запад'],
      }),
    },
  ];
  protected readonly radiusAxis = [{ min: 0, max: 10 }];
}
