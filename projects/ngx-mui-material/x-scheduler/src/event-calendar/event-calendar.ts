import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import {
  EventCalendar,
  type EventCalendarProps as MuiProps,
} from '@mui/x-scheduler/event-calendar';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent, type ReactBridgeRef } from 'ngx-react-interop';

/** The props of the MUI component with the type arguments the wrapper accepts. */
type EventCalendarProps = MuiProps<object, object>;

/**
 * MUI `EventCalendar`.
 *
 * @see https://mui.com/x/react-scheduler/event-calendar/
 *
 * @muiExclude defaultCollapsedResources — uncontrolled default: leave `collapsedResources` unset and the calendar keeps its own state
 * @muiExclude defaultPreferences — uncontrolled default: leave `preferences` unset and the calendar keeps its own state
 * @muiExclude defaultView — uncontrolled default: leave `view` unset and the calendar keeps its own state
 * @muiExclude defaultVisibleDate — uncontrolled default: leave `visibleDate` unset and the calendar keeps its own state
 * @muiExclude defaultVisibleResources — uncontrolled default: leave `visibleResources` unset and the calendar keeps its own state
 */
@Component({
  selector: 'mui-event-calendar',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiEventCalendar {
  /** MUI `apiRef` prop: the object from `injectEventCalendarApiRef()`. */
  readonly apiRef = input<EventCalendarProps['apiRef']>();
  /** MUI `areEventsDraggable` prop. */
  readonly areEventsDraggable = input<EventCalendarProps['areEventsDraggable']>();
  /** MUI `areEventsResizable` prop. */
  readonly areEventsResizable = input<EventCalendarProps['areEventsResizable']>();
  /** MUI `canDragEventsFromTheOutside` prop. */
  readonly canDragEventsFromTheOutside = input<EventCalendarProps['canDragEventsFromTheOutside']>();
  /** MUI `canDropEventsToTheOutside` prop. */
  readonly canDropEventsToTheOutside = input<EventCalendarProps['canDropEventsToTheOutside']>();
  /** MUI `classes` prop. */
  readonly classes = input<EventCalendarProps['classes']>();
  /** MUI `dateLocale` prop. */
  readonly dateLocale = input<EventCalendarProps['dateLocale']>();
  /** MUI `displayTimezone` prop. */
  readonly displayTimezone = input<EventCalendarProps['displayTimezone']>();
  /** MUI `eventColor` prop. */
  readonly eventColor = input<EventCalendarProps['eventColor']>();
  /** MUI `eventCreation` prop. */
  readonly eventCreation = input<EventCalendarProps['eventCreation']>();
  /** MUI `eventDeletion` prop. */
  readonly eventDeletion = input<EventCalendarProps['eventDeletion']>();
  /** MUI `eventModelStructure` prop. */
  readonly eventModelStructure = input<EventCalendarProps['eventModelStructure']>();
  /** MUI `localeText` prop. */
  readonly localeText: InputSignal<EventCalendarProps['localeText']> =
    input<EventCalendarProps['localeText']>();
  /** MUI `preferencesMenuConfig` prop. */
  readonly preferencesMenuConfig = input<EventCalendarProps['preferencesMenuConfig']>();
  /** MUI `readOnly` prop. */
  readonly readOnly = input<EventCalendarProps['readOnly']>();
  /** MUI `resourceModelStructure` prop. */
  readonly resourceModelStructure = input<EventCalendarProps['resourceModelStructure']>();
  /** MUI `resources` prop. */
  readonly resources = input<EventCalendarProps['resources']>();
  /** MUI `shouldEventRequireResource` prop. */
  readonly shouldEventRequireResource = input<EventCalendarProps['shouldEventRequireResource']>();
  /** MUI `showCurrentTimeIndicator` prop. */
  readonly showCurrentTimeIndicator = input<EventCalendarProps['showCurrentTimeIndicator']>();
  /** MUI `slotProps` prop. */
  readonly slotProps: InputSignal<EventCalendarProps['slotProps']> =
    input<EventCalendarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots: InputSignal<EventCalendarProps['slots']> = input<EventCalendarProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<EventCalendarProps['sx']>();
  /** MUI `viewConfig` prop. */
  readonly viewConfig = input<EventCalendarProps['viewConfig']>();
  /** MUI `views` prop. */
  readonly views = input<EventCalendarProps['views']>();
  /**
   * MUI `collapsedResources`: set it to control the state, or bind `[(collapsedResources)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly collapsedResources: InputSignal<EventCalendarProps['collapsedResources']> =
    input<EventCalendarProps['collapsedResources']>();
  /** MUI `onCollapsedResourcesChange`. */
  readonly collapsedResourcesChange =
    output<Parameters<NonNullable<EventCalendarProps['onCollapsedResourcesChange']>>[0]>();
  /**
   * MUI `events`: set it to control the state, or bind `[(events)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly events: InputSignal<EventCalendarProps['events']> =
    input<EventCalendarProps['events']>();
  /** MUI `onEventsChange`. */
  readonly eventsChange =
    output<Parameters<NonNullable<EventCalendarProps['onEventsChange']>>[0]>();
  /**
   * MUI `preferences`: set it to control the state, or bind `[(preferences)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly preferences: InputSignal<EventCalendarProps['preferences']> =
    input<EventCalendarProps['preferences']>();
  /** MUI `onPreferencesChange`. */
  readonly preferencesChange =
    output<Parameters<NonNullable<EventCalendarProps['onPreferencesChange']>>[0]>();
  /**
   * MUI `view`: set it to control the state, or bind `[(view)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly view: InputSignal<EventCalendarProps['view']> = input<EventCalendarProps['view']>();
  /** MUI `onViewChange`. */
  readonly viewChange = output<Parameters<NonNullable<EventCalendarProps['onViewChange']>>[0]>();
  /**
   * MUI `visibleDate`: set it to control the state, or bind `[(visibleDate)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly visibleDate: InputSignal<EventCalendarProps['visibleDate']> =
    input<EventCalendarProps['visibleDate']>();
  /** MUI `onVisibleDateChange`. */
  readonly visibleDateChange =
    output<Parameters<NonNullable<EventCalendarProps['onVisibleDateChange']>>[0]>();
  /**
   * MUI `visibleResources`: set it to control the state, or bind `[(visibleResources)]`. Left unset, the calendar keeps its
   * own state (MUI X treats any defined value as controlled).
   */
  readonly visibleResources: InputSignal<EventCalendarProps['visibleResources']> =
    input<EventCalendarProps['visibleResources']>();
  /** MUI `onVisibleResourcesChange`. */
  readonly visibleResourcesChange =
    output<Parameters<NonNullable<EventCalendarProps['onVisibleResourcesChange']>>[0]>();
  /** MUI `onEventEditingStart`. */
  readonly eventEditingStart =
    output<Parameters<NonNullable<EventCalendarProps['onEventEditingStart']>>[0]>();

  readonly react: ReactBridgeRef<typeof EventCalendar> = injectReactComponent(EventCalendar, {
    outputs: {
      collapsedResourcesChange: 'onCollapsedResourcesChange',
      eventsChange: 'onEventsChange',
      preferencesChange: 'onPreferencesChange',
      viewChange: 'onViewChange',
      visibleDateChange: 'onVisibleDateChange',
      visibleResourcesChange: 'onVisibleResourcesChange',
    },
  });
}
