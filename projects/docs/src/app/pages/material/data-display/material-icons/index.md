Material Icons is Google's set of icons, in thousands of shapes. They come as SVG components in `@mui/icons-material`, or as a font.

MUI documentation: <https://mui.com/material-ui/material-icons/>.

## Search

Type a name to filter. The demo lists a selection; the full catalog of Material Icons is at <https://mui.com/material-ui/material-icons/> (search by name, five styles).

{{ NgDocActions.demo('MaterialIconsSearchDemo') }}

## Using an icon

Import the icon by its path (`@mui/icons-material/Home`, not the barrel file, to keep the bundle small) and render it with `react-component`. Variants of a shape are the same name with a suffix: `HomeOutlined`, `HomeRounded`, `HomeSharp`, `HomeTwoTone`.

## Angular specifics

Icons from `@mui/icons-material` are React components, so they go through `react-component` (`ReactComponentHost` from `ngx-react-interop`). Icons inside wrappers that take a ReactNode (a button's `startIcon`, a chip's `icon`) go in an `<ng-template reactSlot="…">`.

## Accessibility

See the Icons page: decorative icons stay hidden, meaningful ones need a text alternative.

## API

Not a wrapper page: it shows the icon set used with `MuiIcon` and `MuiSvgIcon`.
