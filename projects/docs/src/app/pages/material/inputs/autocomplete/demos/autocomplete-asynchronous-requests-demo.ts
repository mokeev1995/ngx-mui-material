import { ChangeDetectionStrategy, Component, resource, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

const CITIES = ['Amsterdam', 'Athens', 'Barcelona', 'Berlin', 'Brussels', 'Budapest', 'Copenhagen'];

/** A fake API: answers after a short delay with the cities that contain the query. */
function searchCities(query: string): Promise<string[]> {
  return new Promise((resolve) =>
    setTimeout(
      () => resolve(CITIES.filter((city) => city.toLowerCase().includes(query.toLowerCase()))),
      400,
    ),
  );
}

@Component({
  selector: 'docs-autocomplete-asynchronous-requests-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="cities.value() ?? []"
      [loading]="cities.isLoading()"
      [filterOptions]="all"
      [label]="t({ en: 'City', ru: 'Город' })"
      [loadingText]="t({ en: 'Loading…', ru: 'Загрузка…' })"
      (inputChange)="query.set($event.value)"
    />
  `,
  styles: `
    :host {
      display: block;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteAsynchronousRequestsDemo {
  protected readonly t = t;
  protected readonly query = signal('');
  /** Reloads whenever the typed text changes. */
  protected readonly cities = resource({
    params: () => this.query(),
    loader: ({ params }) => searchCities(params),
  });
  /** The server filters: show what it returned as it is. */
  protected readonly all = (options: unknown[]) => options;
}
