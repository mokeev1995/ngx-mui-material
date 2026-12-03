import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MuiAlert, MuiButton, MuiLinearProgress, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

/** A field of the form with its message, for the error summary. */
export interface FieldError {
  readonly name: string;
  readonly message: string;
}

/** Where the submit of the registration form is. */
export type SubmitState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'submitting' }
  | { readonly kind: 'invalid'; readonly errors: readonly FieldError[] }
  | { readonly kind: 'success'; readonly data: unknown }
  | {
      readonly kind: 'serverError';
      readonly formError: string;
      readonly fieldErrors: Readonly<Record<string, string>>;
    }
  | { readonly kind: 'networkError' };

/** What a submit left to show: the progress bar, the error summary or the result. */
@Component({
  imports: [MuiAlert, MuiButton, MuiLinearProgress, MuiSnackbar],
  selector: 'docs-registration-result',
  template: `
    @let s = state();
    @switch (s.kind) {
      @case ('submitting') {
        <mui-linear-progress />
      }
      @case ('invalid') {
        <mui-alert severity="error">
          {{ t({ en: 'Fix these fields:', ru: 'Исправьте поля:' }) }}
          <ul>
            @for (error of s.errors; track error.name) {
              <li>
                <a href="#" [attr.data-field]="error.name" (click)="go($event, error.name)">{{
                  error.name
                }}</a>:
                {{ error.message }}
              </li>
            }
          </ul>
        </mui-alert>
      }
      @case ('serverError') {
        <mui-alert severity="error">
          {{ s.formError }}
          <ul>
            @for (entry of entries(s.fieldErrors); track entry[0]) {
              <li>
                <a href="#" [attr.data-field]="entry[0]" (click)="go($event, entry[0])">{{
                  entry[0]
                }}</a>:
                {{ entry[1] }}
              </li>
            }
          </ul>
        </mui-alert>
      }
      @case ('networkError') {
        <mui-alert severity="error">
          {{
            t({ en: 'The network is down. Your data is kept.', ru: 'Нет связи. Данные сохранены.' })
          }}
          <mui-button size="small" data-retry (click)="retry.emit()">{{
            t({ en: 'Retry', ru: 'Повторить' })
          }}</mui-button>
        </mui-alert>
      }
      @case ('success') {
        <mui-snackbar
          [open]="true"
          [autoHideDuration]="4000"
          [message]="t({ en: 'Registered', ru: 'Зарегистрировано' })"
        />
        <mui-alert severity="success">
          {{ t({ en: 'Submitted data', ru: 'Отправленные данные' }) }}
          <pre>{{ json(s.data) }}</pre>
          <mui-button size="small" data-again (click)="again.emit()">{{
            t({ en: 'Register another', ru: 'Зарегистрировать ещё' })
          }}</mui-button>
        </mui-alert>
      }
    }
  `,
  styles: `
    :host {
      display: block;
    }
    pre {
      max-height: 240px;
      overflow: auto;
      margin: 8px 0;
    }
    ul {
      margin: 4px 0;
      padding-left: 20px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationResult {
  readonly state = input.required<SubmitState>();
  /** The user wants to send again after a network error. */
  readonly retry = output();
  /** The user wants an empty form after a success. */
  readonly again = output();
  /** A link of the summary was clicked: focus the field of that name. */
  readonly focusField = output<string>();

  protected readonly t = t;

  protected entries(record: Readonly<Record<string, string>>): [string, string][] {
    return Object.entries(record);
  }

  protected json(data: unknown): string {
    return JSON.stringify(data, null, 2);
  }

  protected go(event: Event, name: string): void {
    event.preventDefault();
    this.focusField.emit(name);
  }
}
