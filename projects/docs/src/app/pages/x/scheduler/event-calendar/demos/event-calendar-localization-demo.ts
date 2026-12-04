import { ChangeDetectionStrategy, Component } from '@angular/core';
import { deDE } from '@mui/x-scheduler/locales';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import { makeEvents, VISIBLE_DATE } from '../../sample';

@Component({
  selector: 'docs-event-calendar-localization-demo',
  imports: [MuiEventCalendar],
  template: `<mui-event-calendar
    [events]="events"
    [visibleDate]="date"
    dateLocale="de"
    [localeText]="text"
  />`,
  host: { style: 'display: block; width: 100%; height: 640px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCalendarLocalizationDemo {
  protected readonly events = makeEvents();
  protected readonly date = VISIBLE_DATE;
  protected readonly text = deDE.components.MuiEventCalendar.defaultProps.localeText;
}
