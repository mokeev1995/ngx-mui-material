import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import FormControlLabel, { type FormControlLabelProps } from '@mui/material/FormControlLabel';
import {
  MUI_DOM_ATTRIBUTES,
  ɵcreateCollector,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { createElement } from 'react';

/** Children of `mui-form-control-label` register with this collector (ADR 0004). */
export const FORM_CONTROL_LABEL_COLLECTOR = ɵcreateCollector('form-control-label');

/**
 * MUI `FormControlLabel`: a label for the `mui-checkbox`, `mui-switch` or `mui-radio` placed inside it.
 * The nested control is collected as MUI's `control` (ADR 0004) and keeps its own `[(checked)]`,
 * `formControlName` or `[formField]`; the label's `disabled` and `required` reach it.
 *
 * @see https://mui.com/material-ui/react-form-control-label/
 *
 * @muiExclude checked — the nested control owns its state
 * @muiExclude control — the nested `mui-checkbox`, `mui-switch` or `mui-radio` is collected as it
 * @muiExclude onChange — the nested control owns its state
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-form-control-label',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(FORM_CONTROL_LABEL_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiFormControlLabel {
  /** MUI `classes` prop. */
  readonly classes = input<FormControlLabelProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<FormControlLabelProps['className']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<FormControlLabelProps['disabled']>();
  /** MUI `disableTypography` prop. */
  readonly disableTypography = input<FormControlLabelProps['disableTypography']>();
  /** MUI `label` prop. */
  readonly label = input<FormControlLabelProps['label']>();
  /** MUI `labelPlacement` prop. */
  readonly labelPlacement = input<FormControlLabelProps['labelPlacement']>();
  /** MUI `name` prop. */
  readonly name = input<FormControlLabelProps['name']>();
  /** MUI `required` prop. */
  readonly required = input<FormControlLabelProps['required']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<FormControlLabelProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<FormControlLabelProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<FormControlLabelProps['sx']>();
  /** MUI `value` prop. */
  readonly value = input<FormControlLabelProps['value']>();

  private readonly collector = ɵinjectCollector(FORM_CONTROL_LABEL_COLLECTOR);

  readonly react = injectReactComponent(FormControlLabel, {
    props: () => ({
      control: ɵrenderCollected(this.collector)[0] ?? createElement('span'),
    }),
  });
}
