import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-free-solo-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [freeSolo]="true"
      [label]="t({ en: 'Free solo', ru: 'Свободный ввод' })"
      [(value)]="value"
    />
    <mui-autocomplete
      [options]="options"
      [freeSolo]="true"
      [disableClearable]="true"
      [label]="t({ en: 'Search input', ru: 'Поиск' })"
      variant="outlined"
    />
    <code>{{ value() }}</code>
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
export class AutocompleteFreeSoloDemo {
  protected readonly t = t;
  protected readonly options = ['Berlin', 'Lisbon', 'Madrid', 'Oslo', 'Paris'];
  protected readonly value = signal<string | null>(null);
}
