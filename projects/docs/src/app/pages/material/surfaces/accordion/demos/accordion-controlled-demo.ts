import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAccordion, MuiAccordionSummary, MuiAccordionDetails } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-accordion-controlled-demo',
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `
    @for (panel of panels; track panel) {
      <mui-accordion [expanded]="open() === panel" (expandedChange)="toggle(panel, $event)">
        <mui-accordion-summary
          >{{ t({ en: 'Panel', ru: 'Панель' }) }} {{ panel }}</mui-accordion-summary
        >
        <mui-accordion-details>{{
          t({
            en: 'Content of the panel. It is shown while the panel is open.',
            ru: 'Содержимое панели. Оно видно, пока панель открыта.',
          })
        }}</mui-accordion-details>
      </mui-accordion>
    }
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionControlledDemo {
  protected readonly t = t;
  protected readonly panels = [1, 2, 3];
  protected readonly open = signal<number | null>(1);

  /** Only one panel stays open: opening a panel closes the others. */
  protected toggle(panel: number, expanded: boolean | undefined): void {
    this.open.set(expanded ? panel : null);
  }
}
