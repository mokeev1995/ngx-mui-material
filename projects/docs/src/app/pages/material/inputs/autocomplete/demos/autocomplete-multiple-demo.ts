import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-multiple-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="skills"
      [multiple]="true"
      [label]="t({ en: 'Skills', ru: 'Навыки' })"
      [placeholder]="t({ en: 'Add a skill', ru: 'Добавьте навык' })"
      [(value)]="chosen"
    />
    <mui-autocomplete
      [options]="skills"
      [multiple]="true"
      [disableCloseOnSelect]="true"
      [limitTags]="2"
      size="small"
      [label]="t({ en: 'Limited tags', ru: 'Ограничение тегов' })"
      [(value)]="more"
    />
    <code>{{ chosen() }}</code>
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
export class AutocompleteMultipleDemo {
  protected readonly t = t;
  protected readonly skills = ['Angular', 'React', 'TypeScript', 'RxJS', 'CSS', 'Testing'];
  protected readonly chosen = signal<string[]>(['Angular']);
  protected readonly more = signal<string[]>(['Angular', 'React', 'CSS']);
}
