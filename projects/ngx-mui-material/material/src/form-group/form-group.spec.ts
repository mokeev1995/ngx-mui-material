import { describeWrapperContract } from '../../../test/contract';
import { MuiFormGroup } from './form-group';

describeWrapperContract({
  wrapper: MuiFormGroup,
  root: '.MuiFormGroup-root',
  inputs: { row: [true, false] },
  content: 'Content',
});
