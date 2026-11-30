import { ChangeDetectionStrategy, Component, contentChildren, input, model } from '@angular/core';
import Accordion, { type AccordionProps } from '@mui/material/Accordion';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
  ɵsecondArgument,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { ACCORDION_CHILD, ACCORDION_COLLECTOR } from '../internal/accordion-collector';

/**
 * MUI `Accordion`. Its `mui-accordion-summary`, `mui-accordion-details` and `mui-accordion-actions` are rendered by the accordion (ADR 0004): MUI takes the first child as the summary and shows the rest in the collapsing region. `[(expanded)]` controls it.
 *
 * @see https://mui.com/material-ui/react-accordion/
 *
 * @muiExclude defaultExpanded — uncontrolled default of the "expanded" model (it starts as false)
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-accordion',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(ACCORDION_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAccordion {
  /** MUI `classes` prop. */
  readonly classes = input<AccordionProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AccordionProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<AccordionProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<AccordionProps['disabled']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<AccordionProps['disableGutters']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<AccordionProps['elevation']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AccordionProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AccordionProps['slots']>();
  /** MUI `square` prop. */
  readonly square = input<AccordionProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<AccordionProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<AccordionProps['variant']>();
  /** MUI `expanded`, two-way: `[(expanded)]`. */
  readonly expanded = model<AccordionProps['expanded']>(false);

  private readonly collector = ɵinjectCollector(ACCORDION_COLLECTOR);

  private readonly parts = contentChildren(ACCORDION_CHILD, { descendants: true });

  readonly react = injectReactComponent(Accordion, {
    outputs: {
      expandedChange: { prop: 'onChange', map: ɵsecondArgument },
    },
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
