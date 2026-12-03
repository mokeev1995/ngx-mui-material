`injectColorScheme()` gives the mode of a MUI theme with color schemes as signals, and `setMode` to change it.

MUI documentation: <https://mui.com/material-ui/customization/dark-mode/>.

## Switching the mode

{{ NgDocActions.demo('DarkModeBasicDemo') }}

## Angular specifics

- It needs a theme with `colorSchemes` and CSS variables: `createTheme({ cssVariables: true, colorSchemes: { dark: true } })` passed to `withMuiTheme()`. With any other theme `mode()` stays `undefined`.
- The signals are `mode`, `systemMode` and `colorScheme`; the modes are `light`, `dark` and `system`. MUI keeps the choice in `localStorage`.
- The demo renders in a scope with its own theme (`provideMuiScope`), because the theme of this documentation app has no color schemes.

## Accessibility

`system` follows the operating system setting: offer it next to the explicit modes.

## API

`injectColorScheme()`.
