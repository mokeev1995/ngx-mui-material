import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-grouped-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [groupBy]="firstLetter"
      [label]="t({ en: 'With groups', ru: 'С группами' })"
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
export class AutocompleteGroupedDemo {
  protected readonly t = t;
  protected readonly options = ['Amsterdam', 'Athens', 'Berlin', 'Brussels', 'Cairo', 'Copenhagen'];
  protected readonly firstLetter = (option: unknown) => (option as string)[0] ?? '';
}
