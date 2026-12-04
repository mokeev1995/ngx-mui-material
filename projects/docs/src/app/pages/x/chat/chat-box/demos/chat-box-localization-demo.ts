import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { ChatLocaleText } from '@mui/x-chat/headless';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-localization-demo',
  imports: [MuiChatBox],
  template: `<mui-chat-box [adapter]="adapter" [currentUser]="me" [localeText]="localeText" />`,
  host: { style: 'display: block; width: 100%; height: 420px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxLocalizationDemo {
  protected readonly adapter = createDemoAdapter();
  protected readonly me = ME;
  /** Any text can be replaced; the rest keeps the English default. */
  protected readonly localeText: Partial<ChatLocaleText> = {
    composerInputPlaceholder: 'Напишите сообщение',
    composerInputAriaLabel: 'Сообщение',
    composerSendButtonLabel: 'Отправить',
    composerAttachButtonLabel: 'Прикрепить файл',
    scrollToBottomLabel: 'Вниз',
    threadNoMessagesLabel: 'Сообщений пока нет',
    threadNoMessagesHelperText: 'Начните разговор',
  };
}
