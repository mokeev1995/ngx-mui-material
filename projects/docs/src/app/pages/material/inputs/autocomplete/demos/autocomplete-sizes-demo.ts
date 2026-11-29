import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-sizes-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete size="small" [options]="options" [label]="t({ en: 'Small', ru: 'Малый' })" />
    <mui-autocomplete [options]="options" [label]="t({ en: 'Medium', ru: 'Средний' })" />
    <mui-autocomplete
      [options]="options"
      variant="filled"
      [label]="t({ en: 'Filled', ru: 'Заливка' })"
    />
    <mui-autocomplete
      [options]="options"
      variant="standard"
      [label]="t({ en: 'Standard', ru: 'Линия' })"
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
export class AutocompleteSizesDemo {
  protected readonly t = t;
  protected readonly options = ['One', 'Two', 'Three'];
}
