import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiCollapse } from './collapse';

describeWrapperContract({
  wrapper: MuiCollapse,
  root: '.MuiCollapse-root',
  required: { in: true },
  inputs: {
    orientation: ['vertical', 'horizontal'],
    collapsedSize: ['0px', '40px'],
  },
  content: 'Content',
});

@Component({
  imports: [MuiCollapse],
  template: `<mui-collapse [in]="open()"><b id="box">Box</b></mui-collapse>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly open = signal(false);
}

describe('MuiCollapse', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('hides the content while closed and shows it when `in` turns true', async () => {
    const { fixture, el } = await renderHost(Host);
    const root = el.querySelector('.MuiCollapse-root');
    expect(root?.classList.contains('MuiCollapse-hidden')).toBe(true);

    fixture.componentInstance.open.set(true);
    await vi.waitFor(() => expect(root?.classList.contains('MuiCollapse-entered')).toBe(true));
    expect(el.querySelector('#box')).not.toBeNull();
  });
});
