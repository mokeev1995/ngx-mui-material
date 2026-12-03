import type { NgDocPage } from '@ng-doc/core';
import { MuiClickAwayListener } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { ClickAwayListenerBasicDemo } from './demos/click-away-listener-basic-demo';
import { ClickAwayListenerLeadingEdgeDemo } from './demos/click-away-listener-leading-edge-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Click-Away Listener' : 'Click-Away Listener',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: { ClickAwayListenerBasicDemo, ClickAwayListenerLeadingEdgeDemo },
  playgrounds: {
    ClickAwayListenerPlayground: {
      target: MuiClickAwayListener,
      template: `<ng-doc-selector><span>Content</span></ng-doc-selector>`,
    },
  },
};

export default page;
