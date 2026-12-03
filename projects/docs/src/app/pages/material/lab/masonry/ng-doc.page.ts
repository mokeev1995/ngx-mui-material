import type { NgDocPage } from '@ng-doc/core';
import { MuiMasonry, MuiMasonryItem } from 'ngx-mui-material/lab';
import Category from '../ng-doc.category';
import { MasonryBasicDemo } from './demos/masonry-basic-demo';
import { MasonryColumnsDemo } from './demos/masonry-columns-demo';
import { MasonryImageDemo } from './demos/masonry-image-demo';
import { MasonrySpacingDemo } from './demos/masonry-spacing-demo';
import { MasonrySsrDemo } from './demos/masonry-ssr-demo';
import { MasonrySequentialDemo } from './demos/masonry-sequential-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Masonry' : 'Masonry',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiMasonryItem],
  demos: {
    MasonryBasicDemo,
    MasonryImageDemo,
    MasonryColumnsDemo,
    MasonrySpacingDemo,
    MasonrySequentialDemo,
    MasonrySsrDemo,
  },
  playgrounds: {
    MasonryPlayground: {
      target: MuiMasonry,
      template: `<ng-doc-selector [columns]="3" [spacing]="2"><mui-masonry-item [sx]="{ height: 80, bgcolor: 'primary.light' }">1</mui-masonry-item><mui-masonry-item [sx]="{ height: 140, bgcolor: 'primary.light' }">2</mui-masonry-item><mui-masonry-item [sx]="{ height: 100, bgcolor: 'primary.light' }">3</mui-masonry-item><mui-masonry-item [sx]="{ height: 60, bgcolor: 'primary.light' }">4</mui-masonry-item></ng-doc-selector>`,
    },
  },
};

export default page;
