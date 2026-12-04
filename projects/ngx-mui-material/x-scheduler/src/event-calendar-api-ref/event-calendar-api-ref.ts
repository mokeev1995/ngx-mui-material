import { signal, type Signal } from '@angular/core';
import type { EventCalendarApiRef } from '@mui/x-scheduler/event-calendar';

/** The API object of an event calendar (`apiRef.current`). Its methods are optional until the calendar mounts. */
export type MuiEventCalendarApi = NonNullable<EventCalendarApiRef['current']>;

/** What {@link injectEventCalendarApiRef} returns. */
export interface MuiEventCalendarApiRef {
  /** Pass it as `[apiRef]` of `mui-event-calendar`; the calendar fills `current`. */
  readonly apiRef: { current: MuiEventCalendarApi | undefined };
  /** `true` once the calendar has filled `apiRef.current`. */
  readonly ready: Signal<boolean>;
}

/**
 * The reference to the calendar's API object (MUI `useEventCalendarApiRef`). Call it in a field
 * initializer and pass `apiRef` to the calendar; use `ready` to know when `apiRef.current` can be read.
 *
 * @example
 * ```ts
 * protected readonly calendar = injectEventCalendarApiRef();
 * // <mui-event-calendar [events]="events" [apiRef]="calendar.apiRef" />
 * ```
 */
export function injectEventCalendarApiRef(): MuiEventCalendarApiRef {
  const ready = signal(false);
  let current: MuiEventCalendarApi | undefined;
  const apiRef = {
    get current() {
      return current;
    },
    set current(api: MuiEventCalendarApi | undefined) {
      current = api;
      ready.set(api !== undefined);
    },
  };
  return { apiRef, ready: ready.asReadonly() };
}
