import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { ExportPrint, type ExportPrintProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ExportPrint`.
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
  selector: 'mui-grid-export-print',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridExportPrint {
  /** MUI `className` prop. */
  readonly className = input<ExportPrintProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ExportPrintProps['disabled']>();
  /** MUI `material` prop. */
  readonly material = input<ExportPrintProps['material']>();
  /** MUI `options` prop. */
  readonly options = input<ExportPrintProps['options']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<ExportPrintProps['render']> = input<ExportPrintProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<ExportPrintProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<ExportPrintProps['startIcon']>();

  readonly react = injectReactComponent(ExportPrint);
}
