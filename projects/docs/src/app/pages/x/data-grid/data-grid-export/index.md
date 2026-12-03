Export the rows as CSV or print the grid. Excel export belongs to Premium.

MUI documentation: <https://mui.com/x/react-data-grid/export/>, <https://mui.com/x/react-data-grid/clipboard/>.

## CSV and print

Put `mui-grid-export-csv` and `mui-grid-export-print` in a toolbar slot. Their `options` are the export options of the grid (`fileName`, `delimiter`, `utf8WithBom`, `allColumns`, `hideFooter`, …). Without the toolbar, call `apiRef.current.exportDataAsCsv()` or `exportDataAsPrint()`.

{{ NgDocActions.demo('DataGridExportBasicDemo') }}

## Copy and paste

Selected cells are copied with `Ctrl`/`Cmd` + `C`; `(clipboardCopy)` fires with the copied text. Pasting into the grid is a Premium feature.

## Pro and Premium

Excel export, pasting and the clipboard for cell ranges are Premium features, see [Pro and Premium](/x/data-grid/data-grid-pro-premium).
