/**
 * Props shared by the transition wrappers (`Fade`, `Grow`, `Slide`, `Zoom`). A transition styles
 * its child element, which for projected content is the `display: contents` wrapper of the
 * bridge; such an element has no box, so the transition would have no visible effect. `block`
 * gives it one.
 */
export function transitionProps(): { style: { display: 'block' } } {
  return { style: { display: 'block' } };
}
