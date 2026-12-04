import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiNumberField } from 'ngx-mui-material/number-field';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-number-field-form-demo',
  imports: [MuiNumberField, ReactiveFormsModule],
  template: `
    <mui-number-field
      [formControl]="guests"
      [min]="0"
      [label]="t({ en: 'Guests', ru: 'Гости' })"
      [helperText]="t({ en: 'Between 1 and 10', ru: 'От 1 до 10' })"
    />
    <span>{{ guests.valid ? 'valid' : 'invalid' }}</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumberFieldFormDemo {
  protected readonly t = t;
  protected readonly guests = new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(1),
    Validators.max(10),
  ]);
}
