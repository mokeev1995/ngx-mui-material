---
name: create-form-control
description: Turn a wrapper into a form control that works with Reactive Forms, template-driven forms and Signal Forms without extra attributes (host directives, Signal Forms contract, field state, error messages, Forms demo). Use for every value component (inputs, selects, pickers) and for custom controls.
---

# Create a form control

Read PLAN §1.6 and ADR 0005 first.

1. Generate with `--form-control=value` (or `checked` for Checkbox/Switch). The spec gets `describeFormControlContract` (9 scenarios) → red.
2. The wrapper must have:
   ```ts
   hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
   providers: [provideMuiValueHost(() => MuiX)],          // { valueKey: 'checked' } for checkboxes
   ```
   plus the Signal Forms contract fields (`value`/`checked = model()`, inputs `touched`, `disabled`, `readonly`, `required`, `invalid`, `pending`, `errors`, `name`, output `touch`), and `injectMuiFieldState(this)` merged into `props`.
3. Map MUI's change callback to the model (`outputs: { valueChange: { prop: 'onChange', map } }`) and emit `touch` at the right moment: blur for text inputs and toggles, popper close + field blur for pickers, `onChangeCommitted` for Slider.
4. Explicit `error` / `helperText` inputs win over automatic ones. Error texts come from Signal Forms `message` or `withMuiFormErrors({ messages })`.
5. Never add `reactValueAccessor` (interop) — it overrides `[(value)]`.
6. Add the control to the main demo on the Forms page (`projects/docs/src/app/pages/integration/forms/demos/`) in all three implementations, and to the relevant scenario sections. `check:catalog` fails otherwise (from stage 24).
7. Specific tests: fast typing does not lose characters (text inputs); `disable()` from the form; `reset()`; the control inside `mui-form-control-label` (toggles).

## Custom controls

Any component (for example a Transfer List built from List + Checkbox) becomes a control the same way: `MuiFormControlBinding` host directive + `provideMuiValueHost` + a `value` model. Document it on the Forms page (scenario 14).
