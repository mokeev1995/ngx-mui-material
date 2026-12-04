import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

const FIXED = ['Angular'];

@Component({
  selector: 'docs-autocomplete-fixed-options-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="skills"
      [multiple]="true"
      [label]="t({ en: 'Skills', ru: 'Навыки' })"
      [value]="chosen()"
      (valueChange)="change($any($event))"
    />
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteFixedOptionsDemo {
  protected readonly t = t;
  protected readonly skills = ['Angular', 'React', 'TypeScript', 'RxJS', 'CSS'];
  protected readonly chosen = signal<string[]>([...FIXED, 'RxJS']);

  /** The fixed values stay first and cannot be removed. */
  protected change(value: string[]): void {
    this.chosen.set([...FIXED, ...value.filter((v) => !FIXED.includes(v))]);
  }
}
