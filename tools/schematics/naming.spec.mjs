import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { classifyProps, outputName } = require('./naming.cjs');
const { listOwnProps } = require('./props.cjs');

const classify = (module, type) => classifyProps(listOwnProps({ module, type }));
const names = (items) => items.map((item) => item.name);
const find = (items, name) => items.find((item) => item.name === name);

describe('outputName (PLAN §1.4)', () => {
  it('R4: onFooBar → fooBar', () => {
    expect(outputName('onInputChange')).toBe('inputChange');
    expect(outputName('onRowClick')).toBe('rowClick');
    expect(outputName('onDelete')).toBe('delete');
    expect(outputName('onAccept')).toBe('accept');
  });

  it.each([
    ['onClose', 'closed'],
    ['onOpen', 'opened'],
    ['onError', 'errored'],
    ['onSelect', 'selected'],
    ['onToggle', 'toggled'],
    ['onScroll', 'scrolled'],
  ])('R3: %s (a native DOM event name) → %s', (callback, output) => {
    expect(outputName(callback)).toBe(output);
  });

  it('R3: fails for a native name without a rename, so the table gets an entry', () => {
    expect(() => outputName('onWheel')).toThrow(/no Angular name for the native event "wheel"/);
  });
});

describe('classifyProps', () => {
  it('R2: Slider value + onChange(event, value) → model with the second argument', () => {
    const slider = classify('@mui/material/Slider', 'SliderProps');
    expect(find(slider.models, 'value')).toMatchObject({
      callback: 'onChange',
      map: 'ɵsecondArgument',
    });
    expect(names(slider.inputs)).not.toContain('value');
    expect(names(slider.inputs)).not.toContain('defaultValue');
    expect(find(slider.excluded, 'defaultValue')?.reason).toMatch(/model/);
    expect(find(slider.outputs, 'changeCommitted')).toMatchObject({
      callback: 'onChangeCommitted',
      map: 'ɵsecondArgument',
    });
  });

  it('R2: TextField value + onChange(event) → model from event.target.value; DOM handlers excluded', () => {
    const field = classify('@mui/material/TextField', 'TextFieldProps');
    expect(find(field.models, 'value')).toMatchObject({
      callback: 'onChange',
      map: 'ɵtargetValue',
    });
    expect(find(field.excluded, 'onBlur')?.reason).toMatch(/DOM event/);
    expect(find(field.excluded, 'onFocus')?.reason).toMatch(/DOM event/);
    expect(find(field.excluded, 'inputRef')?.reason).toMatch(/ref/);
    expect(find(field.excluded, 'id')?.reason).toMatch(/MUI_DOM_ATTRIBUTES/);
    expect(find(field.excluded, 'style')?.reason).toMatch(/muiProps/);
    expect(names(field.inputs)).toEqual(
      expect.arrayContaining(['label', 'helperText', 'slotProps', 'sx']),
    );
  });

  it('R2: checked, expanded and page are models too', () => {
    expect(
      find(classify('@mui/material/Checkbox', 'CheckboxProps').models, 'checked'),
    ).toBeDefined();
    expect(
      find(classify('@mui/material/Accordion', 'AccordionProps').models, 'expanded'),
    ).toBeDefined();
    expect(
      find(classify('@mui/material/Pagination', 'PaginationProps').models, 'page'),
    ).toBeDefined();
  });

  it('R3/R5: Dialog onClose(event, reason) → output "closed" emitting the reason; open stays an input', () => {
    const dialog = classify('@mui/material/Dialog', 'DialogProps');
    expect(find(dialog.outputs, 'closed')).toMatchObject({
      callback: 'onClose',
      map: 'ɵsecondArgument',
    });
    expect(names(dialog.inputs)).toContain('open');
    expect(dialog.content).toBe(true);
  });

  it('R4: Button onFocusVisible → output; children → content; refs excluded', () => {
    const button = classify('@mui/material/Button', 'ButtonProps');
    expect(find(button.outputs, 'focusVisible')).toMatchObject({
      callback: 'onFocusVisible',
      map: null,
    });
    expect(button.content).toBe(true);
    expect(find(button.excluded, 'action')?.reason).toMatch(/ref/);
    expect(find(button.excluded, 'touchRippleRef')?.reason).toMatch(/ref/);
    expect(names(button.inputs)).toEqual(
      expect.arrayContaining(['variant', 'startIcon', 'component', 'sx']),
    );
  });

  it('R1: x + onXChange → model x (synthetic, as in Data Grid)', () => {
    const result = classifyProps([
      { name: 'paginationModel', type: 'Model', callback: null, domHandler: false, optional: true },
      {
        name: 'onPaginationModelChange',
        type: '(model, details) => void',
        callback: { params: ['model', 'details'] },
        domHandler: false,
        optional: true,
      },
    ]);
    expect(result.models).toEqual([
      { name: 'paginationModel', type: 'Model', callback: 'onPaginationModelChange', map: null },
    ]);
    expect(result.outputs).toEqual([]);
  });

  it('callbacks without parameters become void outputs', () => {
    const dialog = classify('@mui/material/Dialog', 'DialogProps');
    expect(find(dialog.outputs, 'transitionEnter')).toMatchObject({ arity: 0, map: null });
  });

  it('every own prop ends up exactly once in inputs, models, outputs or excluded', () => {
    const own = listOwnProps({ module: '@mui/material/TextField', type: 'TextFieldProps' });
    const result = classifyProps(own);
    const callbacks = result.models.map((model) => model.callback);
    const covered = [
      ...names(result.inputs),
      ...names(result.models),
      ...callbacks,
      ...result.outputs.map((output) => output.callback),
      ...names(result.excluded),
      ...(result.content ? ['children'] : []),
    ];
    expect(covered.sort()).toEqual(own.map((prop) => prop.name).sort());
  });
});
