A badge sits on the corner of another element and shows a count, a status or a dot.

MUI documentation: <https://mui.com/material-ui/react-badge/>.

## Basic badge

`badgeContent` is the number or text shown on the corner of the content.

{{ NgDocActions.demo('BadgeBasicDemo') }}

## Color

`color` takes a theme color.

{{ NgDocActions.demo('BadgeColorDemo') }}

## Badge visibility

`invisible` hides the badge with a transition. A badge with `badgeContent` `0` hides itself.

{{ NgDocActions.demo('BadgeVisibilityDemo') }}

## Maximum value

Above `max` (99 by default) the badge shows `99+`. `showZero` keeps a zero visible.

{{ NgDocActions.demo('BadgeMaxDemo') }}

## Dot badge

`variant="dot"` is a small dot without content.

{{ NgDocActions.demo('BadgeDotDemo') }}

## Badge overlap

`overlap="circular"` moves the badge in for a round child.

{{ NgDocActions.demo('BadgeOverlapDemo') }}

## Badge alignment

`anchorOrigin` picks the corner.

{{ NgDocActions.demo('BadgeAlignmentDemo') }}

## Playground

{{ NgDocActions.playground('BadgePlayground') }}

## Angular specifics

The projected content is wrapped in the badge root, so put one element (an icon, an avatar) inside. `badgeContent` takes a string or number; for richer content use `<ng-template reactSlot="badgeContent">`.

## Accessibility

A badge is visual only. Say what it means in text for assistive technology, for example `aria-label="4 unread messages"` on the element it decorates.

## API

`MuiBadge`. React API: <https://mui.com/material-ui/api/badge/>.
