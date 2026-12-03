import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import { renderHost } from '../../../test/render';
import { MuiDateCalendar } from '../date-calendar/date-calendar';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiLocalizationProvider } from './localization-provider';

@Component({
  imports: [MuiLocalizationProvider, MuiDateCalendar],
  template: `<mui-localization-provider [dateAdapter]="adapter" [adapterLocale]="locale()">
    <mui-date-calendar [value]="value" />
  </mui-localization-provider>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly adapter = AdapterDayjs;
  readonly locale = signal('ru');
  readonly value = dayjs('2026-03-04');
}

const label = (el: HTMLElement) =>
  el.querySelector('.MuiPickersCalendarHeader-label')?.textContent ?? '';

describe('MuiLocalizationProvider', () => {
  it('localizes the pickers inside it, over the application-wide setup', async () => {
    const { el } = await renderHost(Host, [], [withDatePickers({ dateAdapter: AdapterDayjs })]);
    expect(label(el)).toBe('март 2026');
  });

  it('follows its inputs', async () => {
    const { el, host, fixture } = await renderHost(
      Host,
      [],
      [withDatePickers({ dateAdapter: AdapterDayjs })],
    );
    host.locale.set('en');
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(label(el)).toBe('March 2026');
  });
});
