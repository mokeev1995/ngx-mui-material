import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Box, { type BoxProps } from '@mui/material/Box';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Box`.
 *
 * @see https://mui.com/material-ui/react-box/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-box',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBox {
  /** MUI `classes` prop. */
  readonly classes = input<BoxProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BoxProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BoxProps['component']>();
  /** MUI `sx` prop. */
  readonly sx = input<BoxProps['sx']>();

  readonly react = injectReactComponent(Box);
}
