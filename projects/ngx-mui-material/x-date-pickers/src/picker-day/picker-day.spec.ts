import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { describeWrapperContract } from '../../../test/contract';
import { withDatePickers } from '../with-date-pickers/with-date-pickers';
import { MuiPickerDay } from './picker-day';

describeWrapperContract({
  wrapper: MuiPickerDay,
  root: '.MuiPickerDay-root',
  features: [withDatePickers({ dateAdapter: AdapterDayjs })],
  required: { day: dayjs('2026-03-04') },
  inputs: {
    selected: [true, false],
    today: [true, false],
    disabled: [true, false],
  },
});
