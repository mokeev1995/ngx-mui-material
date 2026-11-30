import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import AccordionActions, { type AccordionActionsProps } from '@mui/material/AccordionActions';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { ACCORDION_CHILD, ACCORDION_COLLECTOR } from '../internal/accordion-collector';

/**
 * MUI `AccordionActions`.
 *
 * @see https://mui.com/material-ui/react-accordion-actions/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-accordion-actions',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: ACCORDION_COLLECTOR, useValue: null },
    { provide: ACCORDION_CHILD, useExisting: MuiAccordionActions },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAccordionActions {
  /** MUI `classes` prop. */
  readonly classes = input<AccordionActionsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AccordionActionsProps['className']>();
  /** MUI `disableSpacing` prop. */
  readonly disableSpacing = input<AccordionActionsProps['disableSpacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<AccordionActionsProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(ACCORDION_COLLECTOR, AccordionActions, {
    content: () => this.content(),
  });
}
