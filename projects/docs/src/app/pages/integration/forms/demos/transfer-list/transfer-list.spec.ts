import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { TransferList } from './transfer-list';

const OPTIONS = ['Angular', 'React', 'Vue'];

@Component({
  imports: [TransferList, ReactiveFormsModule],
  template: `<docs-transfer-list [options]="options" [formControl]="control" />`,
})
class ReactiveHost {
  readonly options = OPTIONS;
  readonly control = new FormControl<string[]>(['React'], { nonNullable: true });
}

@Component({
  imports: [TransferList, FormField],
  template: `<docs-transfer-list [options]="options" [formField]="f.picked" />`,
})
class SignalHost {
  readonly options = OPTIONS;
  readonly model = signal({ picked: ['Vue'] });
  readonly f = form(this.model);
}

const items = (el: HTMLElement, side: 'available' | 'chosen') =>
  Array.from(el.querySelectorAll<HTMLElement>(`[data-list="${side}"] button`));

describe('TransferList as a form control', () => {
  async function render<T>(host: new () => T) {
    TestBed.configureTestingModule({ providers: [provideMui()] });
    const fixture = TestBed.createComponent(host);
    await fixture.whenStable();
    await flushReact();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the value on the chosen side (Reactive Forms)', async () => {
    const { el } = await render(ReactiveHost);
    expect(items(el, 'chosen').map((b) => b.textContent?.trim())).toEqual(['React']);
    expect(items(el, 'available').map((b) => b.textContent?.trim())).toEqual(['Angular', 'Vue']);
  });

  it('moves an item to the value and back, and reports it to the form', async () => {
    const { fixture, el } = await render(ReactiveHost);
    items(el, 'available')[0]!.click();
    await flushReact();
    expect(fixture.componentInstance.control.value).toEqual(['React', 'Angular']);
    items(el, 'chosen')[0]!.click();
    await flushReact();
    expect(fixture.componentInstance.control.value).toEqual(['Angular']);
  });

  it('follows the form: setValue, disable and touch', async () => {
    const { fixture, el } = await render(ReactiveHost);
    const control = fixture.componentInstance.control;
    control.setValue(['Vue']);
    await fixture.whenStable();
    await flushReact();
    expect(items(el, 'chosen').map((b) => b.textContent?.trim())).toEqual(['Vue']);
    control.disable();
    await fixture.whenStable();
    await flushReact();
    expect(items(el, 'available').every((b) => b.hasAttribute('disabled'))).toBe(true);
    control.enable();
    await fixture.whenStable();
    items(el, 'available')[0]!.click();
    expect(control.touched).toBe(true);
  });

  it('works with Signal Forms', async () => {
    const { fixture, el } = await render(SignalHost);
    expect(items(el, 'chosen')).toHaveLength(1);
    items(el, 'available')[0]!.click();
    await flushReact();
    expect(fixture.componentInstance.model().picked).toEqual(['Vue', 'Angular']);
  });
});
