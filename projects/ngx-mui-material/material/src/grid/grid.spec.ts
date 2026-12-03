import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiGrid } from './grid';

describeWrapperContract({
  wrapper: MuiGrid,
  root: '.MuiGrid-root',
  inputs: {
    container: [true, false],
    spacing: [1, 2],
    columns: [12, 6],
    wrap: ['wrap', 'nowrap'],
    // Responsive values are objects keyed by breakpoint.
    size: [{ xs: 12, md: 6 }, { xs: 6 }],
  },
  content: 'Content',
});

@Component({
  imports: [MuiGrid],
  template: `<mui-grid [container]="true" [spacing]="2">
    <mui-grid [size]="{ xs: 12, md: 8 }">One</mui-grid>
    <mui-grid [size]="{ xs: 12, md: 4 }">Two</mui-grid>
  </mui-grid>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Columns {}

describe('MuiGrid', () => {
  it('renders a container with the items nested in it', async () => {
    const { el } = await renderHost(Columns);
    const container = el.querySelector('.MuiGrid-container');
    expect(container).not.toBeNull();
    const items = Array.from(container?.querySelectorAll('.MuiGrid-root') ?? []);
    expect(items.map((item) => item.textContent)).toEqual(['One', 'Two']);
  });
});
