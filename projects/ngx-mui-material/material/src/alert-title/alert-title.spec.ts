import { describeWrapperContract } from '../../../test/contract';
import { MuiAlertTitle } from './alert-title';

describeWrapperContract({
  wrapper: MuiAlertTitle,
  root: '.MuiAlertTitle-root',
  inputs: { className: ['one', 'two'] },
  content: 'Title',
});
