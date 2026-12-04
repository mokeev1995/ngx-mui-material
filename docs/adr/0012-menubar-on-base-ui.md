# 0012. Menubar on Base UI

Status: accepted · 2026-11-30

## Context

The Material UI page [Menubar](https://mui.com/material-ui/react-menubar/) is not a component of `@mui/material`: it shows how to style Base UI's `Menubar` and `Menu` parts with the Material UI theme, and the user copies the code. There is nothing to wrap.

## Decision

- A separate entry point `ngx-mui-material/menubar` with `@base-ui/react` as an **optional peer** (ADR 0001): a missing peer breaks only this entry point, not `material`.
- The React side is our own set of components (`internal/menubar-view.tsx`) over Base UI, styled with `styled()` and the MUI theme; their props types are the "MUI props" for `check:props`.
- The Angular side follows ADR 0004: `mui-menubar` collects `mui-menubar-menu`; menus, groups and submenus collect their entries (one collector token for entries, a second one for the radio items of a group). Groups, submenus and the radio group are both collected children and collectors.
- Wrappers are written by hand, not generated: the generator reads MUI components.

## Consequences

- Theme changes reach the bar through the MUI theme; Base UI's own behavior (keyboard, roles) is untouched.
- `@base-ui/react` is a dev dependency of the repository; `ng add` does not install it (docs say so).

## Addendum (2026-12-04): NumberField

`mui-number-field` follows the same rule. `@mui/material` 9.6 exports no `NumberField`; its page styles Base UI's `NumberField` with `FormControl`, `OutlinedInput` and `IconButton`. `internal/number-field-view.ts` does that, and `MuiNumberField` (its own entry point `ngx-mui-material/number-field`, so that `material` does not need the optional peer `@base-ui/react`) is a form control with a `number | null` value. Base UI keeps the typed text while the input has focus, so a programmatic change shows once the field is left.
