import type { NgDocPage } from '@ng-doc/core';
import { MuiTextareaAutosize } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { TextareaAutosizeBasicDemo } from './demos/textarea-autosize-basic-demo';
import { TextareaAutosizeMinMaxRowsDemo } from './demos/textarea-autosize-min-max-rows-demo';
import { TextareaAutosizeFormsDemo } from './demos/textarea-autosize-forms-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Textarea Autosize' : 'Textarea Autosize',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 6,
  demos: {
    TextareaAutosizeBasicDemo,
    TextareaAutosizeMinMaxRowsDemo,
    TextareaAutosizeFormsDemo,
  },
  playgrounds: {
    TextareaAutosizePlayground: {
      target: MuiTextareaAutosize,
      template: `<ng-doc-selector placeholder="Type here" />`,
    },
  },
};

export default page;
