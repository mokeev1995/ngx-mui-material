import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { demoShowErrorsWhen } from '../../../../../forms-demo-config';
import { t } from '../../../../../i18n/i18n';
import type { SubmitOutcome } from '../fake-registration-api';
import { type Implementation, RegistrationSettings } from '../registration-settings';

/** The control panel above the registration form: how it is built, how it looks, how it ends. */
@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton],
  selector: 'docs-registration-panel',
  template: `
    @for (group of groups; track group.id) {
      <div class="group">
        <span class="label">{{ group.label }}</span>
        <mui-toggle-button-group
          [exclusive]="true"
          size="small"
          [aria-label]="group.label"
          [value]="group.value()"
          (valueChange)="pick(group.id, $event)"
        >
          @for (option of group.options; track option.value) {
            <mui-toggle-button [value]="option.value">{{ option.label }}</mui-toggle-button>
          }
        </mui-toggle-button-group>
      </div>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px 24px;
      margin-bottom: 16px;
    }
    .group {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      font-size: 12px;
      opacity: 0.7;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationPanel {
  private readonly settings = inject(RegistrationSettings);

  protected readonly groups = [
    {
      id: 'implementation',
      label: t({ en: 'Built with', ru: 'Реализация' }),
      value: this.settings.implementation,
      options: [
        { value: 'signal', label: 'Signal Forms' },
        { value: 'reactive', label: 'Reactive Forms' },
        { value: 'template', label: t({ en: 'Template-driven', ru: 'Template-driven' }) },
      ],
    },
    {
      id: 'variant',
      label: 'variant',
      value: this.settings.variant,
      options: ['outlined', 'filled', 'standard'].map((value) => ({ value, label: value })),
    },
    {
      id: 'size',
      label: 'size',
      value: this.settings.size,
      options: ['small', 'medium'].map((value) => ({ value, label: value })),
    },
    {
      id: 'showWhen',
      label: t({ en: 'Show errors', ru: 'Показывать ошибки' }),
      value: demoShowErrorsWhen,
      options: ['touched', 'dirty', 'submitted'].map((value) => ({ value, label: value })),
    },
    {
      id: 'outcome',
      label: t({ en: 'Submit result', ru: 'Результат отправки' }),
      value: this.settings.outcome,
      options: [
        { value: 'success', label: 'success' },
        { value: 'serverError', label: t({ en: 'server error', ru: 'ошибка сервера' }) },
        { value: 'networkError', label: t({ en: 'network error', ru: 'ошибка сети' }) },
      ],
    },
  ];

  protected pick(id: string, value: unknown): void {
    if (typeof value !== 'string') return; // an exclusive group reports null when the active one is clicked
    switch (id) {
      case 'implementation':
        this.settings.implementation.set(value as Implementation);
        break;
      case 'variant':
        this.settings.variant.set(value as 'outlined' | 'filled' | 'standard');
        break;
      case 'size':
        this.settings.size.set(value as 'small' | 'medium');
        break;
      case 'showWhen':
        demoShowErrorsWhen.set(value as 'touched' | 'dirty' | 'submitted');
        break;
      case 'outcome':
        this.settings.outcome.set(value as SubmitOutcome);
        break;
    }
  }
}
