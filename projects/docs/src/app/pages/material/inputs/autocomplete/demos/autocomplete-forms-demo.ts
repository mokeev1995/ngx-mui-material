import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { map } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-forms-demo',
  imports: [ReactiveFormsModule, MuiAutocomplete],
  template: `
    <form [formGroup]="form">
      <mui-autocomplete
        [options]="fruits"
        [label]="t({ en: 'Fruit', ru: 'Фрукт' })"
        formControlName="fruit"
      />
    </form>
    <code>{{ state().valid ? 'valid' : t({ en: 'pick a fruit', ru: 'выберите фрукт' }) }}</code>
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
export class AutocompleteFormsDemo {
  protected readonly t = t;
  protected readonly fruits = ['Apple', 'Banana', 'Cherry'];
  protected readonly form = inject(FormBuilder).group({
    fruit: [null as string | null, Validators.required],
  });
  protected readonly state = toSignal(
    this.form.statusChanges.pipe(map(() => ({ valid: this.form.valid }))),
    { initialValue: { valid: this.form.valid } },
  );
}
