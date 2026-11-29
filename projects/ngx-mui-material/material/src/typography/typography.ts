import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Typography`.
 *
 * @see https://mui.com/material-ui/react-typography/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-typography',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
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

  readonly react = injectReactComponent(Typography);
}
