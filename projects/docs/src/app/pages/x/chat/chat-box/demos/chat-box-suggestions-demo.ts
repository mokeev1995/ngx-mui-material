import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-suggestions-demo',
  imports: [MuiChatBox],
  template: `<mui-chat-box
    [adapter]="adapter"
    [currentUser]="me"
    [suggestions]="suggestions"
    [suggestionsAutoSubmit]="true"
  />`,
  host: { style: 'display: block; width: 100%; height: 420px' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxSuggestionsDemo {
  protected readonly adapter = createDemoAdapter();
  protected readonly me = ME;
  protected readonly suggestions = [
    'What can you do?',
    'Plan a weekend in Lisbon',
    'Explain signals in Angular',
  ];
}
