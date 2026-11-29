import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { listOwnProps } = require('./props.cjs');

const byName = (props) => Object.fromEntries(props.map((prop) => [prop.name, prop]));

describe('listOwnProps', () => {
  it('lists the props MUI declares, without inherited DOM attributes', () => {
    const props = byName(listOwnProps({ module: '@mui/material/Button', type: 'ButtonProps' }));
    expect(props).toHaveProperty('variant');
    expect(props).toHaveProperty('startIcon');
    expect(props).toHaveProperty('loading');
    expect(props).not.toHaveProperty('onKeyDown');
    expect(props).not.toHaveProperty('onMouseEnter');
    expect(Object.keys(props).length).toBeLessThan(60);
  });

  it('describes callbacks with their parameter names', () => {
    const props = byName(listOwnProps({ module: '@mui/material/Slider', type: 'SliderProps' }));
    expect(props.onChange.callback.params).toEqual(['event', 'value', 'activeThumb']);
    expect(props.value.callback).toBeNull();
  });

  it('marks callbacks that React also declares as DOM event handlers', () => {
    const props = byName(
      listOwnProps({ module: '@mui/material/TextField', type: 'TextFieldProps' }),
    );
    expect(props.onBlur.domHandler).toBe(true);
    expect(props.onChange.domHandler).toBe(true);
    expect(props.label.domHandler).toBe(false);
  });

  it('keeps the type text for documentation and diagnostics', () => {
    const props = byName(listOwnProps({ module: '@mui/material/Dialog', type: 'DialogProps' }));
    expect(props.onClose.callback.params).toEqual(['event', 'reason']);
    expect(props.open.type).toBe('boolean');
  });

  it('works for generic MUI types', () => {
    const props = byName(
      listOwnProps({
        module: '@mui/material/Autocomplete',
        type: 'AutocompleteProps<unknown, boolean, boolean, boolean>',
      }),
    );
    expect(props.onInputChange.callback.params).toEqual(['event', 'value', 'reason']);
    expect(props).toHaveProperty('renderInput');
  });

  it('reports a type that does not exist', () => {
    expect(() => listOwnProps({ module: '@mui/material/Button', type: 'NopeProps' })).toThrow(
      /NopeProps/,
    );
  });
});
