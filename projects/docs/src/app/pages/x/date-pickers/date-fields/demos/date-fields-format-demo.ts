import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { MuiDateField } from 'ngx-mui-material/x-date-pickers';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-date-fields-format-demo',
  imports: [MuiDateField],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px">
      <mui-date-field [label]="iso" format="YYYY-MM-DD" [(value)]="value" />
      <mui-date-field
        [label]="dense"
        format="DD.MM.YY"
        formatDensity="spacious"
        [(value)]="value"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFieldsFormatDemo {
  protected readonly value = signal<Dayjs | null>(dayjs('2026-03-14'));
  protected readonly iso = t({ en: 'Year first', ru: 'Год первым' });
  protected readonly dense = t({ en: 'Short year, spacious', ru: 'Короткий год, с пробелами' });
}
