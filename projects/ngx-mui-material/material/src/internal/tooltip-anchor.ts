import Tooltip, { type TooltipProps } from '@mui/material/Tooltip';
import { createElement, type ReactNode } from 'react';

/** Props of {@link TooltipWithAnchor}: MUI's, with any content as `children`. @internal */
export type TooltipWithAnchorProps = Omit<TooltipProps, 'children'> & {
  readonly children?: ReactNode;
  /** DOM attributes of the anchor element. */
  readonly anchor?: Record<string, unknown>;
};

/**
 * `Tooltip` around an element of its own. MUI needs one measurable child that takes a ref and event
 * handlers, but a wrapper's content is projected into a `display: contents` node that is neither.
 * The wrapper's DOM attributes (`id`, `aria-label` …) land on this element: MUI uses `id` for the
 * tooltip popper and `title` for its text.
 *
 * @internal
 */
export function TooltipWithAnchor({ children, anchor, ...props }: TooltipWithAnchorProps) {
  return createElement(
    Tooltip,
    props as TooltipProps,
    createElement(
      'span',
      { ...anchor, 'data-mui-tooltip-anchor': '', style: { display: 'inline-block' } },
      children,
    ),
  );
}
