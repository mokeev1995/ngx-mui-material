import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, makeMessages, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-basic-demo',
  imports: [MuiChatBox],
  template: `<mui-chat-box [adapter]="adapter" [initialMessages]="messages" [currentUser]="me" />`,
  host: { style: 'display: block; width: 100%; height: 480px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxBasicDemo {
  protected readonly adapter = createDemoAdapter();
  protected readonly messages = makeMessages();
  protected readonly me = ME;
}
