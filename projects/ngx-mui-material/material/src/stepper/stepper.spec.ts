import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiStep } from '../step/step';
import { MuiStepButton } from '../step-button/step-button';
import { MuiStepConnector } from '../step-connector/step-connector';
import { MuiStepContent } from '../step-content/step-content';
import { MuiStepLabel } from '../step-label/step-label';
import { MuiStepper } from './stepper';

describeWrapperContract({
  wrapper: MuiStepper,
  root: '.MuiStepper-root',
  inputs: {
    activeStep: [0, 1],
    alternativeLabel: [true, false],
    orientation: ['horizontal', 'vertical'],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiStepper, MuiStep, MuiStepLabel, MuiStepButton, MuiStepContent, MuiStepConnector],
  template: `<mui-stepper [activeStep]="active()" [orientation]="orientation()" [nonLinear]="true">
    <mui-step>
      <mui-step-label>Select</mui-step-label>
      <mui-step-content><p class="detail">Pick a campaign</p></mui-step-content>
    </mui-step>
    <mui-step>
      <mui-step-label [optional]="'Optional'">Create</mui-step-label>
    </mui-step>
    <mui-step [completed]="true">
      <mui-step-button (click)="clicks.push('third')">Done</mui-step-button>
    </mui-step>
  </mui-stepper>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly active = signal(1);
  readonly orientation = signal<'horizontal' | 'vertical'>('horizontal');
  readonly clicks: string[] = [];
}

const steps = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('.MuiStep-root')];

describe('MuiStepper', () => {
  it('renders steps in order with their labels, connectors between them', async () => {
    const { el } = await renderHost(Host);
    expect(steps(el)).toHaveLength(3);
    expect(el.querySelectorAll('.MuiStepLabel-label').length).toBe(3);
    expect(el.querySelectorAll('.MuiStepConnector-root')).toHaveLength(2);
    expect(el.querySelector('.Mui-completed')).not.toBeNull();
  });

  it('marks the active step and the ones before it completed', async () => {
    const { el, host } = await renderHost(Host);
    expect(el.querySelectorAll('.MuiStepLabel-label.Mui-active')).toHaveLength(1);
    expect(el.querySelectorAll('.MuiStepLabel-label.Mui-completed').length).toBeGreaterThanOrEqual(
      1,
    );
    host.active.set(0);
    await flush();
    expect(el.querySelector('.MuiStepLabel-label.Mui-active')?.textContent).toBe('Select');
  });

  it('shows the optional text of a label', async () => {
    const { el } = await renderHost(Host);
    expect(
      el.querySelector('.MuiStepLabel-labelContainer')?.parentElement?.textContent,
    ).toBeTruthy();
    expect(el.textContent).toContain('Optional');
  });

  it('renders step content of a vertical stepper for the active step', async () => {
    const { el, host } = await renderHost(Host);
    host.orientation.set('vertical');
    host.active.set(0);
    await flush();
    await vi.waitFor(() => expect(el.querySelector('.MuiStepContent-root .detail')).not.toBeNull());
  });

  it('passes a click on a step button to its (click) and makes the stepper a tab list', async () => {
    const { el, host } = await renderHost(Host);
    el.querySelector<HTMLElement>('.MuiStepButton-root')!.click();
    expect(host.clicks).toEqual(['third']);
    expect(el.querySelector('[role="tablist"]')).not.toBeNull();
  });
});
