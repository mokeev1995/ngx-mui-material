import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createConversationsAdapter, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-conversations-demo',
  imports: [MuiChatBox],
  template: `
    <mui-chat-box
      [adapter]="adapter"
      [currentUser]="me"
      [features]="features"
      [(activeConversationId)]="active"
    />
    <p>Active conversation: {{ active() ?? 'none' }}</p>
  `,
  host: { style: 'display: block; width: 100%' },
  styles: `
    mui-chat-box {
      display: block;
      height: 440px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxConversationsDemo {
  protected readonly adapter = createConversationsAdapter();
  protected readonly me = ME;
  protected readonly features = { conversationList: true };
  protected readonly active = signal<string | undefined>('trip');
}
