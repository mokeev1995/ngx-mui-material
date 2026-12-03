import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiGauge } from './gauge';

describeWrapperContract({
  wrapper: MuiGauge,
  root: '.MuiGauge-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { value: 40, width: 120, height: 120 },
  inputs: {
    value: [40, 75],
    startAngle: [-90, -110],
    innerRadius: ['70%', '80%'],
  },
});

describe('MuiGauge', () => {
  it('draws the arcs and the value as text', async () => {
    const { host } = await renderWrapper(MuiGauge, {
      inputs: { value: 40, width: 120, height: 120 },
    });
    expect(host.querySelector('.MuiGauge-referenceArc')).not.toBeNull();
    expect(host.querySelector('.MuiGauge-valueArc')).not.toBeNull();
    expect(host.querySelector('.MuiGauge-valueText')?.textContent).toBe('40');
  });

  it('formats the text with a [text] function', async () => {
    const { host } = await renderWrapper(MuiGauge, {
      inputs: {
        value: 40,
        valueMax: 50,
        width: 120,
        height: 120,
        text: ({ value, valueMax }: { value: number | null; valueMax: number }) =>
          `${value} / ${valueMax}`,
      },
    });
    expect(host.querySelector('.MuiGauge-valueText')?.textContent).toBe('40 / 50');
  });
});

describe('MuiGauge accessibility', () => {
  it('passes aria-label to the meter element', async () => {
    const rendered = await renderWrapper(MuiGauge, {
      inputs: { value: 40, width: 120, height: 120 },
    });
    await rendered.setInput('aria-label', 'Battery');
    const meter = rendered.host.querySelector('[role="meter"]')!;
    expect(meter.getAttribute('aria-label')).toBe('Battery');
    expect(meter.getAttribute('aria-valuenow')).toBe('40');
  });
});
