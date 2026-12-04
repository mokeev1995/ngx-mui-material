import type { NgDocPage } from '@ng-doc/core';
import { MuiSkeleton } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { SkeletonAnimationsDemo } from './demos/skeleton-animations-demo';
import { SkeletonBasicDemo } from './demos/skeleton-basic-demo';
import { SkeletonChildrenDemo } from './demos/skeleton-children-demo';
import { SkeletonYoutubeDemo } from './demos/skeleton-youtube-demo';
import { SkeletonFacebookDemo } from './demos/skeleton-facebook-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Skeleton' : 'Skeleton',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    SkeletonFacebookDemo,
    SkeletonYoutubeDemo,
    SkeletonBasicDemo,
    SkeletonAnimationsDemo,
    SkeletonChildrenDemo,
  },
  playgrounds: {
    SkeletonPlayground: {
      target: MuiSkeleton,
      template: `<ng-doc-selector [width]="210" [height]="60" />`,
    },
  },
};

export default page;
