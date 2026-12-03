import manifest from '../../package.json';
import { VERSION } from './version';

describe('VERSION', () => {
  it('matches the version in the library package.json', () => {
    expect(VERSION.full).toBe(manifest.version);
  });

  it('exposes major, minor and patch parts', () => {
    // Angular's `Version` keeps a pre-release suffix in the patch: `0.1.0-alpha.1` has the patch `0-alpha.1`.
    const [major, minor, ...rest] = manifest.version.split('.');
    expect([VERSION.major, VERSION.minor, VERSION.patch]).toEqual([major, minor, rest.join('.')]);
  });
});
