import type { NgDocPage } from '@ng-doc/core';
import { MuiSlider } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SliderContinuousDemo } from './demos/slider-continuous-demo';
import { SliderSizesDemo } from './demos/slider-sizes-demo';
import { SliderDiscreteDemo } from './demos/slider-discrete-demo';
import { SliderCustomMarksDemo } from './demos/slider-custom-marks-demo';
import { SliderRangeDemo } from './demos/slider-range-demo';
import { SliderVerticalDemo } from './demos/slider-vertical-demo';
import { SliderTrackDemo } from './demos/slider-track-demo';
import { SliderLabelAlwaysDemo } from './demos/slider-label-always-demo';
import { SliderInputFieldDemo } from './demos/slider-input-field-demo';
import { SliderMinimumDistanceDemo } from './demos/slider-minimum-distance-demo';
import { SliderNonLinearScaleDemo } from './demos/slider-non-linear-scale-demo';
import { SliderFormsDemo } from './demos/slider-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Slider' : 'Slider',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 10,
  demos: {
    SliderContinuousDemo,
    SliderSizesDemo,
    SliderDiscreteDemo,
    SliderCustomMarksDemo,
    SliderRangeDemo,
    SliderVerticalDemo,
    SliderTrackDemo,
    SliderLabelAlwaysDemo,
    SliderInputFieldDemo,
    SliderMinimumDistanceDemo,
    SliderNonLinearScaleDemo,
    SliderFormsDemo,
  },
  playgrounds: {
    SliderPlayground: {
      target: MuiSlider,
      template: `<ng-doc-selector aria-label="Slider" [value]="30" />`,
    },
  },
};

export default page;
