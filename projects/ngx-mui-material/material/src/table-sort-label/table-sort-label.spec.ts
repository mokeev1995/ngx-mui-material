import { describeWrapperContract } from '../../../test/contract';
import { MuiTableSortLabel } from './table-sort-label';

describeWrapperContract({
  wrapper: MuiTableSortLabel,
  root: '.MuiTableSortLabel-root',
  content: 'Content',
  inputs: {
    active: [true, false],
    direction: ['asc', 'desc'],
    hideSortIcon: [true, false],
  },
});
