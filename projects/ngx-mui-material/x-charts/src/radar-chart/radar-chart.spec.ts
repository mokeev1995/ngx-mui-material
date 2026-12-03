import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiRadarChart } from './radar-chart';

const series = [{ id: 'skills', label: 'Skills', data: [3, 5, 4] }];
const radar = { max: 5, metrics: ['Speed', 'Power', 'Range'] };

describeWrapperContract({
  wrapper: MuiRadarChart,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { series, radar, width: 300, height: 300 },
  inputs: {
    series: [series, [...series, { id: 'other', label: 'Other', data: [1, 2, 3] }]],
    shape: ['sharp', 'circular'],
    hideLegend: [true, false],
  },
});

describe('MuiRadarChart', () => {
  it('draws an area per series, with a mark and a grid spoke per metric', async () => {
    const { host } = await renderWrapper(MuiRadarChart, {
      inputs: { series, radar, width: 300, height: 300 },
    });
    expect(host.querySelectorAll('.MuiRadarChart-seriesArea')).toHaveLength(1);
    expect(host.querySelectorAll('.MuiRadarChart-seriesMark')).toHaveLength(3);
    expect(host.querySelectorAll('.MuiRadarChart-gridRadial')).toHaveLength(3);
  });
});
