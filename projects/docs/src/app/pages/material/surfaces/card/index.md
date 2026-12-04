A card groups content and actions about one subject. `mui-card` renders MUI's `Card` (a `Paper`).

MUI documentation: <https://mui.com/material-ui/react-card/>.

## Basic card

`mui-card` with `mui-card-content` and `mui-card-actions`.

{{ NgDocActions.demo('CardBasicDemo') }}

## Outlined card

`variant="outlined"` draws a border instead of a shadow.

{{ NgDocActions.demo('CardOutlinedDemo') }}

## Media

`mui-card-media` shows an image through `image`, or any element through `component`.

{{ NgDocActions.demo('CardMediaDemo') }}

## Header

`mui-card-header` takes `title`, `subheader` and, as `<ng-template reactSlot>`, `avatar` and `action`.

{{ NgDocActions.demo('CardHeaderDemo') }}

## Action area

`mui-card-action-area` makes the content a single button; `(click)` works on it.

{{ NgDocActions.demo('CardActionAreaDemo') }}

## UI controls

A card with a media player layout: a content column, a cover on the side and transport buttons from `mui-icon-button`.

{{ NgDocActions.demo('CardUiControlsDemo') }}

## Complex interaction

A card whose actions expand a `mui-collapse` with more content.

{{ NgDocActions.demo('CardComplexInteractionDemo') }}

## Playground

{{ NgDocActions.playground('CardPlayground') }}

## Angular specifics

- The parts need no wiring: they are ordinary wrappers inside the card.
- `avatar`, `action`, `title` and `subheader` of the header take a string or an `<ng-template reactSlot="name">`.

## Accessibility

Give an image in `mui-card-media` a `title` or use an `<img alt>`. A clickable card needs a text that says where it leads.

## API

`MuiCard`, `MuiCardHeader`, `MuiCardMedia`, `MuiCardContent`, `MuiCardActions`, `MuiCardActionArea`. React API: <https://mui.com/material-ui/api/card/>.
