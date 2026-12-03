import { focusFirstInvalid } from './focus-first-invalid';

function formWith(html: string): HTMLFormElement {
  const form = document.createElement('form');
  form.innerHTML = html;
  document.body.append(form);
  return form;
}

describe('focusFirstInvalid', () => {
  afterEach(() => (document.body.innerHTML = ''));

  it('focuses the first control marked aria-invalid, in document order', () => {
    const form = formWith(
      '<input id="a"><input id="b" aria-invalid="true"><input id="c" aria-invalid="true">',
    );
    expect(focusFirstInvalid(form)).toBe(true);
    expect(document.activeElement?.id).toBe('b');
  });

  it('skips a control that is not true', () => {
    const form = formWith('<input id="a" aria-invalid="false"><input id="b" aria-invalid="true">');
    focusFirstInvalid(form);
    expect(document.activeElement?.id).toBe('b');
  });

  it('returns false and moves nothing when every field is valid', () => {
    const form = formWith('<input id="a">');
    expect(focusFirstInvalid(form)).toBe(false);
    expect(document.activeElement).toBe(document.body);
  });

  it('focuses a field by name, for the links of the error summary', () => {
    const form = formWith('<input name="email"><input name="city">');
    expect(focusFirstInvalid(form, 'city')).toBe(true);
    expect((document.activeElement as HTMLInputElement).name).toBe('city');
  });

  it('finds a Signal Forms control by the last part of its path name', () => {
    const form = formWith('<input name="ng.form2.email"><input name="ng.form2.city">');
    expect(focusFirstInvalid(form, 'city')).toBe(true);
    expect((document.activeElement as HTMLInputElement).name).toBe('ng.form2.city');
  });

  it('skips a wrapper element that carries the same name', () => {
    const form = formWith('<my-field name="city"><input name="city"></my-field>');
    expect(focusFirstInvalid(form, 'city')).toBe(true);
    expect(document.activeElement?.tagName).toBe('INPUT');
  });
});
