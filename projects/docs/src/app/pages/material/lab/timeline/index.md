A timeline lists events in order along a line. It lives in the lab package of MUI, so it needs `@mui/lab` and is imported from `ngx-mui-material/lab`. `mui-timeline` holds `mui-timeline-item`s; an item has a `mui-timeline-separator` (a `mui-timeline-dot` and a `mui-timeline-connector`), a `mui-timeline-content` and, optionally, a `mui-timeline-opposite-content` on the other side of the line.

MUI documentation: <https://mui.com/material-ui/react-timeline/>.

## Basic

{{ NgDocActions.demo('TimelineBasicDemo') }}

## Left-aligned

`position="left"` puts the content to the left of the line; the default is `right`.

{{ NgDocActions.demo('TimelineLeftDemo') }}

## Alternating

`position="alternate"` switches sides from item to item; `alternate-reverse` starts on the left. An item's own `position` overrides the one of the timeline.

{{ NgDocActions.demo('TimelineAlternateDemo') }}

## Reverse alternating

{{ NgDocActions.demo('TimelineReverseDemo') }}

## Colors

A dot takes `color`.

{{ NgDocActions.demo('TimelineColorsDemo') }}

## Outlined

`variant="outlined"` draws the dot as a ring.

{{ NgDocActions.demo('TimelineOutlinedDemo') }}

## Opposite content

Put a `mui-timeline-opposite-content` first in the item to show a time or a label across the line.

{{ NgDocActions.demo('TimelineOppositeDemo') }}

## Customization

Dots and connectors take `sx` like any wrapper.

{{ NgDocActions.demo('TimelineCustomDemo') }}

## Alignment

The content and the opposite content take `align` to set their text alignment.

{{ NgDocActions.demo('TimelineAlignmentDemo') }}

## Playground

{{ NgDocActions.playground('TimelinePlayground') }}

## Angular specifics

MUI looks for the opposite content among the React children of an item, and the list must be a real `ul > li`. So `mui-timeline` renders its `mui-timeline-item` children itself, and an item renders its separator, content and opposite content (ADR 0004). Put those parts directly in the item, in the order you want; the dot and the connector go inside the separator and need no special care.

## Accessibility

The timeline is a list, so assistive technology announces the number of items. Write the time or label of an event into the content (or the opposite content) as text, not only as a color of the dot.
