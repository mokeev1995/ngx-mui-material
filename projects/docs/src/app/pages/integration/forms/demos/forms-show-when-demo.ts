import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { demoShowErrorsWhen } from '../../../../forms-demo-config';
import {
  MuiButton,
  MuiTextField,
  MuiToggleButton,
  MuiToggleButtonGroup,
} from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-show-when-demo',
  imports: [ReactiveFormsModule, MuiTextField, MuiButton, MuiToggleButton, MuiToggleButtonGroup],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [value]="when()"
      (valueChange)="$event && when.set($event)"
      [aria-label]="t({ en: 'When to show errors', ru: 'Когда показывать ошибки' })"
    >
      <mui-toggle-button value="touched">touched</mui-toggle-button>
      <mui-toggle-button value="dirty">dirty</mui-toggle-button>
      <mui-toggle-button value="submitted">submitted</mui-toggle-button>
    </mui-toggle-button-group>
    <form [formGroup]="form" (ngSubmit)="form.markAllAsTouched()">
      <mui-text-field [label]="t({ en: 'Name', ru: 'Имя' })" formControlName="name" />
      <mui-button type="submit" variant="contained">{{
        t({ en: 'Submit', ru: 'Отправить' })
      }}</mui-button>
    </form>
  `,
  styles: `
    :host form,
    :host > div {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsShowWhenDemo {
  protected readonly t = t;
  protected readonly when = demoShowErrorsWhen;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
  });
}
