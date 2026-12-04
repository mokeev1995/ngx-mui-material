import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { injectEventCalendarApiRef } from '../event-calendar-api-ref/event-calendar-api-ref';
import { MuiEventCalendar } from './event-calendar';

const day = new Date(2026, 11, 7);
const events = [
  {
    id: 'standup',
    title: 'Standup',
    start: new Date(2026, 11, 7, 9),
    end: new Date(2026, 11, 7, 10),
  },
];

describeWrapperContract({
  wrapper: MuiEventCalendar,
  root: '.MuiEventCalendar-root',
  required: { events, visibleDate: day },
  inputs: {
    events: [events, []],
    view: ['week', 'month'],
    readOnly: [true, false],
  },
});

@Component({
  imports: [MuiEventCalendar],
  template: `
    <mui-event-calendar
      [events]="events"
      [(view)]="view"
      [(visibleDate)]="visible"
      [apiRef]="api.apiRef"
      (eventsChange)="changes.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CalendarHost {
  readonly events = events;
  readonly view = signal<'week' | 'day' | 'month' | 'agenda'>('week');
  readonly visible = signal(day);
  readonly changes: unknown[] = [];
  readonly api = injectEventCalendarApiRef();
}

describe('MuiEventCalendar', () => {
  it('shows an event in the chosen view', async () => {
    const { el } = await renderHost(CalendarHost);
    await settle();
    expect(el.textContent).toContain('Standup');
  });

  it('follows [(view)]', async () => {
    const { host, el, fixture } = await renderHost(CalendarHost);
    await settle();
    host.view.set('month');
    fixture.detectChanges();
    await settle();
    expect(el.querySelector('.MuiEventCalendar-root')).not.toBeNull();
    expect(el.textContent).toContain('Standup');
  });

  it('fills the api ref from injectEventCalendarApiRef()', async () => {
    const { host } = await renderHost(CalendarHost);
    await settle();
    expect(host.api.ready()).toBe(true);
    expect(host.api.apiRef.current).toBeDefined();
  });
});
