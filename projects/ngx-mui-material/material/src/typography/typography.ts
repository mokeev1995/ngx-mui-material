import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { BREADCRUMBS_CHILD, BREADCRUMBS_COLLECTOR } from '../internal/breadcrumbs-collector';

/**
 * MUI `Typography`. Directly in a `mui-breadcrumbs` it is one of its items (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-typography/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-typography',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: BREADCRUMBS_COLLECTOR, useValue: null },
    { provide: BREADCRUMBS_CHILD, useExisting: MuiTypography },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTypography {
  /** MUI `align` prop. */
  readonly align = input<TypographyProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<TypographyProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<TypographyProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<TypographyProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<TypographyProps['component']>();
  /** MUI `gutterBottom` prop. */
  readonly gutterBottom = input<TypographyProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<TypographyProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<TypographyProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<TypographyProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<TypographyProps['variantMapping']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(BREADCRUMBS_COLLECTOR, Typography, {
    content: () => this.content(),
  });
}
