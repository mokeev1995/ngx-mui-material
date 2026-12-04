import type { NgDocPage } from '@ng-doc/core';
import { MuiLink } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { LinkBasicDemo } from './demos/link-basic-demo';
import { LinkUnderlineDemo } from './demos/link-underline-demo';
import { LinkColorDemo } from './demos/link-color-demo';
import { LinkButtonDemo } from './demos/link-button-demo';
import { LinkAccessibilityDemo } from './demos/link-accessibility-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Link' : 'Link',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { LinkAccessibilityDemo, LinkBasicDemo, LinkUnderlineDemo, LinkColorDemo, LinkButtonDemo },
  playgrounds: {
    LinkPlayground: {
      target: MuiLink,
      template: `<ng-doc-selector href="#">A link</ng-doc-selector>`,
    },
  },
};

export default page;
