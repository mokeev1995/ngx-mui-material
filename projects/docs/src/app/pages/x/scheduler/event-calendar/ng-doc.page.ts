import type { NgDocPage } from '@ng-doc/core';
import { MuiEventCalendar } from 'ngx-mui-material/x-scheduler';
import Category from '../ng-doc.category';
import { EventCalendarBasicDemo } from './demos/event-calendar-basic-demo';
import { EventCalendarViewsDemo } from './demos/event-calendar-views-demo';
import { EventCalendarEventsDemo } from './demos/event-calendar-events-demo';
import { EventCalendarResourcesDemo } from './demos/event-calendar-resources-demo';
import { EventCalendarReadOnlyDemo } from './demos/event-calendar-read-only-demo';
import { EventCalendarApiRefDemo } from './demos/event-calendar-api-ref-demo';
import { EventCalendarLocalizationDemo } from './demos/event-calendar-localization-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: 'Event Calendar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: {
    EventCalendarBasicDemo,
    EventCalendarViewsDemo,
    EventCalendarEventsDemo,
    EventCalendarResourcesDemo,
    EventCalendarReadOnlyDemo,
    EventCalendarLocalizationDemo,
    EventCalendarApiRefDemo,
  },
  playgrounds: {
    EventCalendarPlayground: {
      target: MuiEventCalendar,
      template: `<ng-doc-selector [events]="[]" />`,
    },
  },
};

export default page;
