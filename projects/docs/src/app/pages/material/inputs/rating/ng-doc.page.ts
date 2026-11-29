import type { NgDocPage } from '@ng-doc/core';
import { MuiRating } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { RatingBasicDemo } from './demos/rating-basic-demo';
import { RatingHoverDemo } from './demos/rating-hover-demo';
import { RatingSizesDemo } from './demos/rating-sizes-demo';
import { RatingPrecisionDemo } from './demos/rating-precision-demo';
import { RatingCustomizationDemo } from './demos/rating-customization-demo';
import { RatingFormsDemo } from './demos/rating-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Rating' : 'Rating',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 9,
  demos: {
    RatingBasicDemo,
    RatingHoverDemo,
    RatingSizesDemo,
    RatingPrecisionDemo,
    RatingCustomizationDemo,
    RatingFormsDemo,
  },
  playgrounds: {
    RatingPlayground: {
      target: MuiRating,
      template: `<ng-doc-selector aria-label="Rating" [value]="3" />`,
    },
  },
};

export default page;
