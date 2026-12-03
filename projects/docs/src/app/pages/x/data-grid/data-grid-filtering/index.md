Filters narrow the rows. Users open the filter panel from the toolbar or the column menu; you can also set the filter in code.

MUI documentation: <https://mui.com/x/react-data-grid/filtering/>.

## Overview

`[(filterModel)]` holds the filter items (`field`, `operator`, `value`). The demo starts with "age > 60" and the panel shows it.

{{ NgDocActions.demo('DataGridFilteringBasicDemo') }}

## Quick filter and customization

The quick filter is a search box in the toolbar: build it from `mui-grid-quick-filter` and its parts, see [Data Grid Toolbar](/x/data-grid/data-grid-toolbar). A column customizes its operators with `filterOperators`; `getApplyQuickFilterFn` changes how the quick filter matches.

## Server-side filtering

`filterMode="server"` leaves the filtering to you, see [Server-side data](/x/data-grid/data-grid-server-side-data).

## Pro and Premium

Header filters and multi-filters are Pro features, see [Pro and Premium](/x/data-grid/data-grid-pro-premium).
