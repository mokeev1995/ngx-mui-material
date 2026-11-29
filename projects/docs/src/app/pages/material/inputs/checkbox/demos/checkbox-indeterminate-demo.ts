import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MuiCheckbox, MuiFormControlLabel } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-checkbox-indeterminate-demo',
  imports: [MuiCheckbox, MuiFormControlLabel],
  template: `
    <mui-form-control-label [label]="t({ en: 'Parent', ru: 'Родитель' })">
      <mui-checkbox [checked]="all()" [indeterminate]="some()" (checkedChange)="setAll($event)" />
    </mui-form-control-label>
    <mui-form-control-label [label]="t({ en: 'Child 1', ru: 'Дочерний 1' })"
      ><mui-checkbox [(checked)]="first"
    /></mui-form-control-label>
    <mui-form-control-label [label]="t({ en: 'Child 2', ru: 'Дочерний 2' })"
      ><mui-checkbox [(checked)]="second"
    /></mui-form-control-label>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      max-width: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxIndeterminateDemo {
  protected readonly t = t;
  protected readonly first = signal(true);
  protected readonly second = signal(false);
  protected readonly all = computed(() => this.first() && this.second());
  protected readonly some = computed(() => this.first() !== this.second());

  protected setAll(checked: boolean): void {
    this.first.set(checked);
    this.second.set(checked);
  }
}
