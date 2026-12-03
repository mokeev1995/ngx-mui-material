import { renderWrapper } from '../../../test/render';
import { MuiCssBaseline } from './css-baseline';

describe('MuiCssBaseline', () => {
  it('passes `enableColorScheme` to MUI and renders no element', async () => {
    const { instance, host, setInput } = await renderWrapper(MuiCssBaseline);
    await setInput('enableColorScheme', true);
    expect(instance.react.props()['enableColorScheme']).toBe(true);
    await setInput('enableColorScheme', false);
    expect(instance.react.props()['enableColorScheme']).toBe(false);
    expect(host.children).toHaveLength(0);
  });
});
