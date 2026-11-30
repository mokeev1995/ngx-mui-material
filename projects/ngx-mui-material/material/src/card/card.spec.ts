import { describeWrapperContract } from '../../../test/contract';
import { MuiCard } from './card';

describeWrapperContract({
  wrapper: MuiCard,
  root: '.MuiCard-root',
  inputs: {
    raised: [true, false],
    variant: ['elevation', 'outlined'],
  },
  content: 'Content',
});
