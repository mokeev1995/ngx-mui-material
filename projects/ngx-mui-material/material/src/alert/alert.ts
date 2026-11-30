import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Alert, { type AlertProps } from '@mui/material/Alert';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Alert`. `action` and `icon` take a string or an `<ng-template reactSlot="name">`. MUI shows the close button whenever `onClose` is set, and `(closed)` always is, so the button appears only with `[closable]="true"`.
 *
 * @see https://mui.com/material-ui/react-alert/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude role — DOM attribute: MUI_DOM_ATTRIBUTES
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-alert',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAlert {
  /** MUI `action` prop. */
  readonly action = input<AlertProps['action']>();
  /** MUI `classes` prop. */
  readonly classes = input<AlertProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AlertProps['className']>();
  /** MUI `closeText` prop. */
  readonly closeText = input<AlertProps['closeText']>();
  /** MUI `color` prop. */
  readonly color = input<AlertProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<AlertProps['component']>();
  /** MUI `elevation` prop. */
  readonly elevation = input<AlertProps['elevation']>();
  /** MUI `icon` prop. */
  readonly icon = input<AlertProps['icon']>();
  /** MUI `iconMapping` prop. */
  readonly iconMapping = input<AlertProps['iconMapping']>();
  /** MUI `severity` prop. */
  readonly severity = input<AlertProps['severity']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AlertProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AlertProps['slots']>();
  /** MUI `square` prop. */
  readonly square = input<AlertProps['square']>();
  /** MUI `sx` prop. */
  readonly sx = input<AlertProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<AlertProps['variant']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<AlertProps['onClose']>>[0]>();
  /** Shows the close button; clicking it emits `closed`. */
  readonly closable = input(false);

  readonly react = injectReactComponent(Alert, {
    exclude: ['closable'],
    outputs: {
      closed: 'onClose',
    },
    props: () => (this.closable() ? {} : { onClose: undefined }),
  });
}
