import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-views-demo',
  imports: [MuiEventCalendar],
  template: `<mui-event-calendar
    [events]="events"
    [visibleDate]="date"
    [views]="views"
    [(view)]="view"
  />`,
  host: { style: 'display: block; width: 100%; height: 640px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarViewsDemo {
  protected readonly events = makeEvents();
  protected readonly date = VISIBLE_DATE;
  protected readonly views: ('day' | 'week' | 'month' | 'agenda')[] = ['week', 'month', 'agenda'];
  protected readonly view = signal<'day' | 'week' | 'month' | 'agenda'>('month');
}
