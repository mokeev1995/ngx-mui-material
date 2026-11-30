import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  output,
  viewChild,
} from '@angular/core';
import AccordionSummary, { type AccordionSummaryProps } from '@mui/material/AccordionSummary';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { ACCORDION_CHILD, ACCORDION_COLLECTOR } from '../internal/accordion-collector';

/**
 * MUI `AccordionSummary`. A child of `mui-accordion` (ADR 0004): put the icon in `<ng-template #expandIcon>` (a collected child has no `reactSlot`); `expandIcon` also takes a string.
 *
 * @see https://mui.com/material-ui/react-accordion-summary/
 *
 * @muiExclude action — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-accordion-summary',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: ACCORDION_COLLECTOR, useValue: null },
    { provide: ACCORDION_CHILD, useExisting: MuiAccordionSummary },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAccordionSummary {
  /** MUI `centerRipple` prop. */
  readonly centerRipple = input<AccordionSummaryProps['centerRipple']>();
  /** MUI `classes` prop. */
  readonly classes = input<AccordionSummaryProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AccordionSummaryProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<AccordionSummaryProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<AccordionSummaryProps['disabled']>();
  /** MUI `disableRipple` prop. */
  readonly disableRipple = input<AccordionSummaryProps['disableRipple']>();
  /** MUI `disableTouchRipple` prop. */
  readonly disableTouchRipple = input<AccordionSummaryProps['disableTouchRipple']>();
  /** MUI `expandIcon` prop. */
  readonly expandIcon = input<AccordionSummaryProps['expandIcon']>();
  /** MUI `focusRipple` prop. */
  readonly focusRipple = input<AccordionSummaryProps['focusRipple']>();
  /** MUI `focusVisibleClassName` prop. */
  readonly focusVisibleClassName = input<AccordionSummaryProps['focusVisibleClassName']>();
  /** MUI `LinkComponent` prop. */
  readonly LinkComponent = input<AccordionSummaryProps['LinkComponent']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<AccordionSummaryProps['nativeButton']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AccordionSummaryProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AccordionSummaryProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<AccordionSummaryProps['sx']>();
  /** MUI `TouchRippleProps` prop. */
  readonly TouchRippleProps = input<AccordionSummaryProps['TouchRippleProps']>();
  /** MUI `type` prop. */
  readonly type = input<AccordionSummaryProps['type']>();
  /** MUI `onFocusVisible`. */
  readonly focusVisible =
    output<Parameters<NonNullable<AccordionSummaryProps['onFocusVisible']>>[0]>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  /** `<ng-template #expandIcon>`: the icon that rotates when the accordion opens. */
  private readonly expandIconTemplate = contentChild<TemplateRef<unknown>>('expandIcon', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(ACCORDION_COLLECTOR, AccordionSummary, {
    content: () => this.content(),
    props: () => {
      const template = this.expandIconTemplate();
      return template ? { expandIcon: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
