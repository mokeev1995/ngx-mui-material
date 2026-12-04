// The one list of documented components (PLAN §4, ADR 0003): the gallery, the previews, the e2e
// tests and `npm run check:catalog` read it. Plain data with erasable TypeScript only, so Node
// tools import it directly. Keep it in sync with docs/ROADMAP.md (check:catalog compares them).

/** A product of the site. */
export type CatalogProduct = 'material' | 'lab' | 'x';

/** Where a component is in its life cycle. `planned` entries have no page yet. */
type CatalogStatus = 'planned' | 'in-progress' | 'experimental' | 'stable';

/** A localized text. */
export interface Localized {
  readonly en: string;
  readonly ru: string;
}

/** A group of the gallery and a navigation category of the site. */
export interface CatalogSection {
  readonly id: string;
  readonly product: CatalogProduct;
  readonly title: Localized;
  /** Route of the category, e.g. `material/inputs`. */
  readonly route: string;
  /** The upstream package is a pre-release: every entry is experimental. */
  readonly experimental?: boolean;
}

/** One documentation page about a component (or a group of related exports). */
export interface CatalogEntry {
  /** Page id: the last route segment, the preview name and the ROADMAP "Страница" column. */
  readonly id: string;
  readonly title: string;
  readonly section: string;
  /** The stage of PLAN §5 that delivers it. */
  readonly stage: number;
  readonly status: CatalogStatus;
  /** Exports of the library documented on the page. */
  readonly exports: readonly string[];
  /** The page documents a form control: it must appear in the Forms demo (stage 24). */
  readonly formControl?: boolean;
  /** The page of the MUI documentation it follows. */
  readonly mui: string;
}

export const PRODUCTS: Readonly<Record<CatalogProduct, Localized>> = {
  material: { en: 'Material UI', ru: 'Material UI' },
  lab: { en: 'Lab', ru: 'Lab' },
  x: { en: 'MUI X', ru: 'MUI X' },
};

export const SECTIONS: readonly CatalogSection[] = [
  {
    id: 'inputs',
    product: 'material',
    title: { en: 'Inputs', ru: 'Ввод' },
    route: 'material/inputs',
  },
  {
    id: 'data-display',
    product: 'material',
    title: { en: 'Data display', ru: 'Отображение данных' },
    route: 'material/data-display',
  },
  {
    id: 'feedback',
    product: 'material',
    title: { en: 'Feedback', ru: 'Обратная связь' },
    route: 'material/feedback',
  },
  {
    id: 'surfaces',
    product: 'material',
    title: { en: 'Surfaces', ru: 'Поверхности' },
    route: 'material/surfaces',
  },
  {
    id: 'navigation',
    product: 'material',
    title: { en: 'Navigation', ru: 'Навигация' },
    route: 'material/navigation',
  },
  {
    id: 'layout',
    product: 'material',
    title: { en: 'Layout', ru: 'Раскладка' },
    route: 'material/layout',
  },
  {
    id: 'utils',
    product: 'material',
    title: { en: 'Utils', ru: 'Утилиты' },
    route: 'material/utils',
  },
  {
    id: 'lab',
    product: 'lab',
    title: { en: 'Lab', ru: 'Lab' },
    route: 'material/lab',
    experimental: true,
  },
  {
    id: 'data-grid',
    product: 'x',
    title: { en: 'Data Grid', ru: 'Data Grid' },
    route: 'x/data-grid',
  },
  {
    id: 'date-pickers',
    product: 'x',
    title: { en: 'Date and Time Pickers', ru: 'Выбор даты и времени' },
    route: 'x/date-pickers',
  },
  { id: 'charts', product: 'x', title: { en: 'Charts', ru: 'Графики' }, route: 'x/charts' },
  { id: 'tree-view', product: 'x', title: { en: 'Tree View', ru: 'Дерево' }, route: 'x/tree-view' },
  {
    id: 'scheduler',
    product: 'x',
    title: { en: 'Scheduler', ru: 'Планировщик' },
    route: 'x/scheduler',
    experimental: true,
  },
  {
    id: 'chat',
    product: 'x',
    title: { en: 'Chat', ru: 'Чат' },
    route: 'x/chat',
    experimental: true,
  },
];

