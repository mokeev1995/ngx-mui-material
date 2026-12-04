import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-events-demo',
  imports: [MuiEventCalendar],
  template: `<p>{{ changes() }} change(s) reported</p>
    <mui-event-calendar
      [events]="events()"
      [visibleDate]="date"
      (eventsChange)="onChange($event)"
    />`,
  host: { style: 'display: block; width: 100%; height: 640px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarEventsDemo {
  protected readonly events = signal<object[]>(makeEvents());
  protected readonly date = VISIBLE_DATE;
  protected readonly changes = signal(0);

  protected onChange(next: object[]): void {
    this.events.set(next);
    this.changes.update((n) => n + 1);
  }
}
