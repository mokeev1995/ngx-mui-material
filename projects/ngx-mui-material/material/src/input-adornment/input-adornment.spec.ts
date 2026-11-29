import { describeWrapperContract } from '../../../test/contract';
import { MuiInputAdornment } from './input-adornment';

describeWrapperContract({
  wrapper: MuiInputAdornment,
  root: '.MuiInputAdornment-root',
  inputs: { position: ['start', 'end'], disablePointerEvents: [true, false] },
  content: 'Content',
});
