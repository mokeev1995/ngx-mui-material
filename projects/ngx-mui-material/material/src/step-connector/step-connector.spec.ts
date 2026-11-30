import { describeWrapperContract } from '../../../test/contract';
import { MuiStepConnector } from './step-connector';

describeWrapperContract({
  wrapper: MuiStepConnector,
  root: '.MuiStepConnector-root',
  inputs: {
    className: ['one', 'two'],
  },
  noClick: true,
});
