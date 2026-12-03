import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiChartsRadialGrid } from '../charts-radial-grid/charts-radial-grid';
import { MuiChartsRadiusAxis } from '../charts-radius-axis/charts-radius-axis';
import { MuiChartsRotationAxis } from '../charts-rotation-axis/charts-rotation-axis';
import { MuiChartsSurface } from '../charts-surface/charts-surface';
import { MuiChartsRadialDataProvider } from './charts-radial-data-provider';

@Component({
  imports: [
    MuiChartsRadialDataProvider,
    MuiChartsSurface,
    MuiChartsRotationAxis,
    MuiChartsRadiusAxis,
    MuiChartsRadialGrid,
  ],
  template: `
    <mui-charts-radial-data-provider
      [series]="[]"
      [rotationAxis]="rotationAxis"
      [radiusAxis]="radiusAxis"
      [width]="300"
      [height]="300"
    >
      <mui-charts-surface>
        <mui-charts-radial-grid [rotation]="true" [radius]="true" />
        <mui-charts-rotation-axis />
        <mui-charts-radius-axis />
      </mui-charts-surface>
    </mui-charts-radial-data-provider>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Radial {
  readonly rotationAxis = [{ scaleType: 'band' as const, data: ['N', 'E', 'S', 'W'] }];
  readonly radiusAxis = [{ min: 0, max: 10 }];
}

describe('MuiChartsRadialDataProvider', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('draws the radial axes and grid placed in its surface', async () => {
    const { el } = await renderHost(Radial);
    await settle();
    const svg = el.querySelector('svg')!;
    expect(svg.querySelector('.MuiChartsRadialGrid-root')).not.toBeNull();
    expect(svg.querySelector('.MuiChartsRadialAxis-rotation')).not.toBeNull();
    expect(svg.querySelector('.MuiChartsRadialAxis-radius')).not.toBeNull();
  });
});
