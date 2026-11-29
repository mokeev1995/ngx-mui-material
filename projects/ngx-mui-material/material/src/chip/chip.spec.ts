import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactSlot } from 'ngx-react-interop';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost, renderWrapper } from '../../../test/render';
import { MuiChip } from './chip';

describeWrapperContract({
  wrapper: MuiChip,
  root: '.MuiChip-root',
  required: { label: 'Chip', deletable: true },
  inputs: {
    variant: ['filled', 'outlined'],
    color: ['primary', 'secondary'],
    size: ['small', 'medium'],
    disabled: [false, true],
  },
  outputs: {
    delete: (root) =>
      root
        .querySelector('.MuiChip-deleteIcon')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true })),
  },
});

@Component({
  imports: [MuiChip, ReactSlot],
  template: `
    <mui-chip id="avatar" label="With avatar">
      <ng-template reactSlot="avatar"><span class="avatar">A</span></ng-template>
    </mui-chip>
    <mui-chip id="icon" label="With icon">
      <ng-template reactSlot="icon"><i class="icon">I</i></ng-template>
    </mui-chip>
    <mui-chip id="plain" label="Plain" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('MuiChip', () => {
  it('shows the label', async () => {
    const { host } = await renderWrapper(MuiChip, { inputs: { label: 'Tag' } });
    expect(host.querySelector('.MuiChip-label')?.textContent).toBe('Tag');
  });

  it('renders avatar and icon templates inside the chip, before the label', async () => {
    const { el } = await renderHost(Host);
    const withAvatar = el.querySelector('#avatar') as HTMLElement;
    expect(withAvatar.querySelector('.avatar')?.textContent).toBe('A');
    expect(withAvatar.querySelector('.MuiChip-label')?.previousElementSibling?.textContent).toBe(
      'A',
    );
    expect(el.querySelector('#icon .icon')?.textContent).toBe('I');
  });

  it('shows the delete icon only when deletable', async () => {
    const deletable = await renderWrapper(MuiChip, { inputs: { label: 'Tag', deletable: true } });
    expect(deletable.host.querySelector('.MuiChip-deleteIcon')).not.toBeNull();
  });

  it('shows no delete icon by default', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('#plain .MuiChip-deleteIcon')).toBeNull();
  });
});
