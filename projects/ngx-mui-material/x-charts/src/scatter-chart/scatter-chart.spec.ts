import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiScatterChart } from './scatter-chart';

const series = [
  {
    id: 'points',
    data: [
      { id: 1, x: 1, y: 2 },
      { id: 2, x: 3, y: 1 },
      { id: 3, x: 2, y: 4 },
    ],
  },
];

describeWrapperContract({
  wrapper: MuiScatterChart,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series, width: 300, height: 200 },
  inputs: {
    series: [series, [{ ...series[0], markerSize: 8 }]],
    grid: [{ horizontal: true }, { vertical: true }],
  },
});

describe('MuiScatterChart', () => {
  it('draws a marker per point', async () => {
    const { host } = await renderWrapper(MuiScatterChart, {
      inputs: { series, width: 300, height: 200 },
    });
    expect(host.querySelectorAll('.MuiScatterChart-marker')).toHaveLength(3);
  });
});
