import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  contentChild,
  input,
  viewChild,
} from '@angular/core';
import ListItem, { type ListItemProps } from '@mui/material/ListItem';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement } from 'react';
import { LIST_COLLECTOR, LIST_CHILD } from '../internal/list-collector';

/**
 * MUI `ListItem`. In a `mui-list` it is a child of the list (ADR 0004): put the action at the end of the
 * item in `<ng-template #secondaryAction>` (a collected child has no `reactSlot`).
 *
 * @see https://mui.com/material-ui/react-list-item/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list-item',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [
    { provide: LIST_COLLECTOR, useValue: null },
    { provide: LIST_CHILD, useExisting: MuiListItem },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListItem {
  /** MUI `alignItems` prop. */
  readonly alignItems = input<ListItemProps['alignItems']>();
  /** MUI `classes` prop. */
  readonly classes = input<ListItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListItemProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ListItemProps['component']>();
  /** MUI `dense` prop. */
  readonly dense = input<ListItemProps['dense']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<ListItemProps['disableGutters']>();
  /** MUI `disablePadding` prop. */
  readonly disablePadding = input<ListItemProps['disablePadding']>();
  /** MUI `divider` prop. */
  readonly divider = input<ListItemProps['divider']>();
  /** MUI `secondaryAction` prop. */
  readonly secondaryAction = input<ListItemProps['secondaryAction']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ListItemProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ListItemProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListItemProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');
  /** `<ng-template #secondaryAction>`: the action at the end of the item (a collected child has no `reactSlot`). */
  private readonly secondaryActionTemplate = contentChild<TemplateRef<unknown>>('secondaryAction', {
    descendants: false,
  });

  readonly child = ɵcollectableChild(LIST_COLLECTOR, ListItem, {
    content: () => this.content(),
    props: () => {
      const template = this.secondaryActionTemplate();
      return template ? { secondaryAction: createElement(AngularTemplate, { template }) } : {};
    },
  });
}
