import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/de';
import 'dayjs/locale/ru';
import {
  MuiDateTimePicker,
  MuiLocalizationProvider,
  MuiTimePicker,
} from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-date-pickers-localization-locale-demo',
  imports: [MuiLocalizationProvider, MuiDateTimePicker, MuiTimePicker],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-localization-provider [dateAdapter]="adapter" adapterLocale="ru">
        <mui-date-time-picker [label]="ruLabel" [value]="value" />
      </mui-localization-provider>
      <mui-localization-provider [dateAdapter]="adapter" adapterLocale="de">
        <mui-date-time-picker [label]="deLabel" [value]="value" />
      </mui-localization-provider>
      <mui-localization-provider [dateAdapter]="adapter" adapterLocale="de">
        <mui-time-picker [label]="timeLabel" [ampm]="false" [value]="value" />
      </mui-localization-provider>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickersLocalizationLocaleDemo {
  protected readonly adapter = AdapterDayjs;
  protected readonly value = dayjs('2026-03-14T15:30');
  protected readonly ruLabel = t({ en: 'Russian', ru: 'По-русски' });
  protected readonly deLabel = t({ en: 'German', ru: 'По-немецки' });
  protected readonly timeLabel = t({ en: 'German, 24 hours', ru: 'По-немецки, 24 часа' });
}
