import { ChangeDetectionStrategy, Component } from '@angular/core';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiSelect } from '../select/select';
import { MuiMenuItem } from './menu-item';

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [value]="'a'">
    <mui-menu-item value="a" [dense]="true">Alpha</mui-menu-item>
    <mui-menu-item value="b" [divider]="true">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class InSelect {}

describe('MuiMenuItem', () => {
  it('renders its projected text as an option of the enclosing select', async () => {
    const { el } = await renderHost(InSelect);
    el.querySelector('[role="combobox"]')!.dispatchEvent(
      new MouseEvent('mousedown', { bubbles: true, button: 0 }),
    );
    await flush();
    const items = Array.from(document.body.querySelectorAll('.MuiMenuItem-root'));
    expect(items.map((item) => item.textContent)).toEqual(['Alpha', 'Beta']);
    expect(items[1]!.classList.contains('MuiMenuItem-divider')).toBe(true);
    document.body.querySelectorAll('.MuiPopover-root').forEach((node) => node.remove());
  });
});
