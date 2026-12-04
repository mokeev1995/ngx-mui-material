import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-read-only-demo',
  imports: [MuiEventCalendar],
  template: `<mui-event-calendar [events]="events" [visibleDate]="date" [readOnly]="true" />`,
  host: { style: 'display: block; width: 100%; height: 640px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarReadOnlyDemo {
  protected readonly events = makeEvents();
  protected readonly date = VISIBLE_DATE;
}
