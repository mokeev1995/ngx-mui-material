The grid's own parts — the toolbar, the panels, the export and the quick filter — are components you put together.

MUI documentation: <https://mui.com/x/react-data-grid/components/>.

## Usage

The toolbar is a `<ng-template muiGridSlot="toolbar">` with `mui-grid-toolbar` inside; the buttons and the quick filter are the `mui-grid-*` components, which work only inside the grid. The columns and the filter panels open from `mui-grid-columns-panel-trigger` and `mui-grid-filter-panel-trigger`.

{{ NgDocActions.demo('DataGridComponentsBasicDemo') }}

## Toolbar, Export and Quick Filter

Each part has its own components, listed on [Data Grid Toolbar](/x/data-grid/data-grid-toolbar); export is shown on [Export](/x/data-grid/data-grid-export).

## Prompt field, formula bar and the other panels

The prompt field and the formula bar belong to the AI assistant and formulas features (Premium); the pivot, computed columns, charts and AI panels are marked planned by MUI itself. See [Pro and Premium](/x/data-grid/data-grid-pro-premium).
