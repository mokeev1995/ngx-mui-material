import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MuiCard } from 'ngx-mui-material/material';
import { RouterLink } from '@angular/router';
import {
  CATALOG,
  PRODUCTS,
  SECTIONS,
  previewOf,
  routeOf,
  sectionOf,
  type CatalogEntry,
} from '../catalog/catalog';
import { t } from '../i18n/i18n';
import { ColorScheme } from '../theme/color-scheme';

/** A card of the gallery. */
interface GalleryCard {
  readonly entry: CatalogEntry;
  readonly route: string;
  readonly preview: string;
  readonly experimental: boolean;
}

/** Whether an entry matches the filter text: by title, page id or an export name. */
export function matchesFilter(entry: CatalogEntry, text: string): boolean {
  const query = text.trim().toLowerCase();
  if (!query) return true;
  return [entry.title, entry.id, ...entry.exports].some((value) =>
    value.toLowerCase().includes(query),
  );
}

/** All components, grouped by section, with previews (like mui.com's "All components"). */
@Component({
  selector: 'docs-gallery',
  imports: [RouterLink, NgTemplateOutlet, MuiCard],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery {
  private readonly colorScheme = inject(ColorScheme);

  protected readonly cardSx = {
    height: '100%',
    overflow: 'hidden',
    '&:hover, &:focus-within': { borderColor: 'primary.main' },
  };
  protected readonly filter = signal('');
  protected readonly mode = computed(() => (this.colorScheme.dark() ? 'dark' : 'light'));
  protected readonly texts = {
    title: t({ en: 'All components', ru: 'Все компоненты' }),
    lead: t({
      en: 'Every Material UI and MUI X component the library wraps. Cards marked “Planned” link to the MUI documentation until their page is ready.',
      ru: 'Все компоненты Material UI и MUI X, которые оборачивает библиотека. Карточки с пометкой «Planned» ведут на документацию MUI, пока страница не готова.',
    }),
    filter: t({ en: 'Filter components', ru: 'Найти компонент' }),
    empty: t({ en: 'No components match the filter.', ru: 'Ничего не найдено.' }),
    planned: t({ en: 'Planned', ru: 'Planned' }),
    experimental: t({ en: 'Experimental', ru: 'Experimental' }),
  };

  protected readonly groups = computed(() => {
    const text = this.filter();
    return SECTIONS.map((section) => ({
      id: section.id,
      title: `${t(PRODUCTS[section.product])} · ${t(section.title)}`,
      cards: CATALOG.filter(
        (entry) => entry.section === section.id && matchesFilter(entry, text),
      ).map((entry): GalleryCard => ({
        entry,
        route: `/${routeOf(entry)}`,
        preview: previewOf(entry),
        experimental: entry.status === 'experimental' || !!sectionOf(entry).experimental,
      })),
    })).filter((group) => group.cards.length > 0);
  });

  protected onFilter(event: Event): void {
    this.filter.set((event.target as HTMLInputElement).value);
  }
}
