import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-disabled-options-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [getOptionDisabled]="isWeekend"
      [label]="t({ en: 'Day', ru: 'День' })"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteDisabledOptionsDemo {
  protected readonly t = t;
  protected readonly options = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];
  protected readonly isWeekend = (option: unknown) => option === 'Saturday' || option === 'Sunday';
}
