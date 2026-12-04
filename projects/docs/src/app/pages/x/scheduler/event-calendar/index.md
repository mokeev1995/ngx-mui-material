`mui-event-calendar` is a scheduler with day, week, month and agenda views, drag and drop, resizing, an event dialog and resource filtering. Import it from `ngx-mui-material/x-scheduler`.

> The Scheduler is a pre-release upstream (`@mui/x-scheduler` 9 beta): its API may still change, and so may this wrapper. The peer dependency is `^9.0.0-beta.17`.

MUI documentation: <https://mui.com/x/react-scheduler/event-calendar/>.

## Basic usage

`events` is an array of objects with an `id`, a `title`, a `start` and an `end` (`Date` objects). The calendar needs a height, so give it one with CSS or `sx`. `visibleDate` sets the day to show.

{{ NgDocActions.demo('EventCalendarBasicDemo') }}

## Views

`views` lists the views the switcher offers and `[(view)]` is the current one: `day`, `week`, `month` or `agenda`.

{{ NgDocActions.demo('EventCalendarViewsDemo') }}

## Events

Drag an event to move it, drag its edge to resize it, click an empty slot to create one. Every change comes out of `(eventsChange)` as the new array. Set `events` to take control of the data, as the demo does; left unset, the calendar keeps its own list.

{{ NgDocActions.demo('EventCalendarEventsDemo') }}

## Resources

`resources` groups events by owner: each has an `id`, a `title` and an `eventColor`, and an event refers to it by `resource`. The side panel lets users hide a resource.

{{ NgDocActions.demo('EventCalendarResourcesDemo') }}

## Read-only

`readOnly` turns off creating, moving and editing. `areEventsDraggable`, `areEventsResizable` and `eventCreation` switch the features one by one.

{{ NgDocActions.demo('EventCalendarReadOnlyDemo') }}

## Localization

`dateLocale` sets the language of dates and `localeText` the texts of the interface. The locale files of `@mui/x-scheduler/locales` come ready to use.

{{ NgDocActions.demo('EventCalendarLocalizationDemo') }}

## Overview and quick start

Render `mui-event-calendar` with `[events]` and, optionally, `[resources]`; the calendar shows the day, week, month and agenda views and a toolbar to move between dates. With nothing else set it is editable: click a slot to create an event, drag to move it, drag an edge to resize it.

## Navigation

The toolbar moves by the current view's step and jumps to today. `apiRef.setVisibleDate` does the same from code. `[views]` limits the available views and `viewChange` reports the switch.

## Drag and resize

`areEventsDraggable` and `areEventsResizable` turn moving and resizing on or off for all events. `canDragEventsFromTheOutside` and `canDropEventsToTheOutside` connect the calendar with other drop targets.

## Editing and the event dialog

Clicking an event opens the event dialog, where its details can be edited. `eventCreation` and `eventDeletion` control whether users can create and delete events, and `readOnly` turns the whole editing surface off. The dialog texts come from `localeText`.

## Responsiveness

The calendar fills its container: give the parent a height. On narrow screens it switches to a compact layout on its own.

## Preferences

`preferencesMenuConfig` configures the preferences menu (which options the user may change, such as the week start, the time format and weekend visibility); pass `false` to hide it.

## Accessibility

Views are built on grid and list roles, events are focusable and reachable with the keyboard, and the dialog traps focus and returns it on close. Translate the interface with `localeText` so the accessible names match the page language.

## Timezones

`displayTimezone` sets the zone the calendar shows events in. Event dates stay as they are stored, so changing the zone moves events on the grid, not in the data.

## Editions

This wrapper covers the community package `@mui/x-scheduler`. Features that MUI ships in its paid Pro or Premium packages are not part of ngx-mui-material.

## API ref

`injectEventCalendarApiRef()` returns `{ apiRef, ready }`. Pass `apiRef` to `[apiRef]` and read `apiRef.current` once `ready()` is `true`. The calendar API has one method so far: `setVisibleDate`.

{{ NgDocActions.demo('EventCalendarApiRefDemo') }}

## API

State inputs (`events`, `view`, `visibleDate`, `visibleResources`, `collapsedResources`, `preferences`) follow the rule of the other MUI X wrappers: bind `[(name)]` to control it, or leave it unset and the calendar keeps its own state. The `default…` props are not needed for that.

{{ NgDocActions.playground('EventCalendarPlayground') }}
