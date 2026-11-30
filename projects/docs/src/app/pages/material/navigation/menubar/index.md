A menu bar is the row of menus at the top of a desktop application: File, Edit, View. Material UI has no menu bar component of its own; [its page](https://mui.com/material-ui/react-menubar/) shows how to style Base UI's `Menubar` with the Material UI theme. `ngx-mui-material/menubar` does the same and gives you Angular components for it.

MUI documentation: <https://mui.com/material-ui/react-menubar/>.

## Basic menubar

`mui-menubar` holds `mui-menubar-menu` elements; each has a `label` (its button) and the entries of its popup. `mui-menubar-submenu` opens a nested menu, `mui-menubar-separator` draws a line, `[disabled]` turns a menu off. Arrow keys move between the menus; with one open, they open the neighbor.

{{ NgDocActions.demo('MenubarBasicDemo') }}

## Shortcut hints

`hint` on an item shows a shortcut at its end. It is text only: the library does not bind keys.

{{ NgDocActions.demo('MenubarHintsDemo') }}

## Checkbox items

`mui-menubar-checkbox-item` keeps an option on or off: `[(checked)]`.

{{ NgDocActions.demo('MenubarCheckboxDemo') }}

## Radio group items

`mui-menubar-radio-group` with `[(value)]` holds `mui-menubar-radio-item` elements, each with its `value`; one of them is chosen.

{{ NgDocActions.demo('MenubarRadioDemo') }}

## Icon items

Give the icon of an item (or a submenu) as `<ng-template #icon>` inside it.

{{ NgDocActions.demo('MenubarIconsDemo') }}

## Group labels

`mui-menubar-group` puts entries under a heading, its `label`.

{{ NgDocActions.demo('MenubarGroupsDemo') }}

## Playground

{{ NgDocActions.playground('MenubarPlayground') }}

## Angular specifics

- **Extra peer dependency.** The components need `@base-ui/react` (`npm install @base-ui/react`); it is an optional peer of the package, and only `ngx-mui-material/menubar` imports it (ADR 0012). The other entry points work without it.
- The menus and their entries are collected by the parents (ADR 0004): `@for` and `@if` work, and `(click)` on an item fires. Anything else placed directly in `mui-menubar`, a menu, a group or a submenu is not rendered.
- The popups are rendered in a portal on `document.body`, like in Base UI.

## Accessibility

Base UI gives the bar `role="menubar"`, the triggers and items the roles of the WAI-ARIA menu bar pattern, and the keyboard navigation (arrows, Home/End, type-ahead, Escape). Give the bar an `aria-label`.

## API

`MuiMenubar`, `MuiMenubarMenu`, `MuiMenubarItem`, `MuiMenubarCheckboxItem`, `MuiMenubarRadioGroup`, `MuiMenubarRadioItem`, `MuiMenubarSeparator`, `MuiMenubarGroup`, `MuiMenubarSubmenu`. Base UI API: <https://base-ui.com/react/components/menubar>.
