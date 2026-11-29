import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATALOG, PRODUCTS, SECTIONS, type CatalogProduct } from '../catalog/catalog';
import { t } from '../i18n/i18n';

/** Landing page: what the library is, what it covers, where to start. */
@Component({
  selector: 'docs-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly texts = {
    title: t({
      en: 'Material UI and MUI X for Angular',
      ru: 'Material UI и MUI X для Angular',
    }),
    lead: t({
      en: 'Angular components for zoneless, signal-based applications. They render the real MUI components, so you get the same look, behavior and accessibility — with inputs, two-way binding, templates and Angular forms.',
      ru: 'Angular-компоненты для zoneless-приложений на сигналах. Внутри — настоящие компоненты MUI: тот же внешний вид, поведение и доступность, но с inputs, двусторонним связыванием, шаблонами и формами Angular.',
    }),
    start: t({ en: 'Get started', ru: 'Начать' }),
    browse: t({ en: 'Browse components', ru: 'Все компоненты' }),
    features: t({ en: 'Why ngx-mui-material', ru: 'Почему ngx-mui-material' }),
    products: t({ en: 'What is covered', ru: 'Что входит' }),
    components: t({ en: 'pages', ru: 'стр.' }),
    status: t({
      en: 'The library is under active development: see the roadmap for what is ready.',
      ru: 'Библиотека в активной разработке: что уже готово, смотрите в roadmap.',
    }),
  };

  protected readonly features = [
    t({
      en: {
        title: 'Signals and zoneless',
        text: 'Signal inputs, model() and outputs only. No zone.js, no decorators.',
      },
      ru: {
        title: 'Сигналы и zoneless',
        text: 'Только signal inputs, model() и outputs. Без zone.js и декораторов.',
      },
    }),
    t({
      en: {
        title: 'Angular forms',
        text: 'Controls work with Signal Forms, Reactive Forms and ngModel as they are.',
      },
      ru: {
        title: 'Формы Angular',
        text: 'Контролы сразу работают с Signal Forms, Reactive Forms и ngModel.',
      },
    }),
    t({
      en: {
        title: 'Templates for slots',
        text: 'Icons, labels and render props come from ng-template and ng-content.',
      },
      ru: {
        title: 'Шаблоны для слотов',
        text: 'Иконки, подписи и render props — через ng-template и ng-content.',
      },
    }),
    t({
      en: {
        title: 'One theme',
        text: 'One MUI theme for every component, dark mode and CSP nonce included.',
      },
      ru: {
        title: 'Одна тема',
        text: 'Одна тема MUI для всех компонентов, тёмный режим и CSP nonce.',
      },
    }),
    t({
      en: {
        title: 'Server rendering',
        text: 'Pages are rendered on the server with their MUI markup and styles.',
      },
      ru: {
        title: 'Серверный рендеринг',
        text: 'Страницы рендерятся на сервере вместе с разметкой и стилями MUI.',
      },
    }),
    t({
      en: {
        title: 'ng add',
        text: 'One command installs the packages and configures the application.',
      },
      ru: { title: 'ng add', text: 'Одна команда ставит пакеты и настраивает приложение.' },
    }),
  ];

  protected readonly products = (Object.keys(PRODUCTS) as CatalogProduct[]).map((product) => ({
    id: product,
    title: t(PRODUCTS[product]),
    sections: SECTIONS.filter((section) => section.product === product).map((section) => ({
      id: section.id,
      title: t(section.title),
      count: CATALOG.filter((entry) => entry.section === section.id).length,
    })),
  }));
}
