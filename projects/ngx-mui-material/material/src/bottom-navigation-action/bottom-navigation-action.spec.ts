import { describeWrapperContract } from '../../../test/contract';
import { MuiBottomNavigationAction } from './bottom-navigation-action';

describeWrapperContract({
  wrapper: MuiBottomNavigationAction,
  root: '.MuiBottomNavigationAction-root',
  inputs: {
    label: ['Home', 'Favorites'],
    value: ['home', 'favorites'],
    showLabel: [true, false],
    disabled: [true, false],
  },
});