const MATERIAL = 'https://mui.com/material-ui/';
const X = 'https://mui.com/x/';

/** A Material UI component page: `https://mui.com/material-ui/react-<id>/`. */
function material(
  section: string,
  stage: number,
  id: string,
  title: string,
  exports: readonly string[],
  options: { formControl?: boolean; mui?: string; status?: CatalogStatus } = {},
): CatalogEntry {
  return {
    id,
    title,
    section,
    stage,
    status: options.status ?? 'planned',
    exports,
    mui: options.mui ?? `${MATERIAL}react-${id}/`,
    ...(options.formControl ? { formControl: true } : {}),
  };
}

/** An MUI X page. */
function x(
  section: string,
  stage: number,
  id: string,
  title: string,
  exports: readonly string[],
  mui: string,
  options: { formControl?: boolean; status?: CatalogStatus } = {},
): CatalogEntry {
  return {
    id,
    title,
    section,
    stage,
    status: options.status ?? 'planned',
    exports,
    mui: `${X}${mui}`,
    ...(options.formControl ? { formControl: true } : {}),
  };
}

const control = { formControl: true };
const inProgress = { status: 'in-progress' } as const;

export const CATALOG: readonly CatalogEntry[] = [
  // Inputs
  material(
    'inputs',
    9,
    'autocomplete',
    'Autocomplete',
    ['MuiAutocomplete', 'createFilterOptions'],
    { ...control, status: 'stable' },
  ),
  material('inputs', 5, 'button', 'Button', ['MuiButton', 'MuiIconButton', 'MuiButtonBase'], {
    status: 'stable',
  }),
  material('inputs', 5, 'button-group', 'Button Group', ['MuiButtonGroup'], { status: 'stable' }),
  material(
    'inputs',
    8,
    'checkbox',
    'Checkbox',
    ['MuiCheckbox', 'MuiFormControlLabel', 'MuiFormGroup'],
    { ...control, status: 'stable' },
  ),
  material('inputs', 5, 'floating-action-button', 'Floating Action Button', ['MuiFab'], {
    status: 'stable',
  }),
  material(
    'inputs',
    8,
    'radio-group',
    'Radio Group',
    ['MuiRadio', 'MuiRadioGroup', 'MuiFormLabel'],
    {
      ...control,
      status: 'stable',
      mui: `${MATERIAL}react-radio-button/`,
    },
  ),
  material('inputs', 8, 'rating', 'Rating', ['MuiRating'], { ...control, status: 'stable' }),
  material('inputs', 9, 'select', 'Select', ['MuiSelect', 'MuiNativeSelect', 'MuiMenuItem'], {
    ...control,
    status: 'stable',
  }),
  material('inputs', 7, 'number-field', 'Number Field', ['MuiNumberField'], {
    ...control,
    status: 'stable',
  }),
  material('inputs', 8, 'slider', 'Slider', ['MuiSlider'], { ...control, status: 'stable' }),
  material('inputs', 8, 'switch', 'Switch', ['MuiSwitch'], { ...control, status: 'stable' }),
  material(
    'inputs',
    7,
    'text-field',
    'Text Field',
    [
      'MuiTextField',
      'MuiFormControl',
      'MuiFormHelperText',
      'MuiInputLabel',
      'MuiInputAdornment',
      'MuiInputBase',
      'MuiInput',
      'MuiFilledInput',
      'MuiOutlinedInput',
    ],
    { ...control, status: 'stable' },
  ),
  material('inputs', 7, 'textarea-autosize', 'Textarea Autosize', ['MuiTextareaAutosize'], {
    ...control,
    status: 'stable',
  }),
  material(
    'inputs',
    5,
    'toggle-button',
    'Toggle Button',
    ['MuiToggleButton', 'MuiToggleButtonGroup'],
    { ...control, status: 'stable' },
  ),
  material('inputs', 9, 'transfer-list', 'Transfer List', [], { status: 'stable' }),
  // Data display
  material('data-display', 10, 'avatar', 'Avatar', ['MuiAvatar', 'MuiAvatarGroup'], {
    status: 'stable',
  }),
  material('data-display', 10, 'badge', 'Badge', ['MuiBadge'], { status: 'stable' }),
  material('data-display', 10, 'chip', 'Chip', ['MuiChip'], { status: 'stable' }),
  material('data-display', 10, 'divider', 'Divider', ['MuiDivider'], { status: 'stable' }),
  material('data-display', 10, 'icons', 'Icons', ['MuiIcon', 'MuiSvgIcon'], {
    status: 'stable',
    mui: `${MATERIAL}icons/`,
  }),
  material('data-display', 10, 'material-icons', 'Material Icons', ['MuiIcon'], {
    status: 'stable',
    mui: `${MATERIAL}material-icons/`,
  }),
  material(
    'data-display',
    11,
    'list',
    'List',
    [
      'MuiList',
      'MuiListItem',
      'MuiListItemButton',
      'MuiListItemIcon',
      'MuiListItemAvatar',
      'MuiListItemText',
      'MuiListSubheader',
    ],
    { status: 'stable' },
  ),
  material(
    'data-display',
    11,
    'table',
    'Table',
    [
      'MuiTable',
      'MuiTableContainer',
      'MuiTableHead',
      'MuiTableBody',
      'MuiTableFooter',
      'MuiTableRow',
      'MuiTableCell',
      'MuiTablePagination',
      'MuiTableSortLabel',
    ],
    { status: 'stable' },
  ),
  material('data-display', 10, 'tooltip', 'Tooltip', ['MuiTooltip'], { status: 'stable' }),
  material('data-display', 10, 'typography', 'Typography', ['MuiTypography'], {
    status: 'stable',
  }),
  // Feedback
  material('feedback', 12, 'alert', 'Alert', ['MuiAlert', 'MuiAlertTitle'], { status: 'stable' }),
  material('feedback', 12, 'backdrop', 'Backdrop', ['MuiBackdrop'], { status: 'stable' }),
  material(
    'feedback',
    12,
    'dialog',
    'Dialog',
    ['MuiDialog', 'MuiDialogTitle', 'MuiDialogContent', 'MuiDialogContentText', 'MuiDialogActions'],
    { status: 'stable' },
  ),
  material('feedback', 12, 'progress', 'Progress', ['MuiCircularProgress', 'MuiLinearProgress'], {
    status: 'stable',
  }),
  material('feedback', 12, 'skeleton', 'Skeleton', ['MuiSkeleton'], { status: 'stable' }),
  material('feedback', 12, 'snackbar', 'Snackbar', ['MuiSnackbar', 'MuiSnackbarContent'], {
    status: 'stable',
  }),
  // Surfaces
  material(
    'surfaces',
    13,
    'accordion',
    'Accordion',
    ['MuiAccordion', 'MuiAccordionSummary', 'MuiAccordionDetails', 'MuiAccordionActions'],
    { status: 'stable' },
  ),
  material('surfaces', 13, 'app-bar', 'App Bar', ['MuiAppBar', 'MuiToolbar'], { status: 'stable' }),
  material(
    'surfaces',
    13,
    'card',
    'Card',
    [
      'MuiCard',
      'MuiCardHeader',
      'MuiCardMedia',
      'MuiCardContent',
      'MuiCardActions',
      'MuiCardActionArea',
    ],
    { status: 'stable' },
  ),
  material('surfaces', 13, 'paper', 'Paper', ['MuiPaper'], { status: 'stable' }),
  // Navigation
  material(
    'navigation',
    14,
    'bottom-navigation',
    'Bottom Navigation',
    ['MuiBottomNavigation', 'MuiBottomNavigationAction'],
    { status: 'stable' },
  ),
  material('navigation', 14, 'breadcrumbs', 'Breadcrumbs', ['MuiBreadcrumbs'], {
    status: 'stable',
  }),
  material('navigation', 14, 'drawer', 'Drawer', ['MuiDrawer', 'MuiSwipeableDrawer'], {
    status: 'stable',
  }),
  material('navigation', 14, 'link', 'Link', ['MuiLink'], { status: 'stable' }),
  material('navigation', 15, 'menu', 'Menu', ['MuiMenu', 'MuiMenuList'], { status: 'stable' }),
  material(
    'navigation',
    15,
    'menubar',
    'Menubar',
    [
      'MuiMenubar',
      'MuiMenubarMenu',
      'MuiMenubarItem',
      'MuiMenubarCheckboxItem',
      'MuiMenubarRadioGroup',
      'MuiMenubarRadioItem',
      'MuiMenubarSeparator',
      'MuiMenubarGroup',
      'MuiMenubarSubmenu',
    ],
    { status: 'stable' },
  ),
  material('navigation', 14, 'pagination', 'Pagination', ['MuiPagination', 'MuiPaginationItem'], {
    status: 'stable',
  }),
  material(
    'navigation',
    15,
    'speed-dial',
    'Speed Dial',
    ['MuiSpeedDial', 'MuiSpeedDialAction', 'MuiSpeedDialIcon'],
    { status: 'stable' },
  ),
  material(
    'navigation',
    15,
    'stepper',
    'Stepper',
    [
      'MuiStepper',
      'MuiStep',
      'MuiStepLabel',
      'MuiStepButton',
      'MuiStepContent',
      'MuiStepConnector',
      'MuiStepIcon',
      'MuiMobileStepper',
    ],
    { status: 'stable' },
  ),
  material(
    'navigation',
    15,
    'tabs',
    'Tabs',
    ['MuiTabs', 'MuiTab', 'MuiTabScrollButton', 'MuiTabContext', 'MuiTabList', 'MuiTabPanel'],
    {
      status: 'stable',
    },
  ),
  // Layout
  material('layout', 16, 'box', 'Box', ['MuiBox'], { status: 'stable' }),
  material('layout', 16, 'container', 'Container', ['MuiContainer'], { status: 'stable' }),
  material('layout', 16, 'grid', 'Grid', ['MuiGrid'], { status: 'stable' }),
  material(
    'layout',
    16,
    'image-list',
    'Image List',
    ['MuiImageList', 'MuiImageListItem', 'MuiImageListItemBar', 'MuiImageListItemImg'],
    { status: 'stable' },
  ),
  material('layout', 16, 'stack', 'Stack', ['MuiStack'], { status: 'stable' }),
  // Utils
  material('utils', 17, 'click-away-listener', 'Click-Away Listener', ['MuiClickAwayListener'], {
    status: 'stable',
  }),
  material(
    'utils',
    17,
    'css-baseline',
    'CSS Baseline',
    ['MuiCssBaseline', 'MuiScopedCssBaseline', 'MuiGlobalStyles'],
    { status: 'stable' },
  ),
  material('utils', 17, 'dark-mode', 'Dark mode', ['injectColorScheme'], {
    mui: `${MATERIAL}customization/dark-mode/`,
    status: 'stable',
  }),
  material('utils', 17, 'modal', 'Modal', ['MuiModal'], { status: 'stable' }),
  material('utils', 17, 'no-ssr', 'No SSR', ['MuiNoSsr'], { status: 'stable' }),
  material('utils', 17, 'popover', 'Popover', ['MuiPopover'], { status: 'stable' }),
  material('utils', 17, 'popper', 'Popper', ['MuiPopper'], { status: 'stable' }),
  material('utils', 17, 'portal', 'Portal', ['MuiPortal'], { status: 'stable' }),
  material(
    'utils',
    17,
    'transitions',
    'Transitions',
    ['MuiCollapse', 'MuiFade', 'MuiGrow', 'MuiSlide', 'MuiZoom'],
    { status: 'stable' },
  ),
  material('utils', 17, 'use-media-query', 'Media queries', ['muiMediaQuery'], {
    status: 'stable',
  }),
  // Lab
  material('lab', 19, 'masonry', 'Masonry', ['MuiMasonry', 'MuiMasonryItem'], {
    status: 'experimental',
  }),
  material(
    'lab',
    19,
    'timeline',
    'Timeline',
    [
      'MuiTimeline',
      'MuiTimelineItem',
      'MuiTimelineSeparator',
      'MuiTimelineConnector',
      'MuiTimelineContent',
      'MuiTimelineDot',
      'MuiTimelineOppositeContent',
    ],
    { status: 'experimental' },
  ),
  // Data Grid
  x(
    'data-grid',
    20,
    'data-grid',
    'Data Grid',
    [
      'MuiDataGrid',
      'MuiGridCell',
      'MuiGridEditCell',
      'MuiGridHeader',
      'MuiGridSlot',
      'injectGridApiRef',
    ],
    'react-data-grid/',
    { status: 'in-progress' },
  ),
  x(
    'data-grid',
    20,
    'data-grid-toolbar',
    'Data Grid Toolbar',
    [
      'MuiGridToolbar',
      'MuiGridToolbarButton',
      'MuiGridColumnsPanelTrigger',
      'MuiGridFilterPanelTrigger',
      'MuiGridExportCsv',
      'MuiGridExportPrint',
      'MuiGridQuickFilter',
      'MuiGridQuickFilterControl',
      'MuiGridQuickFilterClear',
      'MuiGridQuickFilterTrigger',
    ],
    'react-data-grid/components/toolbar/',
    { status: 'in-progress' },
  ),
  // Date and Time Pickers
  x(
    'date-pickers',
    22,
    'date-pickers-quickstart',
    'Date and Time Pickers',
    ['withDatePickers', 'MuiLocalizationProvider'],
    'react-date-pickers/quickstart/',
    { status: 'in-progress' },
  ),
  x(
    'date-pickers',
    22,
    'date-components',
    'Date Picker',
    [
      'MuiDatePicker',
      'MuiDesktopDatePicker',
      'MuiMobileDatePicker',
      'MuiStaticDatePicker',
      'MuiDateCalendar',
      'MuiMonthCalendar',
      'MuiYearCalendar',
      'MuiPickerDay',
    ],
    'react-date-pickers/date-picker/',
    { ...control, status: 'in-progress' },
  ),
  x(
    'date-pickers',
    22,
    'date-fields',
    'Date and Time Fields',
    ['MuiDateField', 'MuiTimeField', 'MuiDateTimeField'],
    'react-date-pickers/fields/',
    { ...control, status: 'in-progress' },
  ),
  x(
    'date-pickers',
    23,
    'time-components',
    'Time Picker',
    [
      'MuiTimePicker',
      'MuiDesktopTimePicker',
      'MuiMobileTimePicker',
      'MuiStaticTimePicker',
      'MuiTimeClock',
      'MuiDigitalClock',
      'MuiMultiSectionDigitalClock',
    ],
    'react-date-pickers/time-picker/',
    { ...control, status: 'in-progress' },
  ),
  x(
    'date-pickers',
    23,
    'date-time-components',
    'Date Time Picker',
    [
      'MuiDateTimePicker',
      'MuiDesktopDateTimePicker',
      'MuiMobileDateTimePicker',
      'MuiStaticDateTimePicker',
    ],
    'react-date-pickers/date-time-picker/',
    { ...control, status: 'in-progress' },
  ),
  // Charts
  x('charts', 25, 'bars', 'Bar Chart', ['MuiBarChart'], 'react-charts/bars/', inProgress),
  x('charts', 25, 'lines', 'Line Chart', ['MuiLineChart'], 'react-charts/lines/', inProgress),
  x('charts', 25, 'pie', 'Pie Chart', ['MuiPieChart'], 'react-charts/pie/', inProgress),
  x(
    'charts',
    25,
    'scatter',
    'Scatter Chart',
    ['MuiScatterChart'],
    'react-charts/scatter/',
    inProgress,
  ),
  x(
    'charts',
    25,
    'sparkline',
    'Sparkline',
    ['MuiSparkLineChart'],
    'react-charts/sparkline/',
    inProgress,
  ),
  x(
    'charts',
    25,
    'gauge',
    'Gauge',
    [
      'MuiGauge',
      'MuiGaugeContainer',
      'MuiGaugeReferenceArc',
      'MuiGaugeValueArc',
      'MuiGaugeValueText',
    ],
    'react-charts/gauge/',
    inProgress,
  ),
  x('charts', 25, 'radar', 'Radar Chart', ['MuiRadarChart'], 'react-charts/radar/', inProgress),
  x(
    'charts',
    26,
    'radial',
    'Radial Axes',
    [
      'MuiChartsRadialDataProvider',
      'MuiChartsRotationAxis',
      'MuiChartsRadiusAxis',
      'MuiChartsRadialGrid',
    ],
    'react-charts/radial-axes/',
    inProgress,
  ),
  x(
    'charts',
    26,
    'charts-composition',
    'Chart composition',
    [
      'MuiChartsDataProvider',
      'MuiChartsContainer',
      'MuiChartsWrapper',
      'MuiChartsSurface',
      'MuiBarPlot',
      'MuiLinePlot',
      'MuiAreaPlot',
      'MuiMarkPlot',
      'MuiScatterPlot',
      'MuiPiePlot',
      'MuiChartsXAxis',
      'MuiChartsYAxis',
      'MuiChartsGrid',
      'MuiChartsLegend',
      'MuiChartsTooltip',
      'MuiChartsReferenceLine',
      'MuiChartsAxisHighlight',
      'MuiChartsClipPath',
    ],
    'react-charts/composition/',
    inProgress,
  ),
  // Tree View
  x(
    'tree-view',
    27,
    'simple-tree-view',
    'Simple Tree View',
    ['MuiSimpleTreeView', 'MuiTreeItem'],
    'react-tree-view/simple-tree-view/items/',
    inProgress,
  ),
  x(
    'tree-view',
    27,
    'rich-tree-view',
    'Rich Tree View',
    ['MuiRichTreeView', 'injectTreeViewApiRef'],
    'react-tree-view/rich-tree-view/items/',
    inProgress,
  ),
  // Scheduler and Chat (pre-release upstream)
  x(
    'scheduler',
    28,
    'event-calendar',
    'Event Calendar',
    ['MuiEventCalendar', 'injectEventCalendarApiRef'],
    'react-scheduler/event-calendar/',
    inProgress,
  ),
  x('chat', 29, 'chat-box', 'Chat Box', ['MuiChatBox'], 'react-chat/', inProgress),
];

/** The section of an entry. */
export function sectionOf(entry: CatalogEntry): CatalogSection {
  const section = SECTIONS.find((s) => s.id === entry.section);
  if (!section) throw new Error(`Unknown catalog section "${entry.section}" of "${entry.id}"`);
  return section;
}

/** The route of an entry's page, without the site base: `material/inputs/button`. */
export function routeOf(entry: CatalogEntry): string {
  return `${sectionOf(entry).route}/${entry.id}`;
}

/** The name of an entry's preview image (`public/previews/<name>-light.png`): `planned` without a page. */
export function previewOf(entry: CatalogEntry): string {
  return entry.status === 'planned' ? 'planned' : entry.id;
}
