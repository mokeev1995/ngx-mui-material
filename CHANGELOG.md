# Changelog

All notable changes to `ngx-mui-material` are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-05

First stable release. It contains the changes of the release candidates: Angular wrappers for Material UI, Lab, Data Grid, Date and Time Pickers, Charts, Tree View, Scheduler and Chat, forms integration, the theme and styled-engine providers, the `ng add` schematic and the bilingual documentation site. From this version on the public API follows Semantic Versioning. Scheduler and Chat build on MUI pre-releases and stay experimental.

## [1.0.0-rc.3] - 2026-12-05

### Fixed

- Docs: the Menu page no longer renders a permanently open menu (a stray dropdown in the top-left corner that covered the page, locked scrolling and hid the page from assistive technology); the playground now uses the menu list.
- Docs: the footer is limited to the content area and no longer runs under the sidebar on any screen width.

### Added

- Docs: Chat Box package inventory.
- Docs: Button Third-party routing library and Typography Theme sections.
- Docs: Icons sections Third-party icon fonts and Creating an SVG icon.
- Demos: List Interactive.
- Demos: Drawer Clipped under the app bar.
- Demos: App Bar Hide on scroll and Back to top.
- Docs: Chat Box sections Overview, Accessibility, Error handling, Customization and Advanced.
- Docs: Event Calendar sections Overview, Navigation, Drag and resize, Editing and the event dialog, Responsiveness, Preferences and Accessibility.
- Docs: Tree View section Item customization.
- Docs: Date Pickers sections Lifecycle, Accessibility, Calendar systems, Custom layout and field, and Range pickers.
- Docs: Chart guides page with live examples of the legend, tooltip, axes, dataset, highlighting, toolbar and localization, plus notes on accessibility, brush, performance, CSP and Data Grid integration.
- Demos: Floating action button Animation, Button group Split button, Progress Interactive integration, Skeleton Facebook-style card, Card Complex interaction.

## [1.0.0-rc.2] - 2026-12-04

### Fixed

- Docs: the Material Icons font was missing from the site build, so the Font icons demo showed ligature names; the Menu playground no longer locks page scrolling.

## [1.0.0-rc.1] - 2026-12-04

Release candidate: the API is frozen for 1.0; only fixes follow until the stable release.

## [1.0.0-beta.2] - 2026-12-04

### Added

- Date Pickers demos Timezones, Shortcuts and Opening button; Tree View Accessibility, Scheduler Timezones and Editions, Chat Backend sections.
- Drawer demos Persistent and Mini variant; Link Accessibility; Bottom Navigation Fixed positioning; Menu demos Account and Customization; Stepper demo Customized; Speed Dial demo Direction; Breadcrumbs demo Customization.
- Dialog demos Transitions, Customization and Choices; Alert demo Transition; Snackbar demos Transitions and Floating action button; Progress demo Delay; Skeleton demo Video card; Accordion demos Customization and Transition; Card demo UI controls; App Bar demo Fixed placement.
- List demos Switch list, Align items, Gutters and Customization; Table demos Column grouping, Selecting rows and Customization; Autocomplete demos Fixed options, Custom filter, Search as you type and Checkboxes; Select demo Customization.
- Chip demos Multiline chip and Customization; Typography demo Variant mapping.
- Checkbox demos Icon and Customization; Switch demo Customization.
- Speed Dial demos Persistent tooltips and Custom open icon.
- Stepper demos Linear with optional steps, Alternative label and Error step; Tabs demos Wrapped labels and Accessibility panels.

## [1.0.0-beta.1] - 2026-12-04

Versioning moves from `0.1.0-beta.N` to `1.0.0-beta.N`: the API is the one planned for `1.0.0`, and the pre-releases now count towards it.

### Added

