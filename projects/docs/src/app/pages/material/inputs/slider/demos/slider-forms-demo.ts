import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormField, form, min } from '@angular/forms/signals';
import { MuiFormHelperText, MuiSlider } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-slider-forms-demo',
  imports: [FormField, MuiSlider, MuiFormHelperText],
  template: `
    <mui-slider aria-label="Volume" [formField]="settings.volume" valueLabelDisplay="auto" />
    <mui-form-helper-text [error]="settings.volume().invalid()">{{
      settings.volume().invalid()
        ? t({ en: 'At least 10', ru: 'Не меньше 10' })
        : t({ en: 'OK', ru: 'Хорошо' })
    }}</mui-form-helper-text>
    <span>{{ model().volume }}</span>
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
export class SliderFormsDemo {
  protected readonly t = t;
  protected readonly model = signal({ volume: 30 });
  protected readonly settings = form(this.model, (path) => {
    min(path.volume, 10);
  });
}
