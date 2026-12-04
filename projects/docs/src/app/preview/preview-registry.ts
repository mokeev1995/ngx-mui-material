import type { Type } from '@angular/core';

/**
 * The hero demo of each page, by catalog id: shown alone by `/preview/<id>` and captured as the
 * gallery image by `npm run docs:previews`. A page gets an entry when its first demo is written.
 */
export const PREVIEWS: Readonly<Record<string, () => Promise<Type<unknown>>>> = {
  avatar: () =>
    import('../pages/material/data-display/avatar/demos/avatar-basic-demo').then(
      (m) => m.AvatarBasicDemo,
    ),
  badge: () =>
    import('../pages/material/data-display/badge/demos/badge-color-demo').then(
      (m) => m.BadgeColorDemo,
    ),
  chip: () =>
    import('../pages/material/data-display/chip/demos/chip-actions-demo').then(
      (m) => m.ChipActionsDemo,
    ),
  divider: () =>
    import('../pages/material/data-display/divider/demos/divider-text-demo').then(
      (m) => m.DividerTextDemo,
    ),
  alert: () =>
    import('../pages/material/feedback/alert/demos/alert-description-demo').then(
      (m) => m.AlertDescriptionDemo,
    ),
  backdrop: () =>
    import('../pages/material/feedback/backdrop/demos/backdrop-container-demo').then(
      (m) => m.BackdropContainerDemo,
    ),
  dialog: () =>
    import('../pages/material/feedback/dialog/demos/dialog-anatomy-demo').then(
      (m) => m.DialogAnatomyDemo,
    ),
  progress: () =>
    import('../pages/material/feedback/progress/demos/progress-label-demo').then(
      (m) => m.ProgressLabelDemo,
    ),
  skeleton: () =>
    import('../pages/material/feedback/skeleton/demos/skeleton-basic-demo').then(
      (m) => m.SkeletonBasicDemo,
    ),
  snackbar: () =>
    import('../pages/material/feedback/snackbar/demos/snackbar-content-demo').then(
      (m) => m.SnackbarContentDemo,
    ),
  accordion: () =>
    import('../pages/material/surfaces/accordion/demos/accordion-basic-demo').then(
      (m) => m.AccordionBasicDemo,
    ),
  'app-bar': () =>
    import('../pages/material/surfaces/app-bar/demos/app-bar-basic-demo').then(
      (m) => m.AppBarBasicDemo,
    ),
  card: () =>
    import('../pages/material/surfaces/card/demos/card-header-demo').then((m) => m.CardHeaderDemo),
  box: () =>
    import('../pages/material/layout/box/demos/box-basic-demo').then((m) => m.BoxBasicDemo),
  container: () =>
    import('../pages/material/layout/container/demos/container-basic-demo').then(
      (m) => m.ContainerBasicDemo,
    ),
  grid: () =>
    import('../pages/material/layout/grid/demos/grid-breakpoints-demo').then(
      (m) => m.GridBreakpointsDemo,
    ),
  stack: () =>
    import('../pages/material/layout/stack/demos/stack-dividers-demo').then(
      (m) => m.StackDividersDemo,
    ),
  'image-list': () =>
    import('../pages/material/layout/image-list/demos/image-list-title-bar-demo').then(
      (m) => m.ImageListTitleBarDemo,
    ),
  paper: () =>
    import('../pages/material/surfaces/paper/demos/paper-basic-demo').then((m) => m.PaperBasicDemo),
  'bottom-navigation': () =>
    import('../pages/material/navigation/bottom-navigation/demos/bottom-navigation-basic-demo').then(
      (m) => m.BottomNavigationBasicDemo,
    ),
  breadcrumbs: () =>
    import('../pages/material/navigation/breadcrumbs/demos/breadcrumbs-basic-demo').then(
      (m) => m.BreadcrumbsBasicDemo,
    ),
  drawer: () =>
    import('../pages/material/navigation/drawer/demos/drawer-permanent-demo').then(
      (m) => m.DrawerPermanentDemo,
    ),
  link: () =>
    import('../pages/material/navigation/link/demos/link-underline-demo').then(
      (m) => m.LinkUnderlineDemo,
    ),
  pagination: () =>
    import('../pages/material/navigation/pagination/demos/pagination-variants-demo').then(
      (m) => m.PaginationVariantsDemo,
    ),
  menu: () =>
    import('../pages/material/navigation/menu/demos/menu-list-demo').then((m) => m.MenuListDemo),
  menubar: () =>
    import('../pages/material/navigation/menubar/demos/menubar-basic-demo').then(
      (m) => m.MenubarBasicDemo,
    ),
  'data-grid': () =>
    import('../pages/x/data-grid/data-grid/demos/data-grid-basic-demo').then(
      (m) => m.DataGridBasicDemo,
    ),
  'data-grid-toolbar': () =>
    import('../pages/x/data-grid/data-grid-toolbar/demos/data-grid-toolbar-basic-demo').then(
      (m) => m.DataGridToolbarBasicDemo,
    ),
  'date-pickers-quickstart': () =>
    import('../pages/x/date-pickers/date-pickers-quickstart/demos/date-pickers-quickstart-basic-demo').then(
      (m) => m.DatePickersQuickstartBasicDemo,
    ),
  'date-components': () =>
    import('../pages/x/date-pickers/date-components/demos/date-components-static-demo').then(
      (m) => m.DateComponentsStaticDemo,
    ),
  'time-components': () =>
    import('../pages/x/date-pickers/time-components/demos/time-components-static-demo').then(
      (m) => m.TimeComponentsStaticDemo,
    ),
  'date-time-components': () =>
    import('../pages/x/date-pickers/date-time-components/demos/date-time-components-static-demo').then(
      (m) => m.DateTimeComponentsStaticDemo,
    ),
  'date-fields': () =>
    import('../pages/x/date-pickers/date-fields/demos/date-fields-basic-demo').then(
      (m) => m.DateFieldsBasicDemo,
    ),
  bars: () => import('../pages/x/charts/bars/demos/bars-basic-demo').then((m) => m.BarsBasicDemo),
  lines: () => import('../pages/x/charts/lines/demos/lines-area-demo').then((m) => m.LinesAreaDemo),
  pie: () => import('../pages/x/charts/pie/demos/pie-donut-demo').then((m) => m.PieDonutDemo),
  scatter: () =>
    import('../pages/x/charts/scatter/demos/scatter-basic-demo').then((m) => m.ScatterBasicDemo),
  sparkline: () =>
    import('../pages/x/charts/sparkline/demos/sparkline-basic-demo').then(
      (m) => m.SparklineBasicDemo,
    ),
  gauge: () =>
    import('../pages/x/charts/gauge/demos/gauge-basic-demo').then((m) => m.GaugeBasicDemo),
  radar: () =>
    import('../pages/x/charts/radar/demos/radar-multi-demo').then((m) => m.RadarMultiDemo),
  radial: () =>
    import('../pages/x/charts/radial/demos/radial-basic-demo').then((m) => m.RadialBasicDemo),
  'charts-composition': () =>
    import('../pages/x/charts/charts-composition/demos/charts-composition-container-demo').then(
      (m) => m.ChartsCompositionContainerDemo,
    ),
  'simple-tree-view': () =>
    import('../pages/x/tree-view/simple-tree-view/demos/simple-tree-view-selection-demo').then(
      (m) => m.SimpleTreeViewSelectionDemo,
    ),
  'rich-tree-view': () =>
    import('../pages/x/tree-view/rich-tree-view/demos/rich-tree-view-items-demo').then(
      (m) => m.RichTreeViewItemsDemo,
    ),
  'event-calendar': () =>
    import('../pages/x/scheduler/event-calendar/demos/event-calendar-basic-demo').then(
      (m) => m.EventCalendarBasicDemo,
    ),
  'chat-box': () =>
    import('../pages/x/chat/chat-box/demos/chat-box-basic-demo').then((m) => m.ChatBoxBasicDemo),
  masonry: () =>
    import('../pages/material/lab/masonry/demos/masonry-basic-demo').then(
      (m) => m.MasonryBasicDemo,
    ),
  timeline: () =>
    import('../pages/material/lab/timeline/demos/timeline-opposite-demo').then(
      (m) => m.TimelineOppositeDemo,
    ),
  tabs: () =>
    import('../pages/material/navigation/tabs/demos/tabs-basic-demo').then((m) => m.TabsBasicDemo),
  stepper: () =>
    import('../pages/material/navigation/stepper/demos/stepper-basic-demo').then(
      (m) => m.StepperBasicDemo,
    ),
  'speed-dial': () =>
    import('../pages/material/navigation/speed-dial/demos/speed-dial-basic-demo').then(
      (m) => m.SpeedDialBasicDemo,
    ),
  list: () =>
    import('../pages/material/data-display/list/demos/list-folder-demo').then(
      (m) => m.ListFolderDemo,
    ),
  table: () =>
    import('../pages/material/data-display/table/demos/table-dense-demo').then(
      (m) => m.TableDenseDemo,
    ),
  icons: () =>
    import('../pages/material/data-display/icons/demos/icons-svg-icon-demo').then(
      (m) => m.IconsSvgIconDemo,
    ),
  'material-icons': () =>
    import('../pages/material/data-display/material-icons/demos/material-icons-search-demo').then(
      (m) => m.MaterialIconsSearchDemo,
    ),
  tooltip: () =>
    import('../pages/material/data-display/tooltip/demos/tooltip-positioned-demo').then(
      (m) => m.TooltipPositionedDemo,
    ),
  typography: () =>
    import('../pages/material/data-display/typography/demos/typography-types-demo').then(
      (m) => m.TypographyTypesDemo,
    ),
  button: () =>
    import('../pages/material/inputs/button/demos/button-basic-demo').then(
      (m) => m.ButtonBasicDemo,
    ),
  'button-group': () =>
    import('../pages/material/inputs/button-group/demos/button-group-basic-demo').then(
      (m) => m.ButtonGroupBasicDemo,
    ),
  'floating-action-button': () =>
    import('../pages/material/inputs/floating-action-button/demos/floating-action-button-basic-demo').then(
      (m) => m.FloatingActionButtonBasicDemo,
    ),
  autocomplete: () =>
    import('../pages/material/inputs/autocomplete/demos/autocomplete-basic-demo').then(
      (m) => m.AutocompleteBasicDemo,
    ),
  select: () =>
    import('../pages/material/inputs/select/demos/select-basic-demo').then(
      (m) => m.SelectBasicDemo,
    ),
  checkbox: () =>
    import('../pages/material/inputs/checkbox/demos/checkbox-basic-demo').then(
      (m) => m.CheckboxBasicDemo,
    ),
  'radio-group': () =>
    import('../pages/material/inputs/radio-group/demos/radio-group-basic-demo').then(
      (m) => m.RadioGroupBasicDemo,
    ),
  rating: () =>
    import('../pages/material/inputs/rating/demos/rating-basic-demo').then(
      (m) => m.RatingBasicDemo,
    ),
  'transfer-list': () =>
    import('../pages/material/inputs/transfer-list/demos/transfer-list-basic-demo').then(
      (m) => m.TransferListBasicDemo,
    ),
  'number-field': () =>
    import('../pages/material/inputs/number-field/demos/number-field-basic-demo').then(
      (m) => m.NumberFieldBasicDemo,
    ),
  slider: () =>
    import('../pages/material/inputs/slider/demos/slider-continuous-demo').then(
      (m) => m.SliderContinuousDemo,
    ),
  switch: () =>
    import('../pages/material/inputs/switch/demos/switch-basic-demo').then(
      (m) => m.SwitchBasicDemo,
    ),
  'text-field': () =>
    import('../pages/material/inputs/text-field/demos/text-field-basic-demo').then(
      (m) => m.TextFieldBasicDemo,
    ),
  'textarea-autosize': () =>
    import('../pages/material/inputs/textarea-autosize/demos/textarea-autosize-basic-demo').then(
      (m) => m.TextareaAutosizeBasicDemo,
    ),
  'toggle-button': () =>
    import('../pages/material/inputs/toggle-button/demos/toggle-button-basic-demo').then(
      (m) => m.ToggleButtonBasicDemo,
    ),
  'click-away-listener': () =>
    import('../pages/material/utils/click-away-listener/demos/click-away-listener-basic-demo').then(
      (m) => m.ClickAwayListenerBasicDemo,
    ),
  'css-baseline': () =>
    import('../pages/material/utils/css-baseline/demos/css-baseline-scoped-demo').then(
      (m) => m.CssBaselineScopedDemo,
    ),
  'dark-mode': () =>
    import('../pages/material/utils/dark-mode/demos/dark-mode-basic-demo').then(
      (m) => m.DarkModeBasicDemo,
    ),
  modal: () =>
    import('../pages/material/utils/modal/demos/modal-basic-demo').then((m) => m.ModalBasicDemo),
  'no-ssr': () =>
    import('../pages/material/utils/no-ssr/demos/no-ssr-basic-demo').then((m) => m.NoSsrBasicDemo),
  popover: () =>
    import('../pages/material/utils/popover/demos/popover-hover-demo').then(
      (m) => m.PopoverHoverDemo,
    ),
  popper: () =>
    import('../pages/material/utils/popper/demos/popper-placement-demo').then(
      (m) => m.PopperPlacementDemo,
    ),
  portal: () =>
    import('../pages/material/utils/portal/demos/portal-basic-demo').then((m) => m.PortalBasicDemo),
  transitions: () =>
    import('../pages/material/utils/transitions/demos/transitions-fade-demo').then(
      (m) => m.TransitionsFadeDemo,
    ),
  'use-media-query': () =>
    import('../pages/material/utils/use-media-query/demos/use-media-query-basic-demo').then(
      (m) => m.UseMediaQueryBasicDemo,
    ),
};
