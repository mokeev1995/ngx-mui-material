import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { flush } from '../../../test/act';
import { MuiBottomNavigationAction } from '../bottom-navigation-action/bottom-navigation-action';
import { MuiBottomNavigation } from './bottom-navigation';

describeWrapperContract({
  wrapper: MuiBottomNavigation,
  root: '.MuiBottomNavigation-root',
  inputs: {
    showLabels: [true, false],
    className: ['one', 'two'],
  },
  noClick: true,
});

@Component({
  imports: [MuiBottomNavigation, MuiBottomNavigationAction],
  template: `<mui-bottom-navigation id="nav" [(value)]="value" [showLabels]="labels()">
    <mui-bottom-navigation-action label="Recents" value="recents">
      <ng-template #icon><i class="icon">R</i></ng-template>
    </mui-bottom-navigation-action>
    <mui-bottom-navigation-action label="Favorites" value="favorites" />
    @for (extra of extras(); track extra) {
      <mui-bottom-navigation-action [label]="extra" [value]="extra" />
    }
  </mui-bottom-navigation>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly value = signal<unknown>('recents');
  readonly labels = signal(false);
  readonly extras = signal<string[]>([]);
}

const actions = (el: HTMLElement) => [
  ...el.querySelectorAll<HTMLElement>('.MuiBottomNavigationAction-root'),
];

describe('MuiBottomNavigation', () => {
  it('renders its actions in template order, the one matching [(value)] selected', async () => {
    const { el } = await renderHost(Host);
    expect(actions(el).map((a) => a.textContent)).toEqual(['RRecents', 'Favorites']);
    expect(actions(el).map((a) => a.classList.contains('Mui-selected'))).toEqual([true, false]);
  });

  it('puts the action icon template in the action', async () => {
    const { el } = await renderHost(Host);
    expect(actions(el)[0]?.querySelector('.icon')?.textContent).toBe('R');
  });

  it('writes the clicked action value back to the model', async () => {
    const { el, host } = await renderHost(Host);
    actions(el)[1]?.click();
    await flush();
    expect(host.value()).toBe('favorites');
    expect(actions(el).map((a) => a.classList.contains('Mui-selected'))).toEqual([false, true]);
  });

  it('passes showLabels to the actions and keeps added actions', async () => {
    const { el, host } = await renderHost(Host);
    host.labels.set(true);
    host.extras.set(['Nearby']);
    await flush();
    expect(actions(el)).toHaveLength(3);
    expect(actions(el).every((a) => !!a.querySelector('.MuiBottomNavigationAction-label'))).toBe(
      true,
    );
    expect(el.querySelector('.MuiBottomNavigationAction-label.Mui-selected')).not.toBeNull();
  });
});
