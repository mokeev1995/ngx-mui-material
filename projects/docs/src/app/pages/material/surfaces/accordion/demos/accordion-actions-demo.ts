import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAccordion,
  MuiAccordionSummary,
  MuiAccordionDetails,
  MuiAccordionActions,
  MuiButton,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-actions-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails, MuiAccordionActions, MuiButton],
  template: `
    <mui-accordion [expanded]="true">
      <mui-accordion-summary>{{ t({ en: 'Settings', ru: 'Настройки' }) }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({
          en: 'Content of the panel. It is shown while the panel is open.',
          ru: 'Содержимое панели. Оно видно, пока панель открыта.',
        })
      }}</mui-accordion-details>
      <mui-accordion-actions>
        <mui-button>{{ t({ en: 'Cancel', ru: 'Отмена' }) }}</mui-button>
        <mui-button>{{ t({ en: 'Save', ru: 'Сохранить' }) }}</mui-button>
      </mui-accordion-actions>
    </mui-accordion>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionActionsDemo {
  protected readonly t = t;
}
