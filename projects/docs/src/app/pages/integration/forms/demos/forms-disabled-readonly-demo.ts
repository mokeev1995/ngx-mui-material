import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FormField, disabled, form, readonly } from '@angular/forms/signals';
import { MuiTextField, MuiToggleButton } from 'ngx-mui-material/material';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-forms-disabled-readonly-demo',
  imports: [ReactiveFormsModule, FormField, MuiTextField, MuiToggleButton],
  template: `
    <div>
      <mui-toggle-button value="disabled" [selected]="disabled()" (changed)="toggleDisabled()">{{
        t({ en: 'Disable the form', ru: 'Заблокировать форму' })
      }}</mui-toggle-button>
      <mui-toggle-button
        value="readonly"
        [selected]="readonlyState()"
        (changed)="readonlyState.set(!readonlyState())"
        >{{ t({ en: 'Read-only', ru: 'Только чтение' }) }}</mui-toggle-button
      >
    </div>
    <form [formGroup]="form">
      <mui-text-field
        [label]="t({ en: 'Reactive Forms: disabled', ru: 'Reactive Forms: disabled' })"
        formControlName="name"
      />
    </form>
    <mui-text-field
      [label]="
        t({ en: 'Signal Forms: disabled, readonly', ru: 'Signal Forms: disabled, readonly' })
      "
      [formField]="state.name"
    />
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
export class FormsDisabledReadonlyDemo {
  protected readonly t = t;
  protected readonly disabled = signal(false);
  protected readonly readonlyState = signal(false);
  protected readonly form = inject(FormBuilder).nonNullable.group({ name: ['Ada'] });
  protected readonly state = form(signal({ name: 'Ada' }), (path) => {
    disabled(path.name, { when: () => this.disabled() });
    readonly(path.name, { when: () => this.readonlyState() });
  });

  protected toggleDisabled(): void {
    this.disabled.set(!this.disabled());
    if (this.disabled()) this.form.disable();
    else this.form.enable();
  }
}
