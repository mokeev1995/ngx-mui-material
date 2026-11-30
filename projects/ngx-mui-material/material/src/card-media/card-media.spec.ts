import { describeWrapperContract } from '../../../test/contract';
import { MuiCardMedia } from './card-media';

describeWrapperContract({
  wrapper: MuiCardMedia,
  root: '.MuiCardMedia-root',
  inputs: {
    image: ['a.png', 'b.png'],
    className: ['one', 'two'],
  },
});
