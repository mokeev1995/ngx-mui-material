import { ChangeDetectionStrategy, Component, input, type InputSignal } from '@angular/core';
import { ExportCsv, type ExportCsvProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ExportCsv`.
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
  selector: 'mui-grid-export-csv',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridExportCsv {
  /** MUI `className` prop. */
  readonly className = input<ExportCsvProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<ExportCsvProps['disabled']>();
  /** MUI `material` prop. */
  readonly material = input<ExportCsvProps['material']>();
  /** MUI `options` prop. */
  readonly options = input<ExportCsvProps['options']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<ExportCsvProps['render']> = input<ExportCsvProps['render']>();
  /** MUI `size` prop. */
  readonly size = input<ExportCsvProps['size']>();
  /** MUI `startIcon` prop. */
  readonly startIcon = input<ExportCsvProps['startIcon']>();

  readonly react = injectReactComponent(ExportCsv);
}
