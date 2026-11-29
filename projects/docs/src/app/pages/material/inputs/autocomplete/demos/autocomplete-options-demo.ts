import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

interface Movie {
  readonly label: string;
  readonly year: number;
}

@Component({
  selector: 'docs-autocomplete-options-demo',
  imports: [MuiAutocomplete],
  template: `
    <mui-autocomplete
      [options]="movies"
      [label]="t({ en: 'Movie', ru: 'Фильм' })"
      [isOptionEqualToValue]="sameMovie"
      [(value)]="movie"
    />
    <code>{{ movie()?.label }} {{ movie()?.year }}</code>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 360px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteOptionsDemo {
  protected readonly t = t;
  protected readonly movies: Movie[] = [
    { label: 'The Godfather', year: 1972 },
    { label: 'Pulp Fiction', year: 1994 },
    { label: 'Spirited Away', year: 2001 },
    { label: 'Parasite', year: 2019 },
  ];
  protected readonly movie = signal<Movie | null>(null);
  protected readonly sameMovie = (option: unknown, value: unknown) =>
    (option as Movie).label === (value as Movie).label;
}
