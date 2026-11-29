import { describeWrapperContract } from '../../../test/contract';
import { MuiFormHelperText } from './form-helper-text';

describeWrapperContract({
  wrapper: MuiFormHelperText,
  root: '.MuiFormHelperText-root',
  inputs: { error: [true, false], variant: ['filled', 'outlined'], margin: ['dense', undefined] },
  content: 'Content',
});
