import type { NgDocPage } from '@ng-doc/core';
import Category from '../ng-doc.category';
import { FormsPlainDemo } from './demos/forms-plain-demo';
import { FormsSignalFormsDemo } from './demos/forms-signal-forms-demo';
import { FormsReactiveDemo } from './demos/forms-reactive-demo';
import { FormsTemplateDrivenDemo } from './demos/forms-template-driven-demo';
import { FormsMessagesDemo } from './demos/forms-messages-demo';
import { FormsShowWhenDemo } from './demos/forms-show-when-demo';
import { FormsDisabledReadonlyDemo } from './demos/forms-disabled-readonly-demo';
import { FormsRegistrationDemo } from './demos/forms-registration-demo';
import { FormsCustomControlDemo } from './demos/forms-custom-control-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Формы' : 'Forms',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 2,
  demos: {
    FormsPlainDemo,
    FormsSignalFormsDemo,
    FormsReactiveDemo,
    FormsTemplateDrivenDemo,
    FormsMessagesDemo,
    FormsShowWhenDemo,
    FormsDisabledReadonlyDemo,
    FormsRegistrationDemo,
    FormsCustomControlDemo,
  },
};

export default page;
