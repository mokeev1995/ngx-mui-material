import { describeWrapperContract } from '../../../test/contract';
import { MuiDialogContentText } from './dialog-content-text';

describeWrapperContract({
  wrapper: MuiDialogContentText,
  root: '.MuiDialogContentText-root',
  inputs: { className: ['one', 'two'] },
  content: 'Content',
});
