import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiInputAdornment, MuiTextField } from 'ngx-mui-material/material';
import { ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-text-field-adornments-demo',
  imports: [MuiTextField, MuiInputAdornment, ReactSlot],
  template: `
    <mui-text-field [label]="t({ en: 'Amount', ru: 'Сумма' })" [(value)]="amount">
      <ng-template reactSlot="startAdornment">
        <mui-input-adornment position="start">$</mui-input-adornment>
      </ng-template>
    </mui-text-field>
    <mui-text-field [label]="t({ en: 'Weight', ru: 'Вес' })" [(value)]="weight">
      <ng-template reactSlot="endAdornment">
        <mui-input-adornment position="end">kg</mui-input-adornment>
      </ng-template>
    </mui-text-field>
    <mui-text-field [label]="t({ en: 'Both', ru: 'Оба' })" variant="filled" [(value)]="both">
      <ng-template reactSlot="startAdornment">
        <mui-input-adornment position="start">https://</mui-input-adornment>
      </ng-template>
      <ng-template reactSlot="endAdornment">
        <mui-input-adornment position="end">.com</mui-input-adornment>
      </ng-template>
    </mui-text-field>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextFieldAdornmentsDemo {
  protected readonly t = t;
  protected readonly amount = signal('');
  protected readonly weight = signal('');
  protected readonly both = signal('');
}
