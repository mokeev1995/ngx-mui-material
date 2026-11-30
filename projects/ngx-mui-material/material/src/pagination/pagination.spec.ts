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

@Component({
  imports: [MuiPagination],
  template: `<mui-pagination [count]="10" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Unbound {}

describe('MuiPagination without [(page)]', () => {
  it('stays interactive and does not switch from uncontrolled to controlled', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { el } = await renderHost(Unbound);
    const click = async (text: string) => {
      [...el.querySelectorAll<HTMLElement>('.MuiPaginationItem-root')]
        .find((item) => item.textContent === text)!
        .click();
      await flush();
    };
    expect(selected(el)).toBe('1');
    await click('1');
    await click('2');
    expect(selected(el)).toBe('2');
    await click('3');
    expect(selected(el)).toBe('3');
    expect(error.mock.calls.filter(([m]) => /uncontrolled|controlled/.test(String(m)))).toEqual([]);
    error.mockRestore();
  });
});
