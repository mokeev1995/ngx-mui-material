import { describeWrapperContract } from '../../../test/contract';
import { MuiScopedCssBaseline } from './scoped-css-baseline';

describeWrapperContract({
  wrapper: MuiScopedCssBaseline,
  root: '.MuiScopedCssBaseline-root',
  inputs: {
    className: ['first', 'second'],
    enableColorScheme: [false, true],
  },
  content: 'Content',
});
