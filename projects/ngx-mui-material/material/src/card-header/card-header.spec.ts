import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { renderHost } from '../../../test/render';
import { describeWrapperContract } from '../../../test/contract';
import { MuiCardHeader } from './card-header';

describeWrapperContract({
  wrapper: MuiCardHeader,
  root: '.MuiCardHeader-root',
  inputs: {
    title: ['One', 'Two'],
    subheader: ['A', 'B'],
  },
});

@Component({
  imports: [MuiCardHeader, ReactSlot],
  template: `<mui-card-header title="Title">
    <ng-template reactSlot="avatar"><i class="av">R</i></ng-template>
    <ng-template reactSlot="action"><b class="act">…</b></ng-template>
  </mui-card-header>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Slots {}

describe('MuiCardHeader', () => {
  it('renders the avatar and action templates in their places', async () => {
    const { el } = await renderHost(Slots);
    expect(el.querySelector('.MuiCardHeader-avatar .av')?.textContent).toBe('R');
    expect(el.querySelector('.MuiCardHeader-action .act')).not.toBeNull();
  });
});
