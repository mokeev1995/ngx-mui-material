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
