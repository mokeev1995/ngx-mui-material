import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiMenuItem, MuiTextField } from 'ngx-mui-material/material';
import { map } from 'rxjs';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-select-forms-demo',
  imports: [ReactiveFormsModule, MuiMenuItem, MuiTextField],
  template: `
    <form [formGroup]="form">
      <mui-text-field
        [select]="true"
        [label]="t({ en: 'Country', ru: 'Страна' })"
        formControlName="country"
      >
        <mui-menu-item value="">{{ t({ en: 'None', ru: 'Не выбрана' }) }}</mui-menu-item>
        <mui-menu-item value="fr">France</mui-menu-item>
        <mui-menu-item value="de">Germany</mui-menu-item>
        <mui-menu-item value="it">Italy</mui-menu-item>
      </mui-text-field>
    </form>
    <code>{{ state().value.country }} · {{ state().valid ? 'valid' : 'invalid' }}</code>
  `,
  styles: `
    :host form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectFormsDemo {
  protected readonly t = t;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    country: ['fr', Validators.required],
  });
  protected readonly state = toSignal(
    this.form.valueChanges.pipe(
      map(() => ({ value: this.form.getRawValue(), valid: this.form.valid })),
    ),
    { initialValue: { value: this.form.getRawValue(), valid: this.form.valid } },
  );
}
