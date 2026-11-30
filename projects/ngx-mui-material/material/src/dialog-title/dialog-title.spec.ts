import { describeWrapperContract } from '../../../test/contract';
import { MuiDialogTitle } from './dialog-title';

describeWrapperContract({
  wrapper: MuiDialogTitle,
  root: '.MuiDialogTitle-root',
  inputs: { className: ['one', 'two'] },
  content: 'Content',
});
