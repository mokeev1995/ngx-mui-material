import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-controllable-states-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [label]="t({ en: 'Controlled', ru: 'Управляемый' })"
      [(value)]="value"
      [inputValue]="inputValue()"
      (inputChange)="inputValue.set($event.value)"
    />
    <code>value: {{ value() }} · input: "{{ inputValue() }}"</code>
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
export class AutocompleteControllableStatesDemo {
  protected readonly t = t;
  protected readonly options = ['Option 1', 'Option 2'];
  protected readonly value = signal<string | null>('Option 1');
  protected readonly inputValue = signal('');
}
