import { ChangeDetectionStrategy, Component, signal, type Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiGaugeReferenceArc } from '../gauge-reference-arc/gauge-reference-arc';
import { MuiGaugeValueArc } from '../gauge-value-arc/gauge-value-arc';
import { MuiGaugeValueText } from '../gauge-value-text/gauge-value-text';
import { MuiGaugeContainer } from './gauge-container';

describeWrapperContract({
  wrapper: MuiGaugeContainer,
  root: '.MuiChartsSurface-root',
  domTarget: '.MuiChartsSvgLayer-root',
  required: { value: 40, width: 120, height: 120 },
  inputs: {
    value: [40, 75],
    endAngle: [90, 110],
    cornerRadius: [0, '50%'],
  },
});

@Component({
  imports: [MuiGaugeContainer, MuiGaugeReferenceArc, MuiGaugeValueArc, MuiGaugeValueText],
  template: `
    <mui-gauge-container [value]="value()" [width]="120" [height]="120">
      <mui-gauge-reference-arc className="reference" />
      @if (showValue()) {
        <mui-gauge-value-arc />
      }
      <mui-gauge-value-text [text]="label()" />
    </mui-gauge-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Composed {
  readonly value = signal(30);
  readonly showValue = signal(true);
  readonly label = signal('Thirty');
}

const SVG = 'http://www.w3.org/2000/svg';

describe('MuiGaugeContainer', () => {
  it('renders its parts inside the SVG', async () => {
    const { el } = await renderHost(Composed);
    const svg = el.querySelector('svg')!;
    const reference = svg.querySelector('.MuiGauge-referenceArc')!;
    expect(reference.namespaceURI).toBe(SVG);
    expect(reference.classList).toContain('reference');
    expect(svg.querySelector('.MuiGauge-valueArc')?.namespaceURI).toBe(SVG);
    expect(svg.querySelector('.MuiGauge-valueText')?.textContent).toBe('Thirty');
  });

  it('adds, removes and updates parts in place', async () => {
    const { host, el, fixture } = await renderHost(Composed);
    const text = el.querySelector('.MuiGauge-valueText');

    host.showValue.set(false);
    host.label.set('Changed');
    fixture.detectChanges();
    await settle();

    expect(el.querySelector('.MuiGauge-valueArc')).toBeNull();
    expect(el.querySelector('.MuiGauge-valueText')).toBe(text);
    expect(text?.textContent).toBe('Changed');

    host.showValue.set(true);
    fixture.detectChanges();
    await settle();
    expect(el.querySelector('.MuiGauge-valueArc')).not.toBeNull();
  });

  it('explains that a part needs the container', async () => {
    const parts: Type<unknown>[] = [MuiGaugeReferenceArc, MuiGaugeValueArc, MuiGaugeValueText];
    for (const part of parts) {
      await expect(renderWrapper(part)).rejects.toThrow(/inside <mui-gauge-container>/);
      TestBed.resetTestingModule();
    }
  });
});
