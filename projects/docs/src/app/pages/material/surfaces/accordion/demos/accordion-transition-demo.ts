import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import Fade from '@mui/material/Fade';
import { MuiAccordion, MuiAccordionDetails, MuiAccordionSummary } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-transition-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `
    <mui-accordion
      [expanded]="expanded()"
      [slots]="{ transition: Fade }"
      [slotProps]="{ transition: { timeout: 400 } }"
      (expandedChange)="expanded.set($event ?? false)"
    >
      <mui-accordion-summary>{{
        t({ en: 'Fades instead of folding', ru: 'Появляется, а не сворачивается' })
      }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({ en: 'The content fades in and out.', ru: 'Содержимое плавно появляется и исчезает.' })
      }}</mui-accordion-details>
    </mui-accordion>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionTransitionDemo {
  protected readonly t = t;
  protected readonly Fade = Fade;
  protected readonly expanded = signal(false);
}
