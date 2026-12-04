import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { ChatMessage } from '@mui/x-chat/headless';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, makeMessages, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-controlled-demo',
  imports: [MuiChatBox, MuiButton],
  template: `
    <mui-button variant="outlined" size="small" (click)="messages.set([])">Clear</mui-button>
    <mui-button variant="outlined" size="small" (click)="draft.set('Tell me a joke')">
      Fill the draft
    </mui-button>
    <p>{{ messages().length }} messages · draft: “{{ draft() }}”</p>
    <mui-chat-box
      [adapter]="adapter"
      [currentUser]="me"
      [(messages)]="messages"
      [(composerValue)]="draft"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  styles: `
    mui-chat-box {
      display: block;
      height: 400px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxControlledDemo {
  protected readonly adapter = createDemoAdapter();
  protected readonly me = ME;
  protected readonly messages = signal<ChatMessage[]>(makeMessages());
  protected readonly draft = signal('');
}
