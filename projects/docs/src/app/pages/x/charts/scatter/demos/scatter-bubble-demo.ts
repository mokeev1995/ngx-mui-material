import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiScatterChart } from 'ngx-mui-material/x-charts';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-scatter-bubble-demo',
  imports: [MuiScatterChart],
  template: `
    <mui-scatter-chart
      [series]="series"
      [zAxis]="zAxis"
      [xAxis]="xAxis"
      [yAxis]="yAxis"
      [height]="320"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScatterBubbleDemo {
  // Two more values per point: the population sets the size, the growth the color.
  protected readonly series = [
    {
      label: t({ en: 'Cities', ru: 'Города' }),
      sizeAxisId: 'population',
      colorAxisId: 'growth',
      data: [
        { id: 1, x: 12, y: 3.1, sizeValue: 12, colorValue: 2.5 },
        { id: 2, x: 28, y: 4.4, sizeValue: 4, colorValue: -0.5 },
        { id: 3, x: 41, y: 2.2, sizeValue: 8, colorValue: 1.2 },
        { id: 4, x: 55, y: 5.6, sizeValue: 2, colorValue: 3.4 },
        { id: 5, x: 73, y: 3.9, sizeValue: 6, colorValue: 0.1 },
      ],
    },
  ];
  protected readonly zAxis = [
    {
      id: 'population',
      sizeMap: { type: 'continuous' as const, min: 1, max: 12, size: [6, 24] as [number, number] },
    },
    {
      id: 'growth',
      colorMap: {
        type: 'continuous' as const,
        min: -1,
        max: 4,
        color: ['#1e88e5', '#e53935'] as [string, string],
      },
    },
  ];
  protected readonly xAxis = [{ label: t({ en: 'Green space, %', ru: 'Зелень, %' }) }];
  protected readonly yAxis = [{ label: t({ en: 'Rent index', ru: 'Индекс аренды' }) }];
}
