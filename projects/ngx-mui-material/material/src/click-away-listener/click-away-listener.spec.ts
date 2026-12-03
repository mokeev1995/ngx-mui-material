import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { renderHost } from '../../../test/render';
import { MuiClickAwayListener } from './click-away-listener';

@Component({
  imports: [MuiClickAwayListener],
  template: `<div id="outside">Outside</div>
    <mui-click-away-listener (clickAway)="away.push($event.type)">
      <div id="inside">Inside</div>
    </mui-click-away-listener>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly away: string[] = [];
}

const tick = () => new Promise<void>((resolve) => setTimeout(resolve, 20));

describe('MuiClickAwayListener', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('emits `clickAway` for a click outside the content', async () => {
    const { fixture, el } = await renderHost(Host);
    await tick();
    el.querySelector<HTMLElement>('#outside')!.click();
    expect(fixture.componentInstance.away).toEqual(['click']);
  });

  it('does not emit for a click inside the content', async () => {
    const { fixture, el } = await renderHost(Host);
    await tick();
    el.querySelector<HTMLElement>('#inside')!.click();
    expect(fixture.componentInstance.away).toEqual([]);
  });
});
