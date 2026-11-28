import manifest from '../../package.json';
import { VERSION } from './version';

describe('VERSION', () => {
  it('matches the version in the library package.json', () => {
    expect(VERSION.full).toBe(manifest.version);
  });

  it('exposes major, minor and patch parts', () => {
    const [major, minor, patch] = manifest.version.split('.');
    expect([VERSION.major, VERSION.minor, VERSION.patch]).toEqual([major, minor, patch]);
  });
});
