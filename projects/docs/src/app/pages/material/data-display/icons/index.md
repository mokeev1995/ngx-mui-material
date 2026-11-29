Icons are small pictures for actions and objects. Material UI uses two kinds: SVG icons (`SvgIcon`) and font icons (`Icon`).

MUI documentation: <https://mui.com/material-ui/icons/>.

## Font icons

`mui-icon` shows an icon from an icon font by its ligature name, here from the Material Icons font, which the docs load. Load the font once in your own app (see below).

{{ NgDocActions.demo('IconsFontDemo') }}

## SVG icons

Ready-made SVG icons come from `@mui/icons-material` and are plain React components: render them with `react-component`.

{{ NgDocActions.demo('IconsSvgDemo') }}

## Color

`color` takes a theme color; `sx` any other.

{{ NgDocActions.demo('IconsColorDemo') }}

## Size

`fontSize` is `small`, `medium`, `large` or `inherit`; `sx` sets any size.

{{ NgDocActions.demo('IconsSizeDemo') }}

## SVG icon from a path

`mui-svg-icon` draws the `path` you give. `titleAccess` names an informative icon; `htmlColor` sets the fill.

{{ NgDocActions.demo('IconsSvgIconDemo') }}

## Playground

{{ NgDocActions.playground('IconPlayground') }}

## Angular specifics

To use the Material Icons font, install it (`npm i @fontsource/material-icons`), add `node_modules/@fontsource/material-icons/index.css` to the `styles` of your build and give the `.material-icons` class the font (see the docs' `styles.scss`). SVG icons need no setup: `import HomeIcon from '@mui/icons-material/Home'` and pass it to `<react-component [component]="HomeIcon" />`. `mui-svg-icon` takes the shape as `path` because content projected into an `<svg>` is not drawn.

## Accessibility

Icons are hidden from assistive technology by default. An icon that carries meaning on its own needs `titleAccess` (SVG) or an `aria-label`; one next to text stays hidden.

## API

`MuiIcon`, `MuiSvgIcon`. React API: <https://mui.com/material-ui/api/icon/>, <https://mui.com/material-ui/api/svg-icon/>.