- Transfer List page: a recipe from `List`, `Checkbox` and `Button` (MUI has no such component), EN and RU, with a demo and previews.
- Menu demos Positioned, Dense, Change transition and Context menu.
- Modal demo Keep mounted and Popper demo Virtual element.
- Tooltip demos Transitions, Triggers, Distance and Customization.
- Slider demos With an input field, Minimum distance and Non-linear scale; Divider demo Subheader dividers.
- Grid demos Nested, Offset and Columns, Container demo Breakpoints.
- The guide Content and slots describes the limits of collected children (only `click` reaches a binding on them).

## [0.1.0-beta.3] - 2026-12-04

### Added

- `withMuiFormErrors({ pendingLabel })`: the accessible name of the `pending` progress indicator of text fields can be translated.

### Fixed

- The text of the selected item of `mui-select` and the text of `mui-divider` are known when the page is rendered on the server (before: an empty select and a divider rendered as if it had no text until hydration).

### Changed

- The Text Field page: the stale note about `select` is replaced by a demo; the gallery filter is a `mui-text-field`.

## [0.1.0-beta.2] - 2026-12-04

### Added

- `mui-number-field` (new entry point `ngx-mui-material/number-field`, optional peer `@base-ui/react`): a number field on Base UI's `NumberField` in Material UI's look, a `number | null` form control with step buttons, arrow keys, wheel, `min`/`max`/`step`, `format` and `locale` (ADR 0012).
- `withMuiFormErrors()` accepts a function (run in an injection context, read on every message), so error messages follow a change of language at runtime.
- Tests for changing the locale of the date pickers at runtime (month names, field format, texts, validation messages) without a reload.

### Changed

- README rewritten for npm: current status, install channels, absolute links, entry points.

## [0.1.0-beta.1] - 2026-12-04

### Added

- Tests of server rendering of the docs (every guide, the registration form with and without JavaScript) and accessibility checks of every guide and the Russian build.
- Compatibility matrix and bundle notes in _Supported platforms_, longer FAQ, _sx and className_ and _Server rendering_ guides (EN + RU).
- `ng add` smoke test runs on Angular 22 and `latest` in CI (`--angular=`), checks the bundle size (about 190 kB gzipped for one button) and that unused entry points are tree-shaken out.

## [0.1.0-alpha.8] - 2026-12-04

### Added

- `ngx-mui-material/x-chat` (`@mui/x-chat` 9 alpha, experimental): `mui-chat-box` with `[(messages)]`, `[(conversations)]`, `[(activeConversationId)]`, `[(composerValue)]` and the `finish`, `errored`, `toolCall`, `data` events. `ng add --packages=x-chat`. Docs page Chat Box (basic, conversations, controlled state, appearance, suggestions, localization, events).

## [0.1.0-alpha.7] - 2026-12-04

### Added

- `ngx-mui-material/x-scheduler` (`@mui/x-scheduler` 9 beta, experimental): `mui-event-calendar` and `injectEventCalendarApiRef()`. `ng add --packages=x-scheduler`. Docs page Event Calendar (views, events, resources, read-only, localization, API ref).

## [0.1.0-alpha.6] - 2026-12-04

### Added

- `ngx-mui-material/x-tree-view` (`@mui/x-tree-view` Community): `mui-simple-tree-view` with `mui-tree-item` (items nested in the template), `mui-rich-tree-view` (items as data, label editing) and `injectTreeViewApiRef()`. `ng add --packages=x-tree-view`. Docs pages: Tree View overview, Simple Tree View, Rich Tree View and the Pro features note.

## [0.1.0-alpha.5] - 2026-12-03

### Added

