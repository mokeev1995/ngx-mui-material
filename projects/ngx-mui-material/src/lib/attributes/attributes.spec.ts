import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import Button, { type ButtonProps } from '@mui/material/Button';
import { injectReactComponent } from 'ngx-react-interop';
import { flush, settle } from '../../../test/act';
import {
  MUI_DOM_ATTRIBUTES,
  MUI_MANUAL_DOM_ATTRIBUTES,
  MuiDomAttributes,
} from './mui-dom-attributes';
import { MuiProps } from './mui-props';

@Component({
  selector: 'test-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestButton {
  readonly variant = input<ButtonProps['variant']>();
  readonly react = injectReactComponent(Button);
}

@Component({
  imports: [TestButton, MuiProps],
  template: `
    <test-button
      id="save"
      title="Save the file"
      tabindex="3"
      role="link"
      data-testid="save-button"
      aria-describedby="hint"
      [aria-label]="label()"
      [variant]="variant()"
      [muiProps]="extra()"
      >Save</test-button
    >
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly label = signal('Save now');
  readonly variant = signal<ButtonProps['variant']>('contained');
  readonly extra = signal<Record<string, unknown>>({ 'data-extra': 'yes' });
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  await settle();
  const el = fixture.nativeElement as HTMLElement;
  return {
    host: fixture.componentInstance,
    hostEl: el.querySelector('test-button') as HTMLElement,
    button: () => el.querySelector('button') as HTMLButtonElement,
    el,
  };
}

const moved = ['id', 'title', 'tabindex', 'role', 'data-testid', 'aria-describedby', 'aria-label'];

describe('MUI_DOM_ATTRIBUTES', () => {
  it('passes DOM attributes to the MUI element', async () => {
    const { button } = await render();
    expect(button().id).toBe('save');
    expect(button().title).toBe('Save the file');
    expect(button().tabIndex).toBe(3);
    expect(button().getAttribute('role')).toBe('link');
    expect(button().getAttribute('data-testid')).toBe('save-button');
    expect(button().getAttribute('aria-describedby')).toBe('hint');
    expect(button().getAttribute('aria-label')).toBe('Save now');
  });

  it('removes them from the host element, so ids are not duplicated', async () => {
    const { hostEl, el } = await render();
    for (const name of moved) expect(hostEl.hasAttribute(name)).toBe(false);
    expect(el.querySelectorAll('#save')).toHaveLength(1);
  });

  it('updates bound attributes in place', async () => {
    const { host, button } = await render();
    const before = button();
    host.label.set('Save later');
    await flush();
    expect(button().getAttribute('aria-label')).toBe('Save later');
    expect(button()).toBe(before);
  });
});

describe('MuiProps', () => {
  it('passes any prop to the React component and follows changes', async () => {
    const { host, button } = await render();
    expect(button().getAttribute('data-extra')).toBe('yes');

    host.extra.set({ 'data-extra': 'no', style: { marginTop: '7px' } });
    await flush();

    expect(button().getAttribute('data-extra')).toBe('no');
    expect(button().style.marginTop).toBe('7px');
  });

  it('wins over props mapped from inputs', async () => {
    const { host, button } = await render();
    host.extra.set({ variant: 'outlined' });
    await flush();
    expect(button().className).toContain('MuiButton-outlined');
  });
});

@Component({
  selector: 'test-manual-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ManualButton {
  readonly dom = inject(MuiDomAttributes);
  readonly react = injectReactComponent(Button, {
    props: () => ({ title: this.dom.attributes()['aria-label'] }),
  });
}

@Component({
  imports: [ManualButton],
  template: '<test-manual-button aria-label="Manual">Go</test-manual-button>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ManualHost {}

@Component({
  imports: [ManualButton, TestButton],
  template: `<test-manual-button
    ><test-button aria-label="Nested">Inner</test-button></test-manual-button
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NestedInManualHost {}

describe('MUI_MANUAL_DOM_ATTRIBUTES', () => {
  it('does not stop a wrapper nested in the manual one from contributing its own attributes', async () => {
    const fixture = TestBed.createComponent(NestedInManualHost);
    await settle();
    const inner = (fixture.nativeElement as HTMLElement).querySelector('test-button button')!;
    expect(inner.getAttribute('aria-label')).toBe('Nested');
  });

  it('lets the wrapper place the attributes itself', async () => {
    const fixture = TestBed.createComponent(ManualHost);
    await settle();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.hasAttribute('aria-label')).toBe(false);
    expect(button.title).toBe('Manual');
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('test-manual-button')!
        .hasAttribute('aria-label'),
    ).toBe(false);
  });
});

describe('MuiDomAttributes tabindex', () => {
  @Component({
    imports: [TestButton],
    template: '<test-button tabindex>Go</test-button>',
    changeDetection: ChangeDetectionStrategy.OnPush,
  })
  class EmptyTabIndex {}

  it('ignores an empty tabindex attribute', async () => {
    const fixture = TestBed.createComponent(EmptyTabIndex);
    await settle();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.getAttribute('tabindex')).toBe('0');
  });
});
