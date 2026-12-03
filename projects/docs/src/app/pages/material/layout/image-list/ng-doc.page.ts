import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { ImageListBasicDemo } from './demos/image-list-basic-demo';
import { ImageListMasonryDemo } from './demos/image-list-masonry-demo';
import { ImageListQuiltedDemo } from './demos/image-list-quilted-demo';
import { ImageListWovenDemo } from './demos/image-list-woven-demo';
import { ImageListTitleBarDemo } from './demos/image-list-title-bar-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'ImageList' : 'ImageList',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    ImageListBasicDemo,
    ImageListMasonryDemo,
    ImageListQuiltedDemo,
    ImageListWovenDemo,
    ImageListTitleBarDemo,
  },
};

export default page;
