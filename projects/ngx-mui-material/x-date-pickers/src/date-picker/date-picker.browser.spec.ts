import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiDatePicker } from './date-picker';

@Component({
  imports: [MuiDatePicker],
  template: `<mui-date-picker
    [(value)]="value"
    [referenceDate]="reference"
    (closed)="closed.set(true)"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly reference = dayjs('2026-03-04');
  readonly value = signal<Dayjs | null>(null);
  readonly closed = signal(false);
}

// The popper is positioned by layout: jsdom has none, so the open and pick flow runs in Chromium.
describe('MuiDatePicker (browser)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('opens a popper, picks a day, closes and sets the value', async () => {
    const { el, host } = await renderHost(
      Host,
      [],
      [withDatePickers({ dateAdapter: AdapterDayjs })],
    );
    el.querySelector<HTMLElement>('[data-mui-picker-open-button]')!.click();
    await settle(4);
    const popper = document.querySelector<HTMLElement>('[role="dialog"]');
    expect(popper).not.toBeNull();
    const day = [
      ...popper!.querySelectorAll<HTMLElement>('.MuiPickerDay-root[role="gridcell"]'),
    ].find((button) => button.textContent === '18');
    day!.click();
    await settle(4);
    expect(host.value()?.format('YYYY-MM-DD')).toBe('2026-03-18');
    expect(host.closed()).toBe(true);
  });
});
