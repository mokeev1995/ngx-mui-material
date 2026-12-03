import { TestBed } from '@angular/core/testing';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { demoShowErrorsWhen } from '../../../../../forms-demo-config';
import { RegistrationSettings } from '../registration-settings';
import { RegistrationPanel } from './registration-panel';

describe('RegistrationPanel', () => {
  async function render() {
    TestBed.configureTestingModule({ providers: [provideMui()] });
    const fixture = TestBed.createComponent(RegistrationPanel);
    await fixture.whenStable();
    await flushReact();
    return fixture.nativeElement as HTMLElement;
  }
  const click = async (el: HTMLElement, id: string) => {
    const [group, value] = id.split('-') as [string, string];
    const index = ['implementation', 'variant', 'size', 'showWhen', 'outcome'].indexOf(group);
    const panel = el.querySelectorAll('.group')[index]!;
    panel.querySelector<HTMLElement>(`button[value="${value}"]`)!.click();
    await flushReact();
  };

  it('shows the five groups of settings', async () => {
    const el = await render();
    expect(el.querySelectorAll('.group')).toHaveLength(5);
  });

  it('writes the choices to the settings', async () => {
    const el = await render();
    const settings = TestBed.inject(RegistrationSettings);
    await click(el, 'variant-filled');
    await click(el, 'size-small');
    await click(el, 'outcome-networkError');
    await click(el, 'implementation-reactive');
    await click(el, 'showWhen-dirty');
    expect(settings.variant()).toBe('filled');
    expect(settings.size()).toBe('small');
    expect(settings.outcome()).toBe('networkError');
    expect(settings.implementation()).toBe('reactive');
    expect(demoShowErrorsWhen()).toBe('dirty');
    demoShowErrorsWhen.set('touched');
  });
});
