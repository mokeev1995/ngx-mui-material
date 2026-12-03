`mui-tab-context`, `mui-tab-list` and `mui-tab-panel` are MUI's lab API for tabs: a context holds the selected value, a list shows the tabs and each panel shows its content when its value is selected. They live in the lab package of MUI, so they need `@mui/lab` and are imported from `ngx-mui-material/lab`. The tabs themselves are the `mui-tab` of `ngx-mui-material/material`.

MUI documentation: <https://mui.com/material-ui/react-tabs/#lab-api>.

## Basic

`[(value)]` on `mui-tab-context` holds the value of the selected tab. Each `mui-tab` and its `mui-tab-panel` share one `value`.

{{ NgDocActions.demo('LabTabsBasicDemo') }}

## Angular specifics

- `mui-tab-list` writes the chosen value back into the context, so `[(value)]` is all you need. It also has a `(changed)` output with the new value and takes the inputs of `mui-tabs` (`variant`, `orientation`, `centered`, `scrollButtons`, …) except `value`.
- The list renders its `mui-tab` children itself and gives each the `id` and `aria-controls` of its panel (ADR 0004).
- A panel renders its content only while its value is selected; `[keepMounted]="true"` keeps it in the DOM (hidden) otherwise.
- The context shows no element of its own and `mui-tab-list` and `mui-tab-panel` need it as an ancestor.

## Accessibility

Give the list an `aria-label`. The list and the panels are linked with `aria-controls` and `aria-labelledby`, which the lab components set for you.
