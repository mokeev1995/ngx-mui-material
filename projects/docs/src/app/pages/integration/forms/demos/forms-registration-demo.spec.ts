import { TestBed } from '@angular/core/testing';
import { provideMui, withMuiFormErrors } from 'ngx-mui-material';
import { withDatePickers } from 'ngx-mui-material/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { flushReact } from 'ngx-react-interop/testing';
import { demoErrorMessages } from '../../../../forms-demo-config';
import { RegistrationSettings } from '../registration/registration-settings';
import { FormsRegistrationDemo } from './forms-registration-demo';

describe('FormsRegistrationDemo', () => {
  async function render() {
    TestBed.configureTestingModule({
      providers: [
        provideMui(
          withDatePickers({ dateAdapter: AdapterDayjs }),
          withMuiFormErrors({ messages: demoErrorMessages }),
        ),
      ],
    });
    const fixture = TestBed.createComponent(FormsRegistrationDemo);
    await fixture.whenStable();
    await flushReact();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the Signal Forms version first, under the control panel', async () => {
    const el = await render();
    expect(el.querySelector('docs-registration-panel')).not.toBeNull();
    expect(el.querySelector('docs-registration-signal-forms')).not.toBeNull();
    expect(el.querySelector('docs-registration-reactive-forms')).toBeNull();
  });

  it('switches the implementation from the control panel', async () => {
    const el = await render();
    const settings = TestBed.inject(RegistrationSettings);
    settings.implementation.set('reactive');
    await flushReact();
    expect(el.querySelector('docs-registration-reactive-forms')).not.toBeNull();
    settings.implementation.set('template');
    await flushReact();
    expect(el.querySelector('docs-registration-template-driven')).not.toBeNull();
    expect(el.querySelector('docs-registration-signal-forms')).toBeNull();
  });
});
