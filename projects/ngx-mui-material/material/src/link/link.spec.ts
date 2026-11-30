import { describeWrapperContract } from '../../../test/contract';
import { MuiLink } from './link';

describeWrapperContract({
  wrapper: MuiLink,
  root: '.MuiLink-root',
  inputs: {
    underline: ['none', 'always'],
    color: ['secondary', 'error'],
    variant: ['body1', 'caption'],
    className: ['one', 'two'],
  },
  content: 'Content',
});
