import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiImageListItemBar } from './image-list-item-bar';

describeWrapperContract({
  wrapper: MuiImageListItemBar,
  root: '.MuiImageListItemBar-root',
  inputs: {
    position: ['below', 'bottom'],
    actionPosition: ['left', 'right'],
    subtitle: ['one', 'two'],
  },
});

@Component({
  imports: [MuiImageListItemBar, ReactSlot],
  template: `<mui-image-list-item-bar title="Breakfast" subtitle="@author">
    <ng-template reactSlot="actionIcon"><button class="info">i</button></ng-template>
  </mui-image-list-item-bar>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Bar {}

describe('MuiImageListItemBar', () => {
  it('shows the title, the subtitle and the action icon', async () => {
    const { el } = await renderHost(Bar);
    expect(el.querySelector('.MuiImageListItemBar-title')?.textContent).toBe('Breakfast');
    expect(el.querySelector('.MuiImageListItemBar-subtitle')?.textContent).toBe('@author');
    expect(el.querySelector('.MuiImageListItemBar-actionIcon .info')).not.toBeNull();
  });
});
