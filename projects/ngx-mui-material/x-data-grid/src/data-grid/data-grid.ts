import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
  type TemplateRef,
  type InputSignal,
} from '@angular/core';
import { DataGrid, type DataGridProps, type GridColDef } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES, MuiDomAttributes } from 'ngx-mui-material';
import { injectReactComponent, type ReactBridgeRef } from 'ngx-react-interop';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { MuiGridCell } from '../grid-cell/grid-cell';
import { MuiGridEditCell } from '../grid-edit-cell/grid-edit-cell';
import { MuiGridHeader } from '../grid-header/grid-header';
import { MuiGridSlot } from '../grid-slot/grid-slot';

/**
 * MUI `DataGrid`.
 *
 * @muiExclude aria-label — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude aria-labelledby — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-data-grid',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDataGrid {
  /** MUI `apiRef` prop: the object from `injectGridApiRef()`. */
  readonly apiRef = input<DataGridProps['apiRef']>();
  /** MUI `autoHeight` prop. */
  readonly autoHeight = input<DataGridProps['autoHeight']>();
  /** MUI `autoPageSize` prop. */
  readonly autoPageSize = input<DataGridProps['autoPageSize']>();
  /** MUI `autosizeOnMount` prop. */
  readonly autosizeOnMount = input<DataGridProps['autosizeOnMount']>();
  /** MUI `autosizeOptions` prop. */
  readonly autosizeOptions = input<DataGridProps['autosizeOptions']>();
  /** MUI `checkboxColDef` prop. */
  readonly checkboxColDef: InputSignal<DataGridProps['checkboxColDef']> =
    input<DataGridProps['checkboxColDef']>();
  /** MUI `checkboxSelection` prop. */
  readonly checkboxSelection = input<DataGridProps['checkboxSelection']>();
  /** MUI `classes` prop. */
  readonly classes = input<DataGridProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DataGridProps['className']>();
  /** MUI `clipboardCopyCellDelimiter` prop. */
  readonly clipboardCopyCellDelimiter = input<DataGridProps['clipboardCopyCellDelimiter']>();
  /** MUI `columnBufferPx` prop. */
  readonly columnBufferPx = input<DataGridProps['columnBufferPx']>();
  /** MUI `columnFilterDebounceMs` prop. */
  readonly columnFilterDebounceMs = input<DataGridProps['columnFilterDebounceMs']>();
  /** MUI `columnGroupHeaderHeight` prop. */
  readonly columnGroupHeaderHeight = input<DataGridProps['columnGroupHeaderHeight']>();
  /** MUI `columnGroupingModel` prop. */
  readonly columnGroupingModel = input<DataGridProps['columnGroupingModel']>();
  /** MUI `columnHeaderHeight` prop. */
  readonly columnHeaderHeight = input<DataGridProps['columnHeaderHeight']>();
  /** MUI `columns` prop. */
  readonly columns = input<DataGridProps['columns']>();
  /** MUI `dataSource` prop. */
  readonly dataSource = input<DataGridProps['dataSource']>();
  /** MUI `dataSourceCache` prop. */
  readonly dataSourceCache = input<DataGridProps['dataSourceCache']>();
  /** MUI `dataSourceKeepPreviousData` prop. */
  readonly dataSourceKeepPreviousData = input<DataGridProps['dataSourceKeepPreviousData']>();
  /** MUI `dataSourceRevalidateMs` prop. */
  readonly dataSourceRevalidateMs = input<DataGridProps['dataSourceRevalidateMs']>();
  /** MUI `disableAutosize` prop. */
  readonly disableAutosize = input<DataGridProps['disableAutosize']>();
  /** MUI `disableColumnFilter` prop. */
  readonly disableColumnFilter = input<DataGridProps['disableColumnFilter']>();
  /** MUI `disableColumnMenu` prop. */
  readonly disableColumnMenu = input<DataGridProps['disableColumnMenu']>();
  /** MUI `disableColumnResize` prop. */
  readonly disableColumnResize = input<DataGridProps['disableColumnResize']>();
  /** MUI `disableColumnSelector` prop. */
  readonly disableColumnSelector = input<DataGridProps['disableColumnSelector']>();
  /** MUI `disableColumnSorting` prop. */
  readonly disableColumnSorting = input<DataGridProps['disableColumnSorting']>();
  /** MUI `disableDensitySelector` prop. */
  readonly disableDensitySelector = input<DataGridProps['disableDensitySelector']>();
  /** MUI `disableEval` prop. */
  readonly disableEval = input<DataGridProps['disableEval']>();
  /** MUI `disableMultipleRowSelection` prop. */
  readonly disableMultipleRowSelection = input<DataGridProps['disableMultipleRowSelection']>();
  /** MUI `disableRowSelectionExcludeModel` prop. */
  readonly disableRowSelectionExcludeModel =
    input<DataGridProps['disableRowSelectionExcludeModel']>();
  /** MUI `disableRowSelectionOnClick` prop. */
  readonly disableRowSelectionOnClick = input<DataGridProps['disableRowSelectionOnClick']>();
  /** MUI `disableVirtualization` prop. */
  readonly disableVirtualization = input<DataGridProps['disableVirtualization']>();
  /** MUI `editMode` prop. */
  readonly editMode = input<DataGridProps['editMode']>();
  /** MUI `estimatedRowCount` prop. */
  readonly estimatedRowCount = input<DataGridProps['estimatedRowCount']>();
  /** MUI `experimentalFeatures` prop. */
  readonly experimentalFeatures = input<DataGridProps['experimentalFeatures']>();
  /** MUI `filterDebounceMs` prop. */
  readonly filterDebounceMs = input<DataGridProps['filterDebounceMs']>();
  /** MUI `filterMode` prop. */
  readonly filterMode = input<DataGridProps['filterMode']>();
  /** MUI `getCellClassName` prop. */
  readonly getCellClassName = input<DataGridProps['getCellClassName']>();
  /** MUI `getDetailPanelContent` prop. */
  readonly getDetailPanelContent = input<DataGridProps['getDetailPanelContent']>();
  /** MUI `getEstimatedRowHeight` prop. */
  readonly getEstimatedRowHeight = input<DataGridProps['getEstimatedRowHeight']>();
  /** MUI `getRowClassName` prop. */
  readonly getRowClassName = input<DataGridProps['getRowClassName']>();
  /** MUI `getRowHeight` prop. */
  readonly getRowHeight = input<DataGridProps['getRowHeight']>();
  /** MUI `getRowId` prop. */
  readonly getRowId = input<DataGridProps['getRowId']>();
  /** MUI `getRowSpacing` prop. */
  readonly getRowSpacing = input<DataGridProps['getRowSpacing']>();
  /** MUI `height` prop. */
  readonly height = input<DataGridProps['height']>();
  /** MUI `hideFooter` prop. */
  readonly hideFooter = input<DataGridProps['hideFooter']>();
  /** MUI `hideFooterPagination` prop. */
  readonly hideFooterPagination = input<DataGridProps['hideFooterPagination']>();
  /** MUI `hideFooterSelectedRowCount` prop. */
  readonly hideFooterSelectedRowCount = input<DataGridProps['hideFooterSelectedRowCount']>();
  /** MUI `ignoreDiacritics` prop. */
  readonly ignoreDiacritics = input<DataGridProps['ignoreDiacritics']>();
  /** MUI `ignoreValueFormatterDuringExport` prop. */
  readonly ignoreValueFormatterDuringExport =
    input<DataGridProps['ignoreValueFormatterDuringExport']>();
  /** MUI `initialState` prop. */
  readonly initialState: InputSignal<DataGridProps['initialState']> =
    input<DataGridProps['initialState']>();
  /** MUI `isCellEditable` prop. */
  readonly isCellEditable = input<DataGridProps['isCellEditable']>();
  /** MUI `isRowSelectable` prop. */
  readonly isRowSelectable = input<DataGridProps['isRowSelectable']>();
  /** MUI `keepNonExistentRowsSelected` prop. */
  readonly keepNonExistentRowsSelected = input<DataGridProps['keepNonExistentRowsSelected']>();
  /** MUI `label` prop. */
  readonly label = input<DataGridProps['label']>();
  /** MUI `loading` prop. */
  readonly loading = input<DataGridProps['loading']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<DataGridProps['localeText']>();
  /** MUI `logger` prop. */
  readonly logger = input<DataGridProps['logger']>();
  /** MUI `logLevel` prop. */
  readonly logLevel = input<DataGridProps['logLevel']>();
  /** MUI `nonce` prop. */
  readonly nonce = input<DataGridProps['nonce']>();
  /** MUI `pageSizeOptions` prop. */
  readonly pageSizeOptions = input<DataGridProps['pageSizeOptions']>();
  /** MUI `pagination` prop. */
  readonly pagination = input<DataGridProps['pagination']>();
  /** MUI `paginationMode` prop. */
  readonly paginationMode = input<DataGridProps['paginationMode']>();
  /** MUI `processRowUpdate` prop. */
  readonly processRowUpdate = input<DataGridProps['processRowUpdate']>();
  /** MUI `resizeThrottleMs` prop. */
  readonly resizeThrottleMs = input<DataGridProps['resizeThrottleMs']>();
  /** MUI `rowBufferPx` prop. */
  readonly rowBufferPx = input<DataGridProps['rowBufferPx']>();
  /** MUI `rowHeight` prop. */
  readonly rowHeight = input<DataGridProps['rowHeight']>();
  /** MUI `rows` prop. */
  readonly rows = input<DataGridProps['rows']>();
  /** MUI `rowSelection` prop. */
  readonly rowSelection = input<DataGridProps['rowSelection']>();
  /** MUI `rowSpacingType` prop. */
  readonly rowSpacingType = input<DataGridProps['rowSpacingType']>();
  /** MUI `rowSpanning` prop. */
  readonly rowSpanning = input<DataGridProps['rowSpanning']>();
  /** MUI `scrollbarSize` prop. */
  readonly scrollbarSize = input<DataGridProps['scrollbarSize']>();
  /** MUI `showCellVerticalBorder` prop. */
  readonly showCellVerticalBorder = input<DataGridProps['showCellVerticalBorder']>();
  /** MUI `showColumnVerticalBorder` prop. */
  readonly showColumnVerticalBorder = input<DataGridProps['showColumnVerticalBorder']>();
  /** MUI `showToolbar` prop. */
  readonly showToolbar = input<DataGridProps['showToolbar']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<DataGridProps['slotProps']> = input<DataGridProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<DataGridProps['slots']>();
  /** MUI `sortingMode` prop. */
  readonly sortingMode = input<DataGridProps['sortingMode']>();
  /** MUI `sortingOrder` prop. */
  readonly sortingOrder = input<DataGridProps['sortingOrder']>();
  /** MUI `sx` prop. */
  readonly sx = input<DataGridProps['sx']>();
  /** MUI `tabNavigation` prop. */
  readonly tabNavigation = input<DataGridProps['tabNavigation']>();
  /** MUI `virtualizeColumnsWithAutoRowHeight` prop. */
  readonly virtualizeColumnsWithAutoRowHeight =
    input<DataGridProps['virtualizeColumnsWithAutoRowHeight']>();
  /** MUI `cellModesModel`, two-way: `[(cellModesModel)]`. */
  readonly cellModesModel = model<DataGridProps['cellModesModel']>();
  /** MUI `columnVisibilityModel`, two-way: `[(columnVisibilityModel)]`. */
  readonly columnVisibilityModel = model<DataGridProps['columnVisibilityModel']>();
  /** MUI `density`, two-way: `[(density)]`. */
  readonly density = model<DataGridProps['density']>();
  /** MUI `filterModel`, two-way: `[(filterModel)]`. */
  readonly filterModel = model<DataGridProps['filterModel']>();
  /** MUI `paginationMeta`, two-way: `[(paginationMeta)]`. */
  readonly paginationMeta = model<DataGridProps['paginationMeta']>();
  /** MUI `paginationModel`, two-way: `[(paginationModel)]`. */
  readonly paginationModel = model<DataGridProps['paginationModel']>();
  /** MUI `rowCount`, two-way: `[(rowCount)]`. */
  readonly rowCount = model<DataGridProps['rowCount']>();
  /** MUI `rowModesModel`, two-way: `[(rowModesModel)]`. */
  readonly rowModesModel = model<DataGridProps['rowModesModel']>();
  /** MUI `rowSelectionModel`, two-way: `[(rowSelectionModel)]`. */
  readonly rowSelectionModel = model<DataGridProps['rowSelectionModel']>();
  /** MUI `sortModel`, two-way: `[(sortModel)]`. */
  readonly sortModel = model<DataGridProps['sortModel']>();
  /** MUI `onCellClick`. */
  readonly cellClick = output<Parameters<NonNullable<DataGridProps['onCellClick']>>[0]>();
  /** MUI `onCellDoubleClick`. */
  readonly cellDoubleClick =
    output<Parameters<NonNullable<DataGridProps['onCellDoubleClick']>>[0]>();
  /** MUI `onCellEditStart`. */
  readonly cellEditStart = output<Parameters<NonNullable<DataGridProps['onCellEditStart']>>[0]>();
  /** MUI `onCellEditStop`. */
  readonly cellEditStop = output<Parameters<NonNullable<DataGridProps['onCellEditStop']>>[0]>();
  /** MUI `onCellKeyDown`. */
  readonly cellKeyDown = output<Parameters<NonNullable<DataGridProps['onCellKeyDown']>>[0]>();
  /** MUI `onClipboardCopy`. */
  readonly clipboardCopy = output<Parameters<NonNullable<DataGridProps['onClipboardCopy']>>[0]>();
  /** MUI `onColumnHeaderClick`. */
  readonly columnHeaderClick =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderClick']>>[0]>();
  /** MUI `onColumnHeaderContextMenu`. */
  readonly columnHeaderContextMenu =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderContextMenu']>>[0]>();
  /** MUI `onColumnHeaderDoubleClick`. */
  readonly columnHeaderDoubleClick =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderDoubleClick']>>[0]>();
  /** MUI `onColumnHeaderEnter`. */
  readonly columnHeaderEnter =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderEnter']>>[0]>();
  /** MUI `onColumnHeaderLeave`. */
  readonly columnHeaderLeave =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderLeave']>>[0]>();
  /** MUI `onColumnHeaderOut`. */
  readonly columnHeaderOut =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderOut']>>[0]>();
  /** MUI `onColumnHeaderOver`. */
  readonly columnHeaderOver =
    output<Parameters<NonNullable<DataGridProps['onColumnHeaderOver']>>[0]>();
  /** MUI `onColumnOrderChange`. */
  readonly columnOrderChange =
    output<Parameters<NonNullable<DataGridProps['onColumnOrderChange']>>[0]>();
  /** MUI `onColumnResize`. */
  readonly columnResize = output<Parameters<NonNullable<DataGridProps['onColumnResize']>>[0]>();
  /** MUI `onColumnWidthChange`. */
  readonly columnWidthChange =
    output<Parameters<NonNullable<DataGridProps['onColumnWidthChange']>>[0]>();
  /** MUI `onDataSourceError`. */
  readonly dataSourceError =
    output<Parameters<NonNullable<DataGridProps['onDataSourceError']>>[0]>();
  /** MUI `onMenuClose`. */
  readonly menuClose = output<Parameters<NonNullable<DataGridProps['onMenuClose']>>[0]>();
  /** MUI `onMenuOpen`. */
  readonly menuOpen = output<Parameters<NonNullable<DataGridProps['onMenuOpen']>>[0]>();
  /** MUI `onPreferencePanelClose`. */
  readonly preferencePanelClose =
    output<Parameters<NonNullable<DataGridProps['onPreferencePanelClose']>>[0]>();
  /** MUI `onPreferencePanelOpen`. */
  readonly preferencePanelOpen =
    output<Parameters<NonNullable<DataGridProps['onPreferencePanelOpen']>>[0]>();
  /** MUI `onProcessRowUpdateError`. */
  readonly processRowUpdateError =
    output<Parameters<NonNullable<DataGridProps['onProcessRowUpdateError']>>[0]>();
  /** MUI `onResize`. */
  readonly resized = output<Parameters<NonNullable<DataGridProps['onResize']>>[0]>();
  /** MUI `onRowClick`. */
  readonly rowClick = output<Parameters<NonNullable<DataGridProps['onRowClick']>>[0]>();
  /** MUI `onRowDoubleClick`. */
  readonly rowDoubleClick = output<Parameters<NonNullable<DataGridProps['onRowDoubleClick']>>[0]>();
  /** MUI `onRowEditStart`. */
  readonly rowEditStart = output<Parameters<NonNullable<DataGridProps['onRowEditStart']>>[0]>();
  /** MUI `onRowEditStop`. */
  readonly rowEditStop = output<Parameters<NonNullable<DataGridProps['onRowEditStop']>>[0]>();
  /** MUI `onStateChange`. */
  readonly stateChange = output<Parameters<NonNullable<DataGridProps['onStateChange']>>[0]>();

  private readonly attributes = inject(MuiDomAttributes, { self: true });
  private readonly cellTemplates = contentChildren(MuiGridCell);
  private readonly editTemplates = contentChildren(MuiGridEditCell);
  private readonly headerTemplates = contentChildren(MuiGridHeader);
  private readonly slotTemplates = contentChildren(MuiGridSlot);

  /** The columns of the user with the templates merged in; the user's array is not changed. */
  private readonly mergedColumns = computed(() => {
    const columns = this.columns();
    const render = (templates: readonly { field(): string; template: TemplateRef<unknown> }[]) =>
      new Map(templates.map((t) => [t.field(), t.template]));
    const cells = render(this.cellTemplates());
    const edits = render(this.editTemplates());
    const headers = render(this.headerTemplates());
    if (!columns || cells.size + edits.size + headers.size === 0) return columns;
    return columns.map((column): GridColDef => {
      const template = (map: Map<string, TemplateRef<unknown>>) => map.get(column.field);
      const [cell, edit, header] = [template(cells), template(edits), template(headers)];
      return {
        ...column,
        ...(cell && { renderCell: (params) => embed(cell, params) }),
        ...(edit && { renderEditCell: (params) => embed(edit, params) }),
        ...(header && { renderHeader: (params) => embed(header, params) }),
      };
    });
  });

  /** The user's `slots` with the `muiGridSlot` templates as components. */
  private readonly mergedSlots = computed(() => {
    const templates = this.slotTemplates();
    if (templates.length === 0) return this.slots();
    const slots: Record<string, unknown> = { ...this.slots() };
    for (const { name, template } of templates) {
      slots[name()] = () => embed(template, undefined);
    }
    return slots as DataGridProps['slots'];
  });

  private hasSlot(name: string): boolean {
    return this.slotTemplates().some((slot) => slot.name() === name);
  }

  readonly react: ReactBridgeRef<typeof DataGrid> = injectReactComponent(DataGrid, {
    outputs: {
      resized: 'onResize',
    },
    props: () => {
      // The grid root ignores `id`, `title` and `aria-describedby` props: they go to `slotProps.root`.
      const { id, title, 'aria-describedby': describedBy } = this.attributes.attributes();
      const slotProps = this.slotProps();
      return {
        columns: this.mergedColumns(),
        slots: this.mergedSlots(),
        showToolbar: this.showToolbar() ?? (this.hasSlot('toolbar') || undefined),
        slotProps: {
          ...slotProps,
          root: {
            id,
            title,
            'aria-describedby': describedBy,
            ...(slotProps?.root as object | undefined),
          },
        },
      };
    },
  });
}

function embed<C>(template: TemplateRef<C>, params: unknown) {
  return createElement(AngularTemplate, {
    template: template as TemplateRef<unknown>,
    context: params === undefined ? undefined : { $implicit: params },
  });
}
