import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiLineChart } from './line-chart';

const series = [{ id: 'visits', data: [2, 5, 3] }];
const xAxis = [{ data: [1, 2, 3] }];

describeWrapperContract({
  wrapper: MuiLineChart,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series, xAxis, width: 300, height: 200 },
  inputs: {
    series: [series, [{ id: 'visits', data: [1, 1, 1], area: true }]],
    grid: [{ horizontal: true }, { vertical: true }],
    hideLegend: [true, false],
  },
});

describe('MuiLineChart', () => {
  it('draws a line per series and an area for area series', async () => {
    const { host, setInput } = await renderWrapper(MuiLineChart, {
      inputs: { series, xAxis, width: 300, height: 200 },
    });
    expect(host.querySelectorAll('path.MuiLineChart-line')).toHaveLength(1);
    expect(host.querySelector('.MuiLineChart-area')).toBeNull();

    await setInput('series', [{ ...series[0], area: true }]);

    expect(host.querySelectorAll('.MuiLineChart-area')).toHaveLength(1);
  });
});
