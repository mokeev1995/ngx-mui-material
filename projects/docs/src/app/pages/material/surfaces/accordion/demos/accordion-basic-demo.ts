import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAccordion, MuiAccordionSummary, MuiAccordionDetails } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-basic-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `
    <mui-accordion>
      <mui-accordion-summary>{{ t({ en: 'Accordion 1', ru: 'Панель 1' }) }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({
          en: 'Content of the panel. It is shown while the panel is open.',
          ru: 'Содержимое панели. Оно видно, пока панель открыта.',
        })
      }}</mui-accordion-details>
    </mui-accordion>
    <mui-accordion [expanded]="true">
      <mui-accordion-summary>{{
        t({ en: 'Accordion 2 (open)', ru: 'Панель 2 (открыта)' })
      }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({
          en: 'Content of the panel. It is shown while the panel is open.',
          ru: 'Содержимое панели. Оно видно, пока панель открыта.',
        })
      }}</mui-accordion-details>
    </mui-accordion>
    <mui-accordion [disabled]="true">
      <mui-accordion-summary>{{
        t({ en: 'Disabled accordion', ru: 'Недоступная панель' })
      }}</mui-accordion-summary>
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
export class AccordionBasicDemo {
  protected readonly t = t;
}
