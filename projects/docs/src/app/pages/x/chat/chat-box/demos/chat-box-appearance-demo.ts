import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiChatBox } from 'ngx-mui-material/x-chat';
import { createDemoAdapter, makeMessages, ME } from '../../sample';

@Component({
  selector: 'docs-chat-box-appearance-demo',
  imports: [MuiChatBox, MuiButton],
  template: `
    <mui-button size="small" (click)="toggleVariant()">Variant: {{ variant() }}</mui-button>
    <mui-button size="small" (click)="toggleDensity()">Density: {{ density() }}</mui-button>
    <mui-button size="small" (click)="toggleHeader()">
      Header: {{ features().conversationHeader ? 'on' : 'off' }}
    </mui-button>
    <mui-chat-box
      [adapter]="adapter"
      [initialMessages]="messages"
      [currentUser]="me"
      [variant]="variant()"
      [density]="density()"
      [features]="features()"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  styles: `
    mui-chat-box {
      display: block;
      height: 420px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxAppearanceDemo {
  protected readonly adapter = createDemoAdapter();
  protected readonly messages = makeMessages();
  protected readonly me = ME;
  protected readonly variant = signal<'default' | 'compact'>('default');
  protected readonly density = signal<'standard' | 'compact' | 'comfortable'>('standard');
  protected readonly features = signal({ conversationHeader: false, attachments: false });

  protected toggleVariant(): void {
    this.variant.update((v) => (v === 'default' ? 'compact' : 'default'));
  }

  protected toggleDensity(): void {
    const order = ['standard', 'compact', 'comfortable'] as const;
    this.density.update((d) => order[(order.indexOf(d) + 1) % order.length] ?? 'standard');
  }

  protected toggleHeader(): void {
    this.features.update((f) => ({ ...f, conversationHeader: !f.conversationHeader }));
  }
}
