`mui-paper` is the surface under most other components. It renders MUI's `Paper`.

MUI documentation: <https://mui.com/material-ui/react-paper/>.

## Basic paper

`mui-paper` is a surface with a shadow. `variant="outlined"` swaps the shadow for a border, `square` removes the rounded corners.

{{ NgDocActions.demo('PaperBasicDemo') }}

## Elevation

`elevation` (0–24) sets the depth of the shadow. In dark mode a higher elevation also gets a lighter background.

{{ NgDocActions.demo('PaperElevationDemo') }}

## Playground

{{ NgDocActions.playground('PaperPlayground') }}

## Angular specifics

Nothing beyond the MUI props: all of them are inputs and the content is projected.

## Accessibility

A paper has no role; add one (`role`, `aria-label`) when it is a landmark.

## API

`MuiPaper`. React API: <https://mui.com/material-ui/api/paper/>.
