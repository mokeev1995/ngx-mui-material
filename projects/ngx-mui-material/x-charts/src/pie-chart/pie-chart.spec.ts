import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiPieChart } from './pie-chart';

const series = [
  {
    id: 'share',
    data: [
      { id: 'a', value: 10, label: 'Apples' },
      { id: 'b', value: 30, label: 'Pears' },
    ],
  },
];

describeWrapperContract({
  wrapper: MuiPieChart,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series, width: 200, height: 200 },
  inputs: {
    series: [series, [{ ...series[0], innerRadius: 40 }]],
    hideLegend: [true, false],
  },
});

describe('MuiPieChart', () => {
  it('draws an arc per value and labels them in the legend', async () => {
    const { host } = await renderWrapper(MuiPieChart, {
      inputs: { series, width: 200, height: 200 },
    });
    expect(host.querySelectorAll('.MuiPieChart-arc')).toHaveLength(2);
    expect(host.querySelector('.MuiChartsLegend-root')?.textContent).toContain('Pears');
  });
});
