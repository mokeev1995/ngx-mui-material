# 0007 — Coverage of MUI props

**Status:** Accepted · 2026-11-28 · Spike S1

## Findings (TypeScript compiler API)

`checker.getPropertiesOfType(XProps)` filtered by declarations whose file path contains `/@mui/` gives the props MUI declares itself: `ButtonProps` 32 of 315, `TextFieldProps` 38 of 307, `SliderProps` 32 of 303, `DialogProps` 32 of 304, `BarChartProps` 48 of 526, `DataGridProps` 133 of 133 (38 `on*`). MUI re-declares some DOM props (`onBlur`, `onFocus`, `tabIndex`, `id`, `style`, `aria-*`), and `sx`, `component`, `LinkComponent`, `PaperComponent` have function types.

## Decision

Every own prop is classified (implemented once in `tools/schematics/props.cjs`, used by the `wrapper` schematic and `npm run check:props`):

| Prop                                                                                  | Becomes                                                                       |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `on*` native DOM callback (`onClick`, `onBlur`, `onFocus`, `onKey*`, mouse/pointer)   | nothing (DOM event on the host); controls use `onBlur` internally for `touch` |
| other `on*`                                                                           | output or `model()` (ADR 0002, R1–R5)                                         |
| `value`/`checked`/… with a change callback                                            | `model()`                                                                     |
| `defaultValue`, `defaultChecked`, `defaultExpanded`, … paired with a `model()`        | excluded (controlled only)                                                    |
| `ref`, `inputRef`, `action`, `touchRippleRef`, `apiRef`-like refs                     | excluded (`react.ref()` / dedicated helpers)                                  |
| `children`                                                                            | content (`<ng-content>`)                                                      |
| `id`, `tabIndex`, `role`, `title`, `aria-*`                                           | `MUI_DOM_ATTRIBUTES`                                                          |
| `style`                                                                               | `[muiProps]`                                                                  |
| everything else, including function-typed `sx`, `component`, `get*`, `render*`, `is*` | input                                                                         |

Exclusions specific to a component are listed with `@muiExclude name — reason` on the wrapper class; `check:props` fails on any own prop that is neither mapped nor excluded.
