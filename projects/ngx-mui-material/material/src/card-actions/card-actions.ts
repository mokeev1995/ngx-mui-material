import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CardActions, { type CardActionsProps } from '@mui/material/CardActions';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CardActions`.
 *
 * @see https://mui.com/material-ui/react-card-actions/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-card-actions',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCardActions {
  /** MUI `classes` prop. */
  readonly classes = input<CardActionsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardActionsProps['className']>();
  /** MUI `disableSpacing` prop. */
  readonly disableSpacing = input<CardActionsProps['disableSpacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardActionsProps['sx']>();

  readonly react = injectReactComponent(CardActions);
}
