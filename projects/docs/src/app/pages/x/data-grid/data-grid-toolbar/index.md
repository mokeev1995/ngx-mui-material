The toolbar of the Data Grid is built from small components: a `mui-grid-toolbar` with triggers for the columns and filter panels, export buttons and a quick filter. You put them in a `muiGridSlot="toolbar"` template of `mui-data-grid`; the grid then shows the toolbar by itself.

MUI documentation: <https://mui.com/x/react-data-grid/components/toolbar/>.

## Basic

Columns and filter panels, CSV export and a quick filter. The quick filter is made of a trigger, an input and a clear button.

{{ NgDocActions.demo('DataGridToolbarBasicDemo') }}

## Custom toolbar

Any content fits in the toolbar. `mui-grid-toolbar-button` is a button styled like the others, and `(click)` works on it as on any wrapper.

{{ NgDocActions.demo('DataGridToolbarCustomDemo') }}

## Angular specifics

These components read the grid through React context, so they work only inside the `toolbar` template of a grid (or another grid slot), not beside it. The template is rendered inside the grid, which is why the context is there. Their names start with `Grid` (`MuiGridToolbar`, `MuiGridExportCsv`, …) so that they do not clash with `mui-toolbar` from Material UI.

## Accessibility

The toolbar has `role="toolbar"` and moves focus between its buttons with the arrow keys. The quick filter trigger and clear button show only an icon, so give each an `aria-label`.

## API

`MuiGridToolbar`, `MuiGridToolbarButton`, `MuiGridColumnsPanelTrigger`, `MuiGridFilterPanelTrigger`, `MuiGridExportCsv`, `MuiGridExportPrint`, `MuiGridQuickFilter`, `MuiGridQuickFilterControl`, `MuiGridQuickFilterClear`, `MuiGridQuickFilterTrigger` from `ngx-mui-material/x-data-grid`. The props are those of the [React components](https://mui.com/x/api/data-grid/toolbar/).
