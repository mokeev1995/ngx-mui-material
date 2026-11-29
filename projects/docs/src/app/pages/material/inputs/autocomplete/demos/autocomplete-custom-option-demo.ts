import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-custom-option-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="countries"
      [getOptionLabel]="label"
      [label]="t({ en: 'Country', ru: 'Страна' })"
    >
      <ng-template #option let-country>
        <span class="flag">{{ country.flag }}</span> {{ country.name }} ({{ country.code }})
      </ng-template>
    </mui-autocomplete>
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
    .flag {
      margin-inline-end: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteCustomOptionDemo {
  protected readonly t = t;
  protected readonly countries = [
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  ];
  protected readonly label = (option: unknown) => (option as { name: string }).name;
}
