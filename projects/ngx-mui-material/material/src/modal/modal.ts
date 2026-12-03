import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import Modal, { type ModalProps } from '@mui/material/Modal';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Modal`: the base of dialogs and menus: portal, backdrop, focus trap and scroll lock. Set `[open]` and handle `(closed)` (reason `backdropClick` or `escapeKeyDown`). Put the content in an element of its own; the modal focuses the projected content wrapper.
 *
 * @see https://mui.com/material-ui/react-modal/
 */
@Component({
  selector: 'mui-modal',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiModal {
  /** MUI `classes` prop. */
  readonly classes = input<ModalProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ModalProps['className']>();
  /** MUI `closeAfterTransition` prop. */
  readonly closeAfterTransition = input<ModalProps['closeAfterTransition']>();
  /** MUI `component` prop. */
  readonly component = input<ModalProps['component']>();
  /** MUI `container` prop. */
  readonly container = input<ModalProps['container']>();
  /** MUI `disableAutoFocus` prop. */
  readonly disableAutoFocus = input<ModalProps['disableAutoFocus']>();
  /** MUI `disableEnforceFocus` prop. */
  readonly disableEnforceFocus = input<ModalProps['disableEnforceFocus']>();
  /** MUI `disablePortal` prop. */
  readonly disablePortal = input<ModalProps['disablePortal']>();
  /** MUI `disableRestoreFocus` prop. */
  readonly disableRestoreFocus = input<ModalProps['disableRestoreFocus']>();
  /** MUI `disableScrollLock` prop. */
  readonly disableScrollLock = input<ModalProps['disableScrollLock']>();
  /** MUI `hideBackdrop` prop. */
  readonly hideBackdrop = input<ModalProps['hideBackdrop']>();
  /** MUI `keepMounted` prop. */
  readonly keepMounted = input<ModalProps['keepMounted']>();
  /** MUI `open` prop. */
  readonly open = input<ModalProps['open']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ModalProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ModalProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ModalProps['sx']>();
  /** MUI `onClose`. */
  readonly closed = output<Parameters<NonNullable<ModalProps['onClose']>>[1]>();
  /** MUI `onTransitionEnter`. */
  readonly transitionEnter = output();
  /** MUI `onTransitionExited`. */
  readonly transitionExited = output();

  readonly react = injectReactComponent(Modal, {
    // The modal focuses its child element; the projected content wrapper is `display: contents`,
    // which cannot take focus, so it becomes a block here.
    props: () => {
      const sx = this.sx();
      return {
        sx: [
          { '& > [data-nri-content]': { display: 'block !important' } },
          ...(Array.isArray(sx) ? sx : [sx]),
        ] as ModalProps['sx'],
      };
    },
    outputs: {
      closed: { prop: 'onClose', map: ɵsecondArgument },
    },
  });
}
