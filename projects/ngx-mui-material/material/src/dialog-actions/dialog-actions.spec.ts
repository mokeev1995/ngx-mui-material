import { describeWrapperContract } from '../../../test/contract';
import { MuiDialogActions } from './dialog-actions';

describeWrapperContract({
  wrapper: MuiDialogActions,
  root: '.MuiDialogActions-root',
  inputs: { className: ['one', 'two'] },
  content: 'Content',
});
