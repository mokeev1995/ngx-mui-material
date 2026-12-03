import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/de';
import { MuiDatePicker, MuiLocalizationProvider } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-pickers-quickstart-scope-demo',
  imports: [MuiLocalizationProvider, MuiDatePicker],
  template: `
    <mui-localization-provider [dateAdapter]="adapter" [adapterLocale]="locale">
      <mui-date-picker [label]="label" [value]="value" />
    </mui-localization-provider>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DatePickersQuickstartScopeDemo {
  protected readonly adapter = AdapterDayjs;
  // The application uses the language of this site; this picker always shows German.
  protected readonly locale = 'de';
  protected readonly value = dayjs('2026-03-14');
  protected readonly label = t({ en: 'Always German', ru: 'Всегда по-немецки' });
}
