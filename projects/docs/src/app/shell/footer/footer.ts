import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VERSION } from 'ngx-mui-material';
import { t } from '../../i18n/i18n';

/** Footer of every page: version, license and the projects the library builds on. */
@Component({
  selector: 'docs-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  host: { '[class.docs-footer-with-sidebar]': 'withSidebar()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  /** The page has the sidebar: the footer stays in the content area, to the right of it. */
  readonly withSidebar = input(false);

  protected readonly version = VERSION.full;
  protected readonly texts = {
    license: t({ en: 'Released under the MIT License.', ru: 'Распространяется по лицензии MIT.' }),
    builtOn: t({ en: 'Built on', ru: 'Построено на' }),
    notAffiliated: t({
      en: 'Not affiliated with MUI.',
      ru: 'Проект не связан с компанией MUI.',
    }),
  };
}
