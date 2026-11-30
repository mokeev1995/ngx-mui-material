import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAccordion, MuiAccordionSummary, MuiAccordionDetails } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-variants-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `
    <mui-accordion variant="outlined" [square]="true">
      <mui-accordion-summary>outlined, square</mui-accordion-summary>
      <mui-accordion-details>{{
        t({
          en: 'Content of the panel. It is shown while the panel is open.',
          ru: 'Содержимое панели. Оно видно, пока панель открыта.',
        })
      }}</mui-accordion-details>
    </mui-accordion>
    <mui-accordion [disableGutters]="true">
      <mui-accordion-summary>disableGutters</mui-accordion-summary>
      <mui-accordion-details>{{
        t({
          en: 'Content of the panel. It is shown while the panel is open.',
          ru: 'Содержимое панели. Оно видно, пока панель открыта.',
        })
      }}</mui-accordion-details>
    </mui-accordion>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionVariantsDemo {
  protected readonly t = t;
}
