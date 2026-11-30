import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import CardHeader, { type CardHeaderProps } from '@mui/material/CardHeader';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `CardHeader`.
 *
 * @see https://mui.com/material-ui/react-card-header/
 *
 * @muiExclude style — inline style: [muiProps]
 * @muiExclude title — DOM attribute: MUI_DOM_ATTRIBUTES
 */
@Component({
  selector: 'mui-card-header',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiCardHeader {
  /** MUI `action` prop. */
  readonly action = input<CardHeaderProps['action']>();
  /** MUI `avatar` prop. */
  readonly avatar = input<CardHeaderProps['avatar']>();
  /** MUI `classes` prop. */
  readonly classes = input<CardHeaderProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<CardHeaderProps['className']>();
  /** MUI `disableTypography` prop. */
  readonly disableTypography = input<CardHeaderProps['disableTypography']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<CardHeaderProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<CardHeaderProps['slots']>();
  /** MUI `subheader` prop. */
  readonly subheader = input<CardHeaderProps['subheader']>();
  /** MUI `sx` prop. */
  readonly sx = input<CardHeaderProps['sx']>();

  readonly react = injectReactComponent(CardHeader);
}
