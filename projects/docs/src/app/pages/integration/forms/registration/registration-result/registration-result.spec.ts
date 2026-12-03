import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { RegistrationResult, type SubmitState } from './registration-result';

@Component({
  imports: [RegistrationResult],
  template: `<docs-registration-result
    [state]="state()"
    (retry)="retries.update((n) => n + 1)"
    (again)="repeats.update((n) => n + 1)"
    (focusField)="focused.set($event)"
  />`,
})
class Host {
  readonly state = signal<SubmitState>({ kind: 'idle' });
  readonly retries = signal(0);
  readonly repeats = signal(0);
  readonly focused = signal('');
}

describe('RegistrationResult', () => {
  async function render(state: SubmitState) {
    TestBed.configureTestingModule({ providers: [provideMui()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.state.set(state);
    await fixture.whenStable();
    await flushReact();
    return { host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
  }

  it('shows nothing when idle', async () => {
    const { el } = await render({ kind: 'idle' });
    expect(el.querySelector('[role="alert"], [role="progressbar"], pre')).toBeNull();
  });

  it('shows a progress bar while submitting', async () => {
    const { el } = await render({ kind: 'submitting' });
    expect(el.querySelector('[role="progressbar"]')).not.toBeNull();
  });

  it('shows the data and offers to register another on success', async () => {
    const { el, host } = await render({ kind: 'success', data: { name: 'Ann' } });
    expect(el.querySelector('pre')?.textContent).toContain('"name": "Ann"');
    el.querySelector<HTMLElement>('[data-again]')!.click();
    expect(host.repeats()).toBe(1);
  });

  it('lists server errors as links that ask to focus the field', async () => {
    const { el, host } = await render({
      kind: 'serverError',
      formError: 'Not accepted',
      fieldErrors: { email: 'Taken', city: 'Unknown' },
    });
    expect(el.textContent).toContain('Not accepted');
    const links = el.querySelectorAll<HTMLAnchorElement>('a[data-field]');
    expect(links).toHaveLength(2);
    links[1]!.click();
    expect(host.focused()).toBe('city');
  });

  it('offers to retry after a network error', async () => {
    const { el, host } = await render({ kind: 'networkError' });
    el.querySelector<HTMLElement>('[data-retry]')!.click();
    expect(host.retries()).toBe(1);
  });

  it('shows the summary of the invalid fields of an empty submit', async () => {
    const { el, host } = await render({
      kind: 'invalid',
      errors: [{ name: 'name', message: 'Required' }],
    });
    el.querySelector<HTMLAnchorElement>('a[data-field]')!.click();
    expect(host.focused()).toBe('name');
  });
});
