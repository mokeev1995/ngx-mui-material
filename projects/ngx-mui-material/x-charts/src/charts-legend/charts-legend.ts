import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {
  ChartsLegend,
  type ChartsLegendProps,
  type ChartsLegendSlotExtension,
} from '@mui/x-charts/ChartsLegend';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ChartsLegend`: The HTML legend; place it in `mui-charts-data-provider`, usually inside `mui-charts-wrapper`.
 *
 * @see https://mui.com/x/react-charts/composition/
 *
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-charts-legend',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChartsLegend {
  /** MUI `classes` prop. */
  readonly classes = input<ChartsLegendProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChartsLegendProps['className']>();
  /** MUI `direction` prop. */
  readonly direction = input<ChartsLegendProps['direction']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChartsLegendSlotExtension['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChartsLegendSlotExtension['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChartsLegendProps['sx']>();
  /** MUI `toggleVisibilityOnClick` prop. */
  readonly toggleVisibilityOnClick = input<ChartsLegendProps['toggleVisibilityOnClick']>();
  /** MUI `onItemClick`. */
  readonly itemClick = output<Parameters<NonNullable<ChartsLegendProps['onItemClick']>>[1]>();

  readonly react = injectReactComponent(ChartsLegend, {
    outputs: {
      itemClick: { prop: 'onItemClick', map: ɵsecondArgument },
    },
  });
}
