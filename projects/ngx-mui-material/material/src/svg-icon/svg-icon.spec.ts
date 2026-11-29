import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiSvgIcon } from './svg-icon';

describeWrapperContract({
  wrapper: MuiSvgIcon,
  root: '.MuiSvgIcon-root',
  inputs: {
    color: ['primary', 'error'],
    fontSize: ['small', 'large'],
    viewBox: ['0 0 24 24', '0 0 16 16'],
  },
  noClick: true,
});

describe('MuiSvgIcon', () => {
  it('renders an <svg> and hides it unless it has a title', async () => {
    const { host } = await renderWrapper(MuiSvgIcon, {});
    const svg = host.querySelector('svg.MuiSvgIcon-root') as SVGElement;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
  });

  it('exposes the icon with titleAccess', async () => {
    const { host } = await renderWrapper(MuiSvgIcon, { inputs: { titleAccess: 'Home' } });
    const svg = host.querySelector('svg.MuiSvgIcon-root') as SVGElement;
    expect(svg.getAttribute('aria-hidden')).toBeNull();
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.querySelector('title')?.textContent).toBe('Home');
  });

  it('draws the path given as `path`', async () => {
    const one = await renderWrapper(MuiSvgIcon, { inputs: { path: 'M0 0h24v24H0z' } });
    expect(one.host.querySelectorAll('svg > path')).toHaveLength(1);
    expect(one.host.querySelector('svg > path')?.getAttribute('d')).toBe('M0 0h24v24H0z');
  });

  it('draws several paths', async () => {
    const many = await renderWrapper(MuiSvgIcon, {
      inputs: { path: ['M0 0h1v1H0z', 'M2 2h1v1H2z'] },
    });
    expect(many.host.querySelectorAll('svg > path')).toHaveLength(2);
  });
});
