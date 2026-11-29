// Exits with 0 when the first version is at least the second (x.y.z, pre-release tags ignored).
// Usage: node tools/semver-at-least.mjs 11.6.0 11.5.1
const [actual, minimum] = process.argv
  .slice(2)
  .map((version) => version.replace(/^v/, '').split(/[-+]/)[0].split('.').map(Number));
if (!actual || !minimum) {
  console.error('Usage: node tools/semver-at-least.mjs <version> <minimum>');
  process.exit(2);
}
for (let i = 0; i < 3; i++) {
  const a = actual[i] ?? 0;
  const m = minimum[i] ?? 0;
  if (a !== m) process.exit(a > m ? 0 : 1);
}
process.exit(0);
