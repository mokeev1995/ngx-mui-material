import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete, MuiCheckbox } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-checkboxes-demo',
  imports: [MuiAutocomplete, MuiCheckbox],
  template: `
    <mui-autocomplete
      [options]="skills"
      [multiple]="true"
      [disableCloseOnSelect]="true"
      [label]="t({ en: 'Skills', ru: 'Навыки' })"
      [(value)]="chosen"
    >
      <ng-template #option let-option>
        <mui-checkbox
          [checked]="chosen().includes(option)"
          [tabIndex]="-1"
          [sx]="{ mr: 1, p: 0, pointerEvents: 'none' }"
          [aria-label]="option"
        />
        {{ option }}
      </ng-template>
    </mui-autocomplete>
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteCheckboxesDemo {
  protected readonly t = t;
  protected readonly skills = ['Angular', 'React', 'TypeScript', 'RxJS', 'CSS'];
  protected readonly chosen = signal<string[]>(['RxJS']);
}
