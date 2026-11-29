import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-basic-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="fruits"
      [label]="t({ en: 'Fruit', ru: 'Фрукт' })"
      [(value)]="fruit"
    />
    <code>{{ fruit() }}</code>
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
export class AutocompleteBasicDemo {
  protected readonly t = t;
  protected readonly fruits = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Mango', 'Orange'];
  protected readonly fruit = signal<string | null>(null);
}
