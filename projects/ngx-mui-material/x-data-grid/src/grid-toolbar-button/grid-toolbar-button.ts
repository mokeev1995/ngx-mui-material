import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { ToolbarButton, type ToolbarButtonProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ToolbarButton`.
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
  selector: 'mui-grid-toolbar-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridToolbarButton {
  /** MUI `className` prop. */
  readonly className = input<ToolbarButtonProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ToolbarButtonProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ToolbarButtonProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ToolbarButtonProps['disabled']>();
  /** MUI `edge` prop. */
  readonly edge = input<ToolbarButtonProps['edge']>();
  /** MUI `href` prop. */
  readonly href = input<ToolbarButtonProps['href']>();
  /** MUI `label` prop. */
  readonly label = input<ToolbarButtonProps['label']>();
  /** MUI `material` prop. */
  readonly material = input<ToolbarButtonProps['material']>();
  /** MUI `rel` prop. */
  readonly rel = input<ToolbarButtonProps['rel']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<ToolbarButtonProps['render']> =
    input<ToolbarButtonProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<ToolbarButtonProps['size']>();
  /** MUI `target` prop. */
  readonly target = input<ToolbarButtonProps['target']>();

  readonly react = injectReactComponent(ToolbarButton);
}
