import type { NgDocPage } from '@ng-doc/core';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import Category from '../ng-doc.category';
import { ChatBoxBasicDemo } from './demos/chat-box-basic-demo';
import { ChatBoxConversationsDemo } from './demos/chat-box-conversations-demo';
import { ChatBoxControlledDemo } from './demos/chat-box-controlled-demo';
import { ChatBoxAppearanceDemo } from './demos/chat-box-appearance-demo';
import { ChatBoxSuggestionsDemo } from './demos/chat-box-suggestions-demo';
import { ChatBoxLocalizationDemo } from './demos/chat-box-localization-demo';
import { ChatBoxEventsDemo } from './demos/chat-box-events-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: 'Chat Box',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 1,
  demos: {
    ChatBoxBasicDemo,
    ChatBoxConversationsDemo,
    ChatBoxControlledDemo,
    ChatBoxAppearanceDemo,
    ChatBoxSuggestionsDemo,
    ChatBoxLocalizationDemo,
    ChatBoxEventsDemo,
  },
  playgrounds: {
    ChatBoxPlayground: {
      target: MuiChatBox,
      template: `<ng-doc-selector [adapter]="$any({})" style="display: block; height: 360px" />`,
    },
  },
};

export default page;
