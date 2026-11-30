import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiPagination } from './pagination';

describeWrapperContract({
  wrapper: MuiPagination,
  root: '.MuiPagination-root',
  inputs: {
    count: [5, 10],
    shape: ['circular', 'rounded'],
    variant: ['text', 'outlined'],
    size: ['small', 'large'],
    color: ['primary', 'secondary'],
    disabled: [true, false],
  },
  noClick: true,
});

@Component({
  imports: [MuiPagination],
  template: `<mui-pagination id="pages" [count]="10" [(page)]="page" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly page = signal<number | undefined>(2);
}

const selected = (el: HTMLElement) =>
  el.querySelector('.MuiPaginationItem-root.Mui-selected')?.textContent;

describe('MuiPagination', () => {
  it('marks the current page and follows [(page)]', async () => {
    const { el, host } = await renderHost(Host);
    expect(selected(el)).toBe('2');
    host.page.set(5);
    await flush();
    expect(selected(el)).toBe('5');
  });

  it('writes the clicked page back to the model', async () => {
    const { el, host } = await renderHost(Host);
    const button = [...el.querySelectorAll<HTMLElement>('.MuiPaginationItem-root')].find(
      (item) => item.textContent === '4',
    )!;
    button.click();
    await flush();
    expect(host.page()).toBe(4);
    expect(selected(el)).toBe('4');
  });
});
