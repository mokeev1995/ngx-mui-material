import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiAccordion, MuiAccordionDetails, MuiAccordionSummary } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-customization-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `
    <mui-accordion
      [disableGutters]="true"
      [elevation]="0"
      [square]="true"
      [sx]="{
        border: 1,
        borderColor: 'divider',
        '&:not(:last-child)': { borderBottom: 0 },
        '&::before': { display: 'none' },
        '& .MuiAccordionSummary-root': { bgcolor: 'action.hover' },
        '& .MuiAccordionSummary-root.Mui-expanded': {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        },
      }"
    >
      <mui-accordion-summary>{{
        t({ en: 'Collapsed group', ru: 'Свёрнутая группа' })
      }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({ en: 'Details of the group.', ru: 'Подробности группы.' })
      }}</mui-accordion-details>
    </mui-accordion>
    <mui-accordion
      [disableGutters]="true"
      [elevation]="0"
      [square]="true"
      [expanded]="true"
      [sx]="{
        border: 1,
        borderColor: 'divider',
        '&::before': { display: 'none' },
        '& .MuiAccordionSummary-root.Mui-expanded': {
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        },
      }"
    >
      <mui-accordion-summary>{{
        t({ en: 'Open group', ru: 'Открытая группа' })
      }}</mui-accordion-summary>
      <mui-accordion-details>{{
        t({ en: 'Details of the group.', ru: 'Подробности группы.' })
      }}</mui-accordion-details>
    </mui-accordion>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionCustomizationDemo {
  protected readonly t = t;
}
