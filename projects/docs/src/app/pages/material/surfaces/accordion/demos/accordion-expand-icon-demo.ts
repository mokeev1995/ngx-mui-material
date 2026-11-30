import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiAccordion,
  MuiAccordionSummary,
  MuiAccordionDetails,
  MuiSvgIcon,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-expand-icon-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails, MuiSvgIcon],
  template: `
    <mui-accordion>
      <mui-accordion-summary>
        <ng-template #expandIcon
          ><mui-svg-icon path="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
        /></ng-template>
        {{ t({ en: 'Custom expand icon', ru: 'Своя иконка раскрытия' }) }}
      </mui-accordion-summary>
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
export class AccordionExpandIconDemo {
  protected readonly t = t;
}
