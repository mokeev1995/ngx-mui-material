The grid follows the ARIA grid pattern and ships its texts in English. This page covers the keyboard, the labels and the translation.

MUI documentation: <https://mui.com/x/react-data-grid/accessibility/>, <https://mui.com/x/react-data-grid/localization/>.

## Accessibility

Arrow keys move between cells, `Home`/`End` jump along a row, `Page Up`/`Page Down` move by a page, `Enter` starts editing, `Space` selects a row, `Tab` leaves the grid. Name the grid with `aria-label` or `aria-labelledby` on `mui-data-grid` (it lands on the element with `role="grid"`). Give icon buttons that you put in a toolbar or in a cell their own `aria-label`.

## Localization

`localeText` replaces the texts of the grid. MUI ships ready translations in `@mui/x-data-grid/locales`; the demo uses `ruRU` on the Russian site and the built-in English texts on this one. Use the same `localeText` input for your own wording.

{{ NgDocActions.demo('DataGridAccessibilityBasicDemo') }}

## Angular specifics

For a translated app, derive `localeText` from your i18n signal; the grid re-renders when the object changes.
