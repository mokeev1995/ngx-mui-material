import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { Gauge, type GaugeProps } from '@mui/x-charts/Gauge';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Gauge`.
 *
 * @see https://mui.com/x/react-charts/gauge/
 *
 * @muiExclude children — SVG children: compose the parts with mui-gauge-container
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-gauge',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGauge {
  /** MUI `classes` prop. */
  readonly classes = input<GaugeProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<GaugeProps['className']>();
  /** MUI `cornerRadius` prop. */
  readonly cornerRadius = input<GaugeProps['cornerRadius']>();
  /** MUI `cx` prop. */
  readonly cx = input<GaugeProps['cx']>();
  /** MUI `cy` prop. */
  readonly cy = input<GaugeProps['cy']>();
  /** MUI `desc` prop. */
  readonly desc = input<GaugeProps['desc']>();
  /** MUI `endAngle` prop. */
  readonly endAngle = input<GaugeProps['endAngle']>();
  /** MUI `height` prop. */
  readonly height = input<GaugeProps['height']>();
  /** MUI `innerRadius` prop. */
  readonly innerRadius = input<GaugeProps['innerRadius']>();
  /** MUI `margin` prop. */
  readonly margin: InputSignal<GaugeProps['margin']> = input<GaugeProps['margin']>();
  /** MUI `outerRadius` prop. */
  readonly outerRadius = input<GaugeProps['outerRadius']>();
  /** MUI `skipAnimation` prop. */
  readonly skipAnimation = input<GaugeProps['skipAnimation']>();
  /** MUI `startAngle` prop. */
  readonly startAngle = input<GaugeProps['startAngle']>();
  /** MUI `sx` prop. */
  readonly sx = input<GaugeProps['sx']>();
  /** MUI `text` prop. */
  readonly text = input<GaugeProps['text']>();
  /** MUI `value` prop. */
  readonly value = input<GaugeProps['value']>();
  /** MUI `valueMax` prop. */
  readonly valueMax = input<GaugeProps['valueMax']>();
  /** MUI `valueMin` prop. */
  readonly valueMin = input<GaugeProps['valueMin']>();
  /** MUI `width` prop. */
  readonly width = input<GaugeProps['width']>();

  readonly react = injectReactComponent(Gauge);
}
