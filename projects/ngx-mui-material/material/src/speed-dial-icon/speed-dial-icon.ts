import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import SpeedDialIcon, { type SpeedDialIconProps } from '@mui/material/SpeedDialIcon';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { SPEED_DIAL_ICON_COLLECTOR } from '../internal/speed-dial-collector';

/**
 * MUI `SpeedDialIcon`. In a `mui-speed-dial` it is the icon of the trigger (ADR 0004).
 *
 * @see https://mui.com/material-ui/react-speed-dial-icon/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-speed-dial-icon',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSpeedDialIcon {
  /** MUI `classes` prop. */
  readonly classes = input<SpeedDialIconProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SpeedDialIconProps['className']>();
  /** MUI `icon` prop. */
  readonly icon = input<SpeedDialIconProps['icon']>();
  /** MUI `open` prop. */
  readonly open = input<SpeedDialIconProps['open']>();
  /** MUI `openIcon` prop. */
  readonly openIcon = input<SpeedDialIconProps['openIcon']>();
  /** MUI `sx` prop. */
  readonly sx = input<SpeedDialIconProps['sx']>();

  readonly child = ɵcollectableChild(SPEED_DIAL_ICON_COLLECTOR, SpeedDialIcon);
}
