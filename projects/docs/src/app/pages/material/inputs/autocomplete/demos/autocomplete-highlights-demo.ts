import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-autocomplete-highlights-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="options"
      [label]="t({ en: 'City', ru: 'Город' })"
      (inputChange)="query.set($event.value)"
    >
      <ng-template #option let-option>
        @for (part of parts(option); track $index) {
          @if (part.match) {
            <b>{{ part.text }}</b>
          } @else {
            <span>{{ part.text }}</span>
          }
        }
      </ng-template>
    </mui-autocomplete>
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteHighlightsDemo {
  protected readonly t = t;
  protected readonly options = ['Amsterdam', 'Athens', 'Berlin', 'Brussels', 'Cairo'];
  protected readonly query = signal('');

  protected parts(option: string): { text: string; match: boolean }[] {
    const q = this.query().trim().toLowerCase();
    const at = q ? option.toLowerCase().indexOf(q) : -1;
    if (at < 0) return [{ text: option, match: false }];
    return [
      { text: option.slice(0, at), match: false },
      { text: option.slice(at, at + q.length), match: true },
      { text: option.slice(at + q.length), match: false },
    ];
  }
}
