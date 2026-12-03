import { renderWrapper } from '../../../test/render';
import { MuiGlobalStyles } from './global-styles';

describe('MuiGlobalStyles', () => {
  it('passes `styles` to MUI and renders no element', async () => {
    const { instance, host, setInput } = await renderWrapper(MuiGlobalStyles);
    await setInput('styles', { body: { margin: 0 } });
    expect(instance.react.props()['styles']).toEqual({ body: { margin: 0 } });
    await setInput('styles', { body: { margin: 8 } });
    expect(instance.react.props()['styles']).toEqual({ body: { margin: 8 } });
    expect(host.children).toHaveLength(0);
  });
});
