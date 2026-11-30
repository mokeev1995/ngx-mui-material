import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  Directive,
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
  ɵCollector,
  ɵcreateCollector,
  ɵinjectCollector,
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
    content: () => this.content(),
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
  private readonly collector = ɵinjectCollector(STEPS);
  readonly react = injectReactComponent(StepsView, {
    exclude: ['steps'],
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.steps().map((step) => step.child),
      ),
    }),
  });
}

@Component({
  selector: 'test-wrapped-step',
  imports: [Step],
  template: '<test-step label="wrapped" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WrappedStep {}

@Component({
  imports: [Steps, Step, WrappedStep],
  template: `
    <test-steps [active]="active()">
      @for (label of labels(); track label) {
        <test-step [label]="label" (picked)="active.set($event)"
          ><em>{{ label }} body</em></test-step
        >
      }
      @if (wrapped()) {
        <test-wrapped-step />
      }
    </test-steps>
    <section id="alone">
      <test-step label="alone"><em>alone body</em></test-step>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly labels = signal(['a', 'b', 'c']);
  readonly active = signal(0);
  readonly wrapped = signal(false);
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

  it('render their projected content when they mount themselves', async () => {
    const { el } = await render();
    expect(el.querySelector('#alone li em')?.textContent).toBe('alone body');
  });
});

describe('collected children: identity and nesting', () => {
  it('keep their React element (and its state) when an earlier child is removed', async () => {
    const { host, items } = await render();
    const second = items()[1];
    host.labels.set(['b', 'c']);
    await settle(4);
    expect(items()[0]).toBe(second);
  });

  it('inside another component are rendered after the direct children', async () => {
    const { host, items } = await render();
    host.wrapped.set(true);
    await settle(4);
    expect(items().map((li) => li.querySelector('button')?.textContent)).toEqual([
      '0:a',
      '1:b',
      '2:c',
      '3:wrapped',
    ]);
  });
});

describe('ɵrenderCollected children prop', () => {
  it('keeps the children a child sets in its props when it has no content template', () => {
    const collector = new ɵCollector();
    collector.add({ key: 'k', component: StepView, props: signal({ children: 'own' } as never) });
    const [element] = ɵrenderCollected(collector);
    expect(element?.props).toEqual({ children: 'own' });
  });
});

let created = 0;

@Directive({ selector: 'test-counted' })
class Counted {
  constructor() {
    created++;
  }
}

@Component({
  selector: 'test-boundary-step',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  providers: [{ provide: STEPS, useValue: null }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class BoundaryStep {
  readonly content = viewChild.required<TemplateRef<unknown>>('content');
  readonly child = ɵcollectableChild(STEPS, StepView, { content: () => this.content() });
}

@Component({
  imports: [Steps, Step, BoundaryStep, Counted],
  template: `
    <test-steps>
      <test-boundary-step label="outer">
        <test-step label="inner"><test-counted /></test-step>
      </test-boundary-step>
    </test-steps>
    <test-steps
      ><test-step label="plain"><test-counted /></test-step
    ></test-steps>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Boundary {}

describe('collected children: content and boundaries', () => {
  it('render their content once, without a probe view, unless they ask to look at it', async () => {
    created = 0;
    TestBed.createComponent(Boundary);
    await settle(4);
    // One per `test-counted` in the template: no extra copies made to look at the content.
    expect(created).toBe(2);
  });

  it('can shield what they contain from the collector of their parent (skipSelf)', async () => {
    const fixture = TestBed.createComponent(Boundary);
    await settle(4);
    const el = fixture.nativeElement as HTMLElement;
    // The boundary step is collected by `test-steps`; the step inside it mounts itself, in its content.
    // The outer parent renders only the boundary step; the inner step mounts itself inside it.
    const outer = el.querySelector('test-steps');
    expect(outer?.querySelectorAll('ol > li').length).toBe(1);
    expect(outer?.querySelector('ol > li')?.querySelector('test-step')?.textContent).toContain(
      'inner',
    );
  });
});

@Component({
  imports: [Steps, Step],
  template: `
    <test-steps>
      <test-step label="a" (click)="clicks.set(clicks() + 1)">a</test-step>
    </test-steps>
    <test-step id="alone" label="b" (click)="clicks.set(clicks() + 10)">b</test-step>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Clickable {
  readonly clicks = signal(0);
}

describe('collected children: native events', () => {
  it('forward a click on the element the parent renders to (click) on the child, once', async () => {
    const fixture = TestBed.createComponent(Clickable);
    await settle(4);
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLElement>('ol > li')!.click();
    expect(fixture.componentInstance.clicks()).toBe(1);
  });

  it('are not forwarded when the child mounts itself: its own host gets the click', async () => {
    const fixture = TestBed.createComponent(Clickable);
    await settle(4);
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLElement>('#alone li')!.click();
    expect(fixture.componentInstance.clicks()).toBe(10);
  });
});
