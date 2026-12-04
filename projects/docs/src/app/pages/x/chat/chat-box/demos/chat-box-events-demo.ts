import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-events-demo',
  imports: [MuiChatBox],
  template: `
    <p>Say “fail” to make the adapter reject the message.</p>
    <mui-chat-box
      [adapter]="adapter"
      [currentUser]="me"
      (finish)="log('finish', $event.isError ? 'with an error' : 'ok')"
      (errored)="log('errored', $event.message)"
    />
    <ul>
      @for (line of lines(); track $index) {
        <li>{{ line }}</li>
      }
    </ul>
  `,
  host: { style: 'display: block; width: 100%' },
  styles: `
    mui-chat-box {
      display: block;
      height: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxEventsDemo {
  protected readonly me = ME;
  protected readonly lines = signal<string[]>([]);
  protected readonly adapter = createDemoAdapter({
    fail: (text) => text.toLowerCase().includes('fail'),
  });

  protected log(name: string, detail: unknown): void {
    this.lines.update((lines) => [...lines, `${name}: ${String(detail)}`]);
  }
}
