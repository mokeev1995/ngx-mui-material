import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import Link, { type LinkProps } from '@mui/material/Link';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { BREADCRUMBS_CHILD, BREADCRUMBS_COLLECTOR } from '../internal/breadcrumbs-collector';

/**
 * MUI `Link`. Directly in a `mui-breadcrumbs` it is one of its items (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-link/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-link',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: BREADCRUMBS_COLLECTOR, useValue: null },
    { provide: BREADCRUMBS_CHILD, useExisting: MuiLink },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiLink {
  /** MUI `align` prop. */
  readonly align = input<LinkProps['align']>();
  /** MUI `classes` prop. */
  readonly classes = input<LinkProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<LinkProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<LinkProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<LinkProps['component']>();
  /** MUI `gutterBottom` prop. */
  /** The URL of the link (the `href` attribute). */
  readonly href = input<string>();
  /** Where to open the link (the `target` attribute). */
  readonly target = input<string>();
  /** The relationship of the target (the `rel` attribute). */
  readonly rel = input<string>();
  readonly gutterBottom = input<LinkProps['gutterBottom']>();
  /** MUI `noWrap` prop. */
  readonly noWrap = input<LinkProps['noWrap']>();
  /** MUI `sx` prop. */
  readonly sx = input<LinkProps['sx']>();
  /** MUI `TypographyClasses` prop. */
  readonly TypographyClasses = input<LinkProps['TypographyClasses']>();
  /** MUI `underline` prop. */
  readonly underline = input<LinkProps['underline']>();
  /** MUI `variant` prop. */
  readonly variant = input<LinkProps['variant']>();
  /** MUI `variantMapping` prop. */
  readonly variantMapping = input<LinkProps['variantMapping']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(BREADCRUMBS_COLLECTOR, Link, {
    content: () => this.content(),
  });
}
