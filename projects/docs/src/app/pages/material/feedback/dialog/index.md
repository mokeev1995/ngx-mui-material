A dialog interrupts the user to ask for a decision or for a few inputs. `mui-dialog` renders MUI's `Dialog` in a portal on the page body; its parts are `mui-dialog-title`, `mui-dialog-content` (with `mui-dialog-content-text`) and `mui-dialog-actions`.

MUI documentation: <https://mui.com/material-ui/react-dialog/>.

## Anatomy

The parts of a dialog, shown without the dialog itself so they are visible on the page: the title, the content (with a text paragraph) and the actions.

{{ NgDocActions.demo('DialogAnatomyDemo') }}

## Alerts

`[open]` shows the dialog; `(closed)` fires on Escape or a click outside and carries the reason (`escapeKeyDown` or `backdropClick`). Close it by setting `open` to `false`.

{{ NgDocActions.demo('DialogBasicDemo') }}

## Form dialogs

The content is ordinary Angular: a Reactive Form with `mui-text-field` inside the dialog works as anywhere else, because the template is rendered by Angular and only moved into the portal.

{{ NgDocActions.demo('DialogFormDemo') }}

## Optional sizes

`maxWidth` sets the largest width, `fullWidth` stretches the dialog up to it.

{{ NgDocActions.demo('DialogSizesDemo') }}

## Full-screen dialogs

`[fullScreen]="true"`.

{{ NgDocActions.demo('DialogFullscreenDemo') }}

## Responsive full-screen

`muiMediaQuery` is the Angular counterpart of MUI's `useMediaQuery`: a signal that follows the theme's breakpoints.

{{ NgDocActions.demo('DialogResponsiveDemo') }}

## Scrolling long content

`scroll="paper"` scrolls the content inside the dialog, `scroll="body"` scrolls the whole page layer. `dividers` on `mui-dialog-content` draws lines around the scrolling area.

{{ NgDocActions.demo('DialogScrollDemo') }}

## Not covered

The MUI page also shows a draggable dialog (`react-draggable`), which this documentation does not repeat: it is a composition of the same parts with an external library.

## Transitions

Replace the default fade with a MUI transition through `slots.transition`; its props go to `slotProps.transition`.

{{ NgDocActions.demo('DialogTransitionsDemo') }}

## Customization

The paper of the dialog is styled through `slotProps.paper`.

{{ NgDocActions.demo('DialogCustomizationDemo') }}

## Confirmation dialog

A `mui-list` of `mui-list-item-button`s inside `mui-dialog-content` is a dialog with choices.

{{ NgDocActions.demo('DialogChoicesDemo') }}

## Playground

Turn on `open` in the properties to see it.

{{ NgDocActions.playground('DialogPlayground') }}

## Angular specifics

- The dialog is rendered in a portal on `document.body`, outside the wrapper's host element. Wrappers inside it still see the application theme and inject the same Angular services.
- Setting `open` is your job: `(closed)` only reports that the user asked to close.
- The parts are separate wrappers (`mui-dialog-title`, …); they may sit in the dialog in any order.
- Focus moves into the dialog when it opens and returns to the previous element when it closes.

## Accessibility

MUI gives the dialog `role="dialog"` and `aria-modal`. Label it with `aria-labelledby` pointing to the id of the title (for `mui-dialog-title`, set `id` on it) and describe it with `aria-describedby`.

## API

`MuiDialog`, `MuiDialogTitle`, `MuiDialogContent`, `MuiDialogContentText`, `MuiDialogActions`. React API: <https://mui.com/material-ui/api/dialog/>.
