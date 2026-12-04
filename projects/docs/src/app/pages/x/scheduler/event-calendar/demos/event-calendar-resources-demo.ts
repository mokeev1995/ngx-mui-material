import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, RESOURCES, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-resources-demo',
  imports: [MuiEventCalendar],
  template: `<mui-event-calendar [events]="events" [resources]="resources" [visibleDate]="date" />`,
  host: { style: 'display: block; width: 100%; height: 640px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarResourcesDemo {
  protected readonly events = makeEvents();
  protected readonly resources = RESOURCES;
  protected readonly date = VISIBLE_DATE;
}