- `ngx-mui-material/x-charts`: chart composition. `mui-charts-container`, `mui-charts-data-provider`, `mui-charts-surface`, `mui-charts-wrapper`, the plots (`mui-bar-plot`, `mui-line-plot`, `mui-area-plot`, `mui-mark-plot`, `mui-scatter-plot`, `mui-pie-plot`), `mui-charts-x-axis`, `mui-charts-y-axis`, `mui-charts-grid`, `mui-charts-legend`, `mui-charts-tooltip`, `mui-charts-reference-line`, `mui-charts-axis-highlight`, `mui-charts-clip-path`, and the radial axes (`mui-charts-radial-data-provider`, `mui-charts-rotation-axis`, `mui-charts-radius-axis`, `mui-charts-radial-grid`). Docs pages "Chart composition" and "Radial axes".

## [0.1.0-alpha.4] - 2026-12-03

### Added

- Charts in `ngx-mui-material/x-charts` (`@mui/x-charts`, Community): `MuiBarChart`, `MuiLineChart`, `MuiPieChart`, `MuiScatterChart`, `MuiSparkLineChart`, `MuiRadarChart`, `MuiGauge` and `MuiGaugeContainer` with its parts `MuiGaugeReferenceArc`, `MuiGaugeValueArc` and `MuiGaugeValueText` (drawn inside the container's SVG). Data and options are inputs, `[(highlightedItem)]`, `[(highlightedAxis)]`, `[(hiddenItems)]`, `[(tooltipItem)]` and `[(tooltipAxis)]` are two-way, clicks are outputs (`itemClick`, `axisClick`, `markClick`, `lineClick`, `areaClick`). Pages Charts overview, Bar, Line, Pie, Scatter, Sparkline, Gauge, Radar and Pro/Premium (EN/RU).
- `ng add ngx-mui-material --packages=x-charts` installs `@mui/x-charts`.

## [0.1.0-alpha.3] - 2026-12-03

### Added

- Forms guide: scenarios 8–14 (asynchronous validation, fields that depend on each other, dynamic fields, server errors, submit states, focus on the first invalid field, your own control) and the "Event registration" form with every control of the library, built three times: Signal Forms, Reactive Forms and template-driven, with a control panel (implementation, `variant`, `size`, when errors show, what the fake server answers). EN/RU, with end-to-end tests of all three versions.
- `check:catalog` fails when a form control is missing from one of the three versions of the registration form.

### Fixed

- `mui-autocomplete` with `multiple` no longer throws when the form gives it `null` (`ngModel` starts with `null`); it shows no chips.

## [0.1.0-alpha.2] - 2026-12-03

### Added

- Time and date-time components in `ngx-mui-material/x-date-pickers`: `MuiTimePicker`, `MuiDesktopTimePicker`, `MuiMobileTimePicker`, `MuiStaticTimePicker`, `MuiTimeClock`, `MuiDigitalClock`, `MuiMultiSectionDigitalClock`, `MuiDateTimePicker`, `MuiDesktopDateTimePicker`, `MuiMobileDateTimePicker`, `MuiStaticDateTimePicker`, `MuiTimeField` and `MuiDateTimeField` (all form controls, like the date components). Pages Time Picker and Date Time Picker, `MuiTimeField` and `MuiDateTimeField` on the fields page, and guides on picker validation, localization and customization (EN/RU).
- `injectMuiParseErrors(errors)`: a control reports the errors it finds in its own input as errors of the form control (Reactive Forms, `ngModel` and Signal Forms). The pickers and fields use it: the reason `(errored)` reports (`minDate`, `maxDate`, `invalidDate`, `minTime` …) is now also a key of `control.errors` / an error `kind` of the Signal Forms field. English default messages for these keys in `withMuiFormErrors`.

## [0.1.0-alpha.1] - 2026-12-03

First public pre-release: the API may still change before 1.0.

### Added

- `ngx-mui-material/x-date-pickers` entry point (optional `@mui/x-date-pickers` peer): `withDatePickers({ dateAdapter, adapterLocale, dateFormats, localeText })` (a feature of `provideMui()`, always inside the theme), `MuiLocalizationProvider` for part of a page, and the date components `MuiDatePicker`, `MuiDesktopDatePicker`, `MuiMobileDatePicker`, `MuiStaticDatePicker`, `MuiDateCalendar`, `MuiMonthCalendar`, `MuiYearCalendar`, `MuiDateField` and `MuiPickerDay`. The value components are form controls (`[(value)]`, `formControlName`, `ngModel`, `[formField]`; error, required and disabled follow the form, touched on blur or close); `onError` is `(errored)`. `ng add --packages=x-date-pickers --dateAdapter=dayjs|date-fns|luxon|moment` installs the packages and adds `withDatePickers()`. Pages Quickstart, Date Picker and Date Field in English and Russian.
- `ngx-mui-material/x-data-grid` entry point (optional `@mui/x-data-grid` peer): `MuiDataGrid` (every prop an input; `x` + `onXChange` pairs are models: `sortModel`, `paginationModel`, `filterModel`, `rowSelectionModel`, `columnVisibilityModel`, `rowModesModel`, `cellModesModel`, `density`; `id` goes to the grid root), the templates `muiGridCell`, `muiGridEditCell`, `muiGridHeader` (merged into `columns`, which stay untouched) and `muiGridSlot` (`toolbar`, `noRowsOverlay`, `noResultsOverlay`, `loadingOverlay`, `footer`), `injectGridApiRef()` (`{ apiRef, ready }`), and the toolbar components `MuiGridToolbar`, `MuiGridToolbarButton`, `MuiGridColumnsPanelTrigger`, `MuiGridFilterPanelTrigger`, `MuiGridExportCsv`, `MuiGridExportPrint`, `MuiGridQuickFilter`, `MuiGridQuickFilterControl`, `MuiGridQuickFilterClear` and `MuiGridQuickFilterTrigger`. `ng add --packages=x-data-grid` installs `@mui/x-data-grid`. Pages Data Grid and Data Grid Toolbar in English and Russian.
- `ngx-mui-material/lab` entry point (optional `@mui/lab` peer, pre-release): `MuiMasonry` with `MuiMasonryItem` (MUI lays the items out as direct children, so the masonry renders them), `MuiTimeline` with `MuiTimelineItem`, `MuiTimelineSeparator`, `MuiTimelineConnector`, `MuiTimelineDot`, `MuiTimelineContent` and `MuiTimelineOppositeContent` (the timeline renders its items and an item its parts, as MUI looks for the opposite content among its children), and `MuiTabContext` (`[(value)]`) with `MuiTabList` (renders `mui-tab`s, `(changed)`) and `MuiTabPanel`. `ɵTABS_COLLECTOR` is exported from `ngx-mui-material/material` for the list. Pages Masonry and Timeline in English and Russian; the lab tab components are documented on the Tabs page ("Experimental API"), as on the MUI site.
- `ngx-mui-material/router` entry point (optional `@angular/router` peer): `MuiRouterLink` (`muiRouterLink`, with the inputs of Angular's `routerLink`: `queryParams`, `queryParamsHandling`, `fragment`, `preserveFragment`, `relativeTo`, `replaceUrl`, `skipLocationChange`, `state`, `info`, `target`) turns buttons, icon buttons, FABs, links, list item buttons, menu items, tabs, bottom navigation actions, card action areas and pagination items into real `<a href>` links that navigate through the Angular router; `MuiRouterLinkActive` (`muiRouterLinkActive`, `muiRouterLinkActiveOptions`, `ariaCurrentWhenActive`, `isActiveChange`) sets `aria-current` and, with `selected`, the `selected` prop. Router links guide and Router integration demos in Tabs, List, Bottom Navigation and Breadcrumbs (EN/RU).
- Data Grid feature pages in English and Russian (layout and virtualization, columns, rows, cells, editing, sorting, filtering, pagination, selection, export, accessibility and localization, server-side data, components, customization, resources, Pro and Premium plaques) with demos.
- `VERSION` constant.
- `provideMui(...features)` and `provideMuiScope(...features)` (route-level overrides) on top of `ngx-react-interop`; features `withMuiTheme(theme | () => theme)` (reactive, no remount), `withCssBaseline()`, `withStyledEngine({ injectFirst, key })` (Emotion cache with Angular's `CSP_NONCE`; `injectFirst` puts all MUI styles, global ones included, before the app's styles). Features apply in a fixed order whatever the argument order.
- `injectMuiTheme()` and `muiMediaQuery(query | (theme) => query)` (Angular counterpart of `useMediaQuery`, `false` on the server).
- `MUI_DOM_ATTRIBUTES` / `MuiDomAttributes`: `id`, `aria-*`, `title`, `tabindex`, `role`, `data-testid` move from a wrapper's host to the MUI element; `MUI_MANUAL_DOM_ATTRIBUTES` lets a wrapper place them itself. `[muiProps]` (`MuiProps`) passes any other prop.
- Form control primitives: `MuiFormControlBinding` host directive + `provideMuiValueHost()` (Reactive and template-driven forms without extra attributes; Signal Forms bind through `FormValueControl` / `FormCheckboxControl`), `injectMuiFieldState()` (disabled, read-only, required, pending, error and message from all form APIs) and `withMuiFormErrors({ messages, showWhen })`.
- `ngx-mui-material/testing`: `provideMuiTesting(...features)` (no transitions or ripples, `act()` environment, StrictMode) and `muiTestingTheme(theme)`.
- `ngx-mui-material/material` entry point with the button components: `MuiButton` (`mui-button`), `MuiIconButton`, `MuiButtonBase`, `MuiButtonGroup`, `MuiFab`, `MuiToggleButton` and `MuiToggleButtonGroup`. Every MUI prop is an input; `startIcon`/`endIcon` take `<ng-template reactSlot>`; buttons inside a group get the group's settings and their first / middle / last position, also with `@for`. `MuiToggleButtonGroup` is a form control (`[(value)]`, `formControlName`, `ngModel`, `[formField]`).
- `ng add ngx-mui-material`: installs the peer packages (versions from the library's own peer ranges), generates `mui-theme.ts` (`light` / `dark` / `system`), adds `provideMui(withMuiTheme, withCssBaseline, withMuiFormErrors)` to `app.config.ts` (and StrictMode on request), loads Roboto (Fontsource or Google Fonts) and optionally installs `@mui/icons-material`. Idempotent; rejects non-standalone applications and Angular older than 22.
- Text fields in `ngx-mui-material/material`: `MuiTextField`, `MuiInputBase`, `MuiInput`, `MuiFilledInput`, `MuiOutlinedInput` and `MuiTextareaAutosize` are form controls (`[(value)]`, `formControlName`, `ngModel`, `[formField]`): validation error as helper text, required asterisk, `disabled`, `readonly` and a progress indicator while `pending` follow the form. `MuiFormControl`, `MuiFormHelperText`, `MuiInputLabel`, `MuiInputAdornment` and `MuiFormLabel` complete the set. `TextField` takes `startAdornment` / `endAdornment` as a string or `<ng-template reactSlot>`; `id` and `aria-*` of the host go to the native `<input>`. `MuiNumberField` is not provided: `@mui/material` has no `NumberField`.
- Selection controls in `ngx-mui-material/material`: `MuiCheckbox` and `MuiSwitch` (`[(checked)]`), `MuiRadioGroup` with `MuiRadio`, `MuiSlider` and `MuiRating` (`[(value)]`) are form controls for Reactive, template-driven and Signal Forms. `MuiFormControlLabel` collects the `mui-checkbox`, `mui-switch` or `mui-radio` inside it; `MuiFormGroup` lays out a set. `id` and `aria-*` of the host go to the native `<input>`; the form's `disabled` reaches the radios of a group.
- Checkbox, Radio Group, Switch, Slider and Rating pages in English and Russian.
- Forms guide (sections 1-7), Text Field and Textarea Autosize pages in English and Russian.
- Release workflow with npm Trusted Publishing (OIDC).
- Selects and autocomplete in `ngx-mui-material/material`: `MuiSelect` (with `multiple`), `MuiNativeSelect` (options as data) and `MuiAutocomplete` (value, array with `multiple`, string with `freeSolo`; `(inputChange)`; `<ng-template #option>`) are form controls (`[(value)]`, `formControlName`, `ngModel`, `[formField]`). `mui-menu-item` is collected by `mui-select` and by `mui-text-field` with `select`. `createFilterOptions` is re-exported. Pages Select and Autocomplete (EN/RU).
- Data display in `ngx-mui-material/material`: `MuiAvatar` and `MuiAvatarGroup` (the group renders its avatars: `max`, `total`, `spacing`), `MuiBadge`, `MuiChip` (`[deletable]` shows the delete icon and `(delete)` reports it; `avatar`, `icon`, `deleteIcon` and `label` take `<ng-template reactSlot>`), `MuiDivider`, `MuiIcon`, `MuiSvgIcon` (the shape comes from `path`), `MuiTooltip` (content in an anchor `<span>`; `title` is a string or a template) and `MuiTypography`. Docs pages Avatar, Badge, Chip, Divider, Icons, Material Icons, Tooltip and Typography in English and Russian.

- Lists and tables in `ngx-mui-material/material`: `MuiList` with `MuiListItem`, `MuiListItemButton`, `MuiListSubheader` and `MuiDivider` (the list renders its rows: a plain `ul > li`, also with `@for`/`@if`), `MuiListItemIcon`, `MuiListItemAvatar`, `MuiListItemText`; `MuiTable` with `MuiTableContainer`, `MuiTableHead`, `MuiTableBody`, `MuiTableFooter`, `MuiTableRow`, `MuiTableCell` (`colSpan`, `rowSpan`), `MuiTablePagination` (`[(page)]`, `[(rowsPerPage)]`) and `MuiTableSortLabel` (a real `table > thead > tr > td`). The end action of a list item is `<ng-template #secondaryAction>`. Pages List and Table in English and Russian.
- A collected child (`ɵcollectableChild`) passes a click on its rendered element on to `(click)` on it, can shield its content from the parent's collector (a boundary) and checks its content only when it asks (`probe`).
- Feedback in `ngx-mui-material/material`: `MuiAlert` (`[closable]` shows the close button and `(closed)` reports it; `action` and `icon` take `<ng-template reactSlot>`) with `MuiAlertTitle`, `MuiBackdrop`, `MuiDialog` (portal on the body, `(closed)` with the reason) with `MuiDialogTitle`, `MuiDialogContent`, `MuiDialogContentText` and `MuiDialogActions`, `MuiCircularProgress`, `MuiLinearProgress`, `MuiSkeleton`, `MuiSnackbar` (`(closed)` with the reason, `autoHideDuration`) and `MuiSnackbarContent`. Pages Alert, Backdrop, Dialog, Progress, Skeleton and Snackbar in English and Russian.
- Surfaces in `ngx-mui-material/material`: `MuiAccordion` (`[(expanded)]`) with `MuiAccordionSummary` (`<ng-template #expandIcon>`), `MuiAccordionDetails` and `MuiAccordionActions` (the accordion renders them: MUI takes the first child as the summary), `MuiAppBar` with `MuiToolbar`, `MuiCard` with `MuiCardHeader`, `MuiCardMedia`, `MuiCardContent`, `MuiCardActions` and `MuiCardActionArea`, and `MuiPaper`. Pages Accordion, App Bar, Card and Paper in English and Russian.
- Navigation in `ngx-mui-material/material`: `MuiBottomNavigation` (`[(value)]`) with `MuiBottomNavigationAction` (`<ng-template #icon>`; the navigation renders its actions), `MuiBreadcrumbs` (collects the `mui-link` and `mui-typography` placed in it: separators, `maxItems`), `MuiLink` (`href`, `target`, `rel`), `MuiPagination` (`[(page)]`) with `MuiPaginationItem`, `MuiDrawer` (`(closed)` with the reason) and `MuiSwipeableDrawer` (`(opened)`, `(closed)`). `MuiTypography` is collectable by breadcrumbs. Pages Bottom Navigation, Breadcrumbs, Link, Pagination and Drawer in English and Russian.
- Navigation II in `ngx-mui-material/material`: `MuiMenu` (`[open]`, `[anchorEl]`, `(closed)` with the reason) and `MuiMenuList` collect `mui-menu-item`, `mui-divider` and `mui-list-subheader`; `MuiTabs` (`[(value)]`) with `MuiTab` (`<ng-template #icon>`) and `MuiTabScrollButton`; `MuiStepper` with `MuiStep`, `MuiStepLabel`, `MuiStepButton`, `MuiStepContent` (the stepper renders its steps, a step its parts) and `MuiStepConnector` (the stepper's connector), `MuiStepIcon` and `MuiMobileStepper`; `MuiSpeedDial` (`(opened)`, `(closed)`) with `MuiSpeedDialAction` (`title`, `<ng-template #icon>`) and `MuiSpeedDialIcon` (the dial's icon). Pages Menu, Tabs, Stepper and Speed Dial in English and Russian. `ngx-mui-material/menubar` (optional peer `@base-ui/react`): `MuiMenubar` with `MuiMenubarMenu`, `MuiMenubarItem`, `MuiMenubarCheckboxItem`, `MuiMenubarRadioGroup`, `MuiMenubarRadioItem`, `MuiMenubarSeparator`, `MuiMenubarGroup` and `MuiMenubarSubmenu`, the Base UI menu bar styled with the Material UI theme; page in English and Russian.
- `MuiBox`, `MuiContainer`, `MuiGrid`, `MuiStack` and the image list (`MuiImageList`, `MuiImageListItem`, `MuiImageListItemBar`, the `muiImageListItemImg` directive). `MuiStack` uses the flex `gap` by default (`useFlexGap` is `true`) and has no `divider` input: put a `mui-divider` between the items.
- Utils in `ngx-mui-material/material`: `MuiClickAwayListener` (`(clickAway)`), `MuiCssBaseline`, `MuiScopedCssBaseline`, `MuiGlobalStyles`, `MuiModal`, `MuiNoSsr` (`fallback` as a string or `<ng-template reactSlot>`), `MuiPopover` and `MuiPopper` (`anchorEl` from `button.react.ref()`; no `transition` prop on the popper: put `mui-fade` inside), `MuiPortal` and the transitions `MuiCollapse`, `MuiFade`, `MuiGrow`, `MuiSlide`, `MuiZoom` (`in`, `(entered)`, `(exited)`; the content sits in a block `<span>`). `injectColorScheme()` in the core: `mode`, `systemMode` and `colorScheme` signals and `setMode` for themes with color schemes. Pages Click-Away Listener, CSS Baseline, Dark mode, Modal, No SSR, Popover, Popper, Portal, Transitions and Media queries in English and Russian.

### Fixed

- `MuiPagination` (`page`), `MuiAccordion` (`expanded`) and `MuiMenubarRadioGroup` (`value`) no longer switch from uncontrolled to controlled on the first click (MUI warning, buttons stopped responding): their models start with a value (`1`, `false`, `""`).
- A collectable child (`ɵcollectableChild`) that mounts itself now renders its projected content.
- `MuiAvatar` with no content shows MUI's own fallbacks again (the first letter of `alt`, the person icon): a collectable child checks once after the first render whether its template projects an element or text and passes no `children` when it does not. `[watchContent]="true"` on `mui-avatar` repeats the check after every render (off by default: it costs performance).
