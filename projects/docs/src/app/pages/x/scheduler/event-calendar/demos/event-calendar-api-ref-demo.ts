import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { injectEventCalendarApiRef, MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-api-ref-demo',
  imports: [MuiEventCalendar, MuiButton],
  template: `
    <mui-button variant="outlined" [disabled]="!calendar.ready()" (click)="jump(7)">
      Next week
    </mui-button>
    <mui-button variant="outlined" [disabled]="!calendar.ready()" (click)="jump(-7)">
      Previous week
    </mui-button>
    <mui-event-calendar [events]="events" [visibleDate]="date" [apiRef]="calendar.apiRef" />
  `,
  host: { style: 'display: block; width: 100%; height: 680px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarApiRefDemo {
  protected readonly events = makeEvents();
  protected readonly date = VISIBLE_DATE;
  protected readonly calendar = injectEventCalendarApiRef();

  protected jump(days: number): void {
    const next = new Date(this.date);
    next.setDate(next.getDate() + days);
    this.calendar.apiRef.current?.setVisibleDate?.({ visibleDate: next });
  }
}
