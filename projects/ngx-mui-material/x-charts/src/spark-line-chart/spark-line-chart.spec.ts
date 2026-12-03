import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiSparkLineChart } from './spark-line-chart';

const data = [1, 4, 2, 5];

describeWrapperContract({
  wrapper: MuiSparkLineChart,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { data, width: 120, height: 40 },
  inputs: {
    data: [data, [5, 4, 3]],
    plotType: ['line', 'bar'],
    area: [true, false],
  },
});

describe('MuiSparkLineChart', () => {
  it('draws a line, or a bar per value with plotType "bar"', async () => {
    const { host, setInput } = await renderWrapper(MuiSparkLineChart, {
      inputs: { data, width: 120, height: 40 },
    });
    expect(host.querySelectorAll('path.MuiLineChart-line')).toHaveLength(1);

    await setInput('plotType', 'bar');

    expect(host.querySelectorAll('.MuiBarChart-element')).toHaveLength(4);
  });
});
