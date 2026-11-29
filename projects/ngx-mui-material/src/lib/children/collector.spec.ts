import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChildren,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectReactComponent } from 'ngx-react-interop';
import { flush, settle } from '../../../test/act';
import {
  ɵcollectableChild,
  ɵcreateCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from './collector';
import { StepView, StepsView } from '../../../test/steps-view';

const STEPS = ɵcreateCollector('steps');

@Component({
  selector: 'test-step',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Step {
  readonly label = input<string>();
  readonly picked = output<number>();
  readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly child = ɵcollectableChild(STEPS, StepView, {
    outputs: { picked: { prop: 'onPick', map: (index: number) => index } },
    exclude: ['content'],
  });
}

@Component({
  selector: 'test-steps',
  template: '',
  host: { style: 'display: contents' },
  providers: [ɵprovideCollector(STEPS)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Steps {
  readonly active = model(0);
  readonly steps = contentChildren(Step);
  readonly react = injectReactComponent(StepsView, {
    exclude: ['steps'],
    props: () => ({
      children: ɵrenderCollected(
        this.steps().map((step) => ({ ...step.child, content: step.content })),
      ),
    }),
  });
}

@Component({
  imports: [Steps, Step],
  template: `
    <test-steps [active]="active()">
      @for (label of labels(); track label) {
        <test-step [label]="label" (picked)="active.set($event)"
          ><em>{{ label }} body</em></test-step
        >
      }
    </test-steps>
    <section id="alone"><test-step label="alone" /></section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly labels = signal(['a', 'b', 'c']);
  readonly active = signal(0);
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  await settle(4);
  const el = fixture.nativeElement as HTMLElement;
  return { host: fixture.componentInstance, el, items: () => [...el.querySelectorAll('ol > li')] };
}

describe('collected children', () => {
  it('are rendered by the parent, as direct children the React parent can clone', async () => {
    const { items } = await render();
    expect(items().map((li) => li.querySelector('button')?.textContent)).toEqual([
      '0:a',
      '1:b',
      '2:c',
    ]);
    expect(items().map((li) => li.getAttribute('data-active'))).toEqual(['true', 'false', 'false']);
  });

  it('render their projected content inside the element the parent creates', async () => {
    const { items } = await render();
    expect(items()[1]?.querySelector('em')?.textContent).toBe('b body');
  });

  it('emit their outputs', async () => {
    const { el, host, items } = await render();
    (el.querySelectorAll('ol button')[2] as HTMLButtonElement).click();
    await flush();
    expect(host.active()).toBe(2);
    expect(items()[2]?.getAttribute('data-active')).toBe('true');
  });

  it('follow @for', async () => {
    const { host, items } = await render();
    host.labels.set(['c', 'd']);
    await settle(4);
    expect(items().map((li) => li.querySelector('button')?.textContent)).toEqual(['0:c', '1:d']);
  });

  it('mount themselves when there is no collecting parent', async () => {
    const { el } = await render();
    expect(el.querySelector('#alone li button')?.textContent).toBe(':alone');
  });
});

describe('ɵrenderCollected', () => {
  it('renders children without a content template with no children', () => {
    const [element] = ɵrenderCollected([{ component: StepView, props: signal({ label: 'x' }) }]);
    expect(element?.props).toEqual({ label: 'x', children: undefined });
  });
});
