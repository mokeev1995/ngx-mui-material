import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import AccordionDetails, { type AccordionDetailsProps } from '@mui/material/AccordionDetails';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { ACCORDION_CHILD, ACCORDION_COLLECTOR } from '../internal/accordion-collector';

/**
 * MUI `AccordionDetails`.
 *
 * @see https://mui.com/material-ui/react-accordion-details/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-accordion-details',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: ACCORDION_COLLECTOR, useValue: null },
    { provide: ACCORDION_CHILD, useExisting: MuiAccordionDetails },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAccordionDetails {
  /** MUI `classes` prop. */
  readonly classes = input<AccordionDetailsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AccordionDetailsProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<AccordionDetailsProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(ACCORDION_COLLECTOR, AccordionDetails, {
    content: () => this.content(),
  });
}
