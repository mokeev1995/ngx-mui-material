---
name: tdd
description: Red-green-refactor workflow for ngx-mui-material. Use before writing or changing any library, schematic, tool or docs code (features, fixes, refactors).
---

# TDD in this repo

1. **List the behaviors** you are about to implement as test names (one `it` per behavior) in the spec file or in the ROADMAP task.
2. **Red.** Write ONE failing test next to the code (`button.ts` → `button.spec.ts`; layout-dependent → `button.browser.spec.ts`). Run it and check it fails for the right reason (an assertion, not a typo):
   ```bash
   npx ng test ngx-mui-material --watch=false --include='**/button.spec.ts'
   npm run test:browser -- --include='**/slider.browser.spec.ts'
   ```
3. **Green.** The simplest code that passes. Nothing extra (YAGNI).
4. **Refactor** with the tests green: names, duplication, reuse of core primitives. Re-run the file, then `npm test`.
5. Repeat until the list is done, then `npm run test:coverage` (≥ 90 % gate).

## Templates (available from stage 2)

Wrapper contract and specific behavior:

```ts
import { describeWrapperContract } from '../../../test/contract';
import { renderWrapper } from '../../../test/render';
import { MuiChip } from './chip';

describeWrapperContract({
  wrapper: MuiChip,
  selector: 'mui-chip',
  inputs: { label: ['A', 'B'], variant: ['filled', 'outlined'] },
});

it('emits delete with the event', async () => {
  const { host, root } = await renderWrapper(`<mui-chip label="x" (delete)="deleted = true" />`, {
    imports: [MuiChip],
  });
  root.querySelector<HTMLElement>('.MuiChip-deleteIcon')!.click();
  expect(host.deleted).toBe(true);
});
```

Form control: `describeFormControlContract({ wrapper: MuiTextField, selector: 'mui-text-field', values: ['a', 'b'], type: (el, v) => …, blur: (el) => … })` covers the 9 scenarios of PLAN §1.6.

## Rules

- Every bug fix starts with a test that reproduces it.
- Test behavior through the public API and the rendered MUI DOM; never private fields.
- Always cover cleanup on destroy, StrictMode double effects (where React code is ours) and `PLATFORM_ID = 'server'` where the DOM is touched.
- Assert in-place updates: keep the element from before and `expect(after).toBe(before)`.
