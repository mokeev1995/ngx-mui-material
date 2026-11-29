import { ɵsecondArgument, ɵtargetChecked, ɵtargetValue } from './output-values';

describe('output value mappers', () => {
  it("ɵsecondArgument takes MUI's (event, value) callbacks", () => {
    expect(ɵsecondArgument(new Event('change'), 42)).toBe(42);
  });

  it('ɵtargetValue reads the value of a DOM-like change event', () => {
    expect(ɵtargetValue({ target: { value: 'typed' } })).toBe('typed');
  });

  it('ɵtargetChecked reads the checked state of a DOM-like change event', () => {
    expect(ɵtargetChecked({ target: { checked: true } })).toBe(true);
  });
});
