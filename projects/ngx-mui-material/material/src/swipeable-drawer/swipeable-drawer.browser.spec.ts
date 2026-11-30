import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiSwipeableDrawer } from './swipeable-drawer';

@Component({
  imports: [MuiSwipeableDrawer],
  template: `<mui-swipeable-drawer
    [open]="open()"
    [swipeAreaWidth]="40"
    (opened)="open.set(true); log.push('opened')"
    (closed)="open.set(false); log.push('closed')"
  >
    <p id="inside">Menu</p>
  </mui-swipeable-drawer>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(false);
  readonly log: string[] = [];
}

function touch(type: string, x: number, y: number, target: Element): void {
  const point = new Touch({
    identifier: 1,
    target,
    clientX: x,
    clientY: y,
    pageX: x,
    pageY: y,
  });
  const live = type === 'touchend' ? [] : [point];
  target.dispatchEvent(
    new TouchEvent(type, {
      touches: live,
      targetTouches: live,
      changedTouches: [point],
      bubbles: true,
      cancelable: true,
    }),
  );
}

// Swiping depends on real layout and touch handling, which jsdom does not have.
describe('MuiSwipeableDrawer (browser)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    // Leave no MUI styles behind for the specs that count them.
    document.head.querySelectorAll('style[data-emotion]').forEach((node) => node.remove());
  });

  it('opens when the swipe area at the screen edge is dragged inwards', async () => {
    const { host } = await renderHost(Host);
    const area = document.querySelector('.PrivateSwipeArea-root');
    if (!area) throw new Error('The swipe area is not rendered.');

    touch('touchstart', 5, 200, area);
    for (const x of [30, 90, 160, 240]) {
      touch('touchmove', x, 200, area);
      await settle(1);
    }
    touch('touchend', 240, 200, area);
    await settle();

    expect(host.log).toContain('opened');
    expect(host.open()).toBe(true);
    expect(document.querySelector('#inside')).not.toBeNull();
  });
});
