import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderWrapper } from '../../../test/render';
import { MuiNoSsr } from './no-ssr';

describe('MuiNoSsr', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('renders its content in the browser', async () => {
    const { host } = await renderWrapper(MuiNoSsr, { content: 'Client only' });
    expect(host.textContent).toContain('Client only');
  });

  it('passes `defer` to MUI', async () => {
    const { instance, setInput } = await renderWrapper(MuiNoSsr, { content: 'Client only' });
    await setInput('defer', true);
    expect(instance.react.props()['defer']).toBe(true);
  });

  it('does not fail on the server platform', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const { host } = await renderWrapper(MuiNoSsr, { content: 'Client only' });
    expect(host.isConnected).toBe(true);
  });
});
