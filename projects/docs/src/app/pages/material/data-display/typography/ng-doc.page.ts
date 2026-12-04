import type { NgDocPage } from '@ng-doc/core';
import { MuiTypography } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TypographyTypesDemo } from './demos/typography-types-demo';
import { TypographyComponentDemo } from './demos/typography-component-demo';
import { TypographyLayoutDemo } from './demos/typography-layout-demo';
import { TypographyVariantMappingDemo } from './demos/typography-variant-mapping-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Typography' : 'Typography',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    TypographyVariantMappingDemo,
    TypographyTypesDemo,
    TypographyComponentDemo,
    TypographyLayoutDemo,
  },
  playgrounds: {
    TypographyPlayground: {
      target: MuiTypography,
      template: `<ng-doc-selector>Typography</ng-doc-selector>`,
    },
  },
};

export default page;
