import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-custom-filter-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [filterOptions]="startsWith"
      [label]="t({ en: 'Starts with…', ru: 'Начинается с…' })"
    />
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteCustomFilterDemo {
  protected readonly t = t;
  protected readonly options = ['Amsterdam', 'Athens', 'Berlin', 'Brussels', 'Cairo'];
  protected readonly startsWith = (options: unknown[], state: { inputValue: string }) =>
    options.filter((o) => (o as string).toLowerCase().startsWith(state.inputValue.toLowerCase()));
}
