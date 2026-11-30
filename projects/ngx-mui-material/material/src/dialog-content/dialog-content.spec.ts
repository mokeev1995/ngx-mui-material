import { describeWrapperContract } from '../../../test/contract';
import { MuiDialogContent } from './dialog-content';

describeWrapperContract({
  wrapper: MuiDialogContent,
  root: '.MuiDialogContent-root',
  inputs: { className: ['one', 'two'] },
  content: 'Content',
});
