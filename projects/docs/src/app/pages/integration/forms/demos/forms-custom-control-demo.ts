import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { t } from '../../../../i18n/i18n';
import { TransferList } from './transfer-list/transfer-list';

/** Scenario 14: a control that is not a MUI wrapper, used with `formControl` like any other. */
@Component({
  imports: [ReactiveFormsModule, TransferList],
  selector: 'docs-forms-custom-control-demo',
  template: `
    <docs-transfer-list [options]="options" [formControl]="control" />
    <code>{{ control.value }}</code>
    <button type="button" (click)="control.disabled ? control.enable() : control.disable()">
      {{ t({ en: 'Toggle disabled', ru: 'Переключить disabled' }) }}
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormsCustomControlDemo {
  protected readonly t = t;
  protected readonly options = ['Angular', 'React', 'Vue', 'Svelte'];
  protected readonly control = new FormControl<string[]>(['Angular'], { nonNullable: true });
}
