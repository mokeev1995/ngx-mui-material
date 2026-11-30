import { describeWrapperContract } from '../../../test/contract';
import { MuiTableCell } from './table-cell';

describeWrapperContract({
  wrapper: MuiTableCell,
  root: '.MuiTableCell-root',
  content: 'Content',
  inputs: {
    align: ['left', 'right'],
    padding: ['none', 'normal'],
    size: ['small', 'medium'],
    variant: ['head', 'body'],
    sortDirection: ['asc', 'desc'],
  },
});
