import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiImageListItem } from '../image-list-item/image-list-item';
import { MuiImageListItemImg } from '../image-list-item/image-list-item-img';
import { MuiImageListItemBar } from '../image-list-item-bar/image-list-item-bar';
import { MuiImageList } from './image-list';

describeWrapperContract({
  wrapper: MuiImageList,
  root: '.MuiImageList-root',
  inputs: {
    cols: [2, 3],
    gap: [4, 8],
    rowHeight: [100, 'auto'],
    variant: ['standard', 'masonry'],
  },
});

@Component({
  imports: [MuiImageList, MuiImageListItem, MuiImageListItemImg, MuiImageListItemBar],
  template: `<mui-image-list [cols]="3" [gap]="8">
    <mui-image-list-item [cols]="2">
      <img muiImageListItemImg src="a.jpg" alt="A" />
      <mui-image-list-item-bar title="First" />
    </mui-image-list-item>
    @if (more()) {
      <mui-image-list-item><img muiImageListItemImg src="b.jpg" alt="B" /></mui-image-list-item>
    }
    <mui-image-list-item><img muiImageListItemImg src="c.jpg" alt="C" /></mui-image-list-item>
  </mui-image-list>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Gallery {
  readonly more = signal(false);
}

const alts = (el: HTMLElement) =>
  Array.from(el.querySelectorAll('.MuiImageListItem-root img')).map((i) => i.getAttribute('alt'));

describe('MuiImageList', () => {
  it('renders ul > li with the columns set on the list', async () => {
    const { el } = await renderHost(Gallery);
    const list = el.querySelector('ul.MuiImageList-root') as HTMLElement;
    expect(list).not.toBeNull();
    expect(list.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
    expect(list.querySelectorAll(':scope > li.MuiImageListItem-root')).toHaveLength(2);
  });

  it('lets an item span columns and styles its img', async () => {
    const { el } = await renderHost(Gallery);
    const first = el.querySelector('li.MuiImageListItem-root') as HTMLElement;
    expect(first.style.gridColumnEnd).toBe('span 2');
    expect(first.querySelector('img')?.classList.contains('MuiImageListItem-img')).toBe(true);
    expect(first.querySelector('.MuiImageListItemBar-title')?.textContent).toBe('First');
  });

  it('keeps template order when an item appears', async () => {
    const { el, host } = await renderHost(Gallery);
    host.more.set(true);
    await flush();
    expect(alts(el)).toEqual(['A', 'B', 'C']);
  });
});
