import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { QuickFilterClear, type QuickFilterClearProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `QuickFilterClear`.
 *
 * @muiExclude id — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude tabIndex — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude touchRippleRef — ref: use the bridge ref or a dedicated helper
 */
@Component({
  selector: 'mui-grid-quick-filter-clear',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridQuickFilterClear {
  /** MUI `className` prop. */
  readonly className: InputSignal<QuickFilterClearProps['className']> =
    input<QuickFilterClearProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<QuickFilterClearProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<QuickFilterClearProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<QuickFilterClearProps['disabled']>();
  /** MUI `edge` prop. */
  readonly edge = input<QuickFilterClearProps['edge']>();
  /** MUI `href` prop. */
  readonly href = input<QuickFilterClearProps['href']>();
  /** MUI `label` prop. */
  readonly label = input<QuickFilterClearProps['label']>();
  /** MUI `material` prop. */
  readonly material = input<QuickFilterClearProps['material']>();
  /** MUI `rel` prop. */
  readonly rel = input<QuickFilterClearProps['rel']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<QuickFilterClearProps['render']> =
    input<QuickFilterClearProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<QuickFilterClearProps['size']>();
  /** MUI `target` prop. */
  readonly target = input<QuickFilterClearProps['target']>();

  readonly react = injectReactComponent(QuickFilterClear);
}
