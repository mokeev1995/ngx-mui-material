import { ChangeDetectionStrategy, Component } from '@angular/core';
import { VERSION } from 'ngx-mui-material';
import { t } from '../../i18n/i18n';

/** Footer of every page: version, license and the projects the library builds on. */
@Component({
  selector: 'docs-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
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
